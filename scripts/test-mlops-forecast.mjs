#!/usr/bin/env node
/**
 * MLOps Time-Series Sales Forecast Training, Chronological Validation & Champion/Rollback Tests
 * Run: npm run test:mlops
 */
import test from "node:test"
import assert from "node:assert/strict"
import {
  aggregateOrdersToDailySeries,
  buildOfflineBenchmarkDailySeries,
  trainAndForecastSales,
} from "../lib/ml/sales-forecast-model.ts"

test("MLOps 1: Order aggregation fills missing days chronologically and excludes cancelled orders", () => {
  const series = aggregateOrdersToDailySeries([
    { created_at: "2026-11-01T12:00:00Z", total: 100, status: "paid" },
    { created_at: "2026-11-01T19:00:00Z", total: 50, status: "paid" },
    { created_at: "2026-11-01T20:00:00Z", total: 999, status: "cancelled" },
    { created_at: "2026-11-03T13:00:00Z", total: 200, status: "paid" },
  ])
  assert.equal(series.length, 3)
  assert.equal(series[0].date, "2026-11-01")
  assert.equal(series[0].revenueEur, 150)
  assert.equal(series[1].date, "2026-11-02")
  assert.equal(series[1].revenueEur, 0)
  assert.equal(series[2].date, "2026-11-03")
  assert.equal(series[2].revenueEur, 200)
})

test("MLOps 2: Strict chronological 80/20 split has zero future leakage and deterministic dataset hash", () => {
  const series = buildOfflineBenchmarkDailySeries(90, "2026-11-28")
  const run1 = trainAndForecastSales(series, {
    horizonDays: 14,
    dataOrigin: "benchmark_insufficient_live_history",
  })
  const run2 = trainAndForecastSales(series, {
    horizonDays: 14,
    dataOrigin: "benchmark_insufficient_live_history",
  })

  assert.equal(run1.split.totalDays, 90)
  assert.equal(run1.split.trainDays, 72)
  assert.equal(run1.split.validationDays, 18)
  assert.equal(run1.split.leakageCheckPassed, true)
  assert.ok(run1.split.trainEndDate < run1.split.validationStartDate)
  assert.equal(run1.datasetHash, run2.datasetHash)
})

test("MLOps 3: Trained Seasonal OLS beats Naive J-7 baseline on seasonal restaurant series", () => {
  const series = buildOfflineBenchmarkDailySeries(90, "2026-11-28")
  const artifact = trainAndForecastSales(series, {
    horizonDays: 14,
    dataOrigin: "benchmark_insufficient_live_history",
  })

  console.log(
    `[MLOps Benchmark 90j | 72j train / 18j val] Seasonal OLS: MAE=${artifact.evaluation.seasonalOls.maeEur}€, RMSE=${artifact.evaluation.seasonalOls.rmseEur}€, WAPE=${artifact.evaluation.seasonalOls.wapePct}% | Naive J-7: MAE=${artifact.evaluation.naiveBaselineJ7.maeEur}€, RMSE=${artifact.evaluation.naiveBaselineJ7.rmseEur}€, WAPE=${artifact.evaluation.naiveBaselineJ7.wapePct}% | Gain MAE=${artifact.evaluation.maeImprovementVsBaselinePct}% | Champion=${artifact.selectedChampion}`,
  )

  assert.equal(artifact.selectedChampion, "sales-forecast-seasonal-ols-v2.0")
  assert.ok(
    artifact.evaluation.seasonalOls.maeEur < artifact.evaluation.naiveBaselineJ7.maeEur,
    "Seasonal OLS doit battre la baseline Naive J-7 sur données saisonnières",
  )
  assert.ok(artifact.evaluation.seasonalOls.wapePct < 10, "WAPE doit rester sous 10% sur le benchmark saisonnier")
  assert.equal(artifact.predictions.length, 14)
  for (const p of artifact.predictions) {
    assert.ok(p.lowerBoundEur <= p.predictedRevenueEur && p.predictedRevenueEur <= p.upperBoundEur)
    assert.ok(p.predictedOrders >= 0)
  }
})

test("MLOps 4: Drift monitor flags sharp recent mean shift (>= 25%)", () => {
  const series = buildOfflineBenchmarkDailySeries(60, "2026-11-28").map((pt, idx) =>
    idx >= 53 ? { ...pt, revenueEur: Math.round(pt.revenueEur * 1.6 * 100) / 100 } : pt,
  )
  const artifact = trainAndForecastSales(series, { horizonDays: 7 })
  assert.equal(artifact.drift.status, "drift_detected")
  assert.ok(artifact.drift.meanShiftPct >= 25)
})

test("MLOps 5: Rejects insufficient history (< 14 days) cleanly", () => {
  const shortSeries = buildOfflineBenchmarkDailySeries(10, "2026-11-28")
  assert.throws(() => trainAndForecastSales(shortSeries), /Au moins 14 jours/)
})
