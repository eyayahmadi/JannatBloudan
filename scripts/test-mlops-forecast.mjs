#!/usr/bin/env node
/**
 * MLOps Time-Series Sales Forecast: 3-Way Chronological Split, Rolling-Origin CV,
 * Champion/Rollback Isolation, Artifact Persistence & Drift Monitoring Tests
 * Run: npm run test:mlops
 */
import test from "node:test"
import assert from "node:assert/strict"
import fs from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"
import {
  aggregateOrdersToDailySeries,
  buildOfflineBenchmarkDailySeries,
  trainAndForecastSales,
  persistForecastArtifact,
} from "../lib/ml/sales-forecast-model.ts"

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")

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

test("MLOps 2: Strict 3-way chronological split (Train/Val/Test) separates champion selection from final evaluation", () => {
  const series = buildOfflineBenchmarkDailySeries(90, "2026-11-28")
  const run1 = trainAndForecastSales(series, {
    horizonDays: 14,
    dataOrigin: "synthetic_benchmark_90d",
    dataOriginNote: "Benchmark synthétique déterministe 90j pour validation MLOps.",
  })
  const run2 = trainAndForecastSales(series, {
    horizonDays: 14,
    dataOrigin: "synthetic_benchmark_90d",
  })

  assert.equal(run1.split.protocol, "chronological_3way_train_val_test")
  assert.equal(run1.split.totalDays, 90)
  assert.equal(run1.split.trainDays + run1.split.validationDays + run1.split.testDays, 90)
  assert.equal(run1.split.leakageCheckPassed, true)
  assert.ok(run1.split.trainEndDate < run1.split.validationStartDate)
  assert.ok(run1.split.validationEndDate < run1.split.testStartDate)
  assert.equal(run1.datasetHash, run2.datasetHash)
})

test("MLOps 3: Seasonal OLS beats Naive J-7 on held-out Test AND across Rolling-Origin CV folds", () => {
  const series = buildOfflineBenchmarkDailySeries(90, "2026-11-28")
  const artifact = trainAndForecastSales(series, {
    horizonDays: 14,
    dataOrigin: "synthetic_benchmark_90d",
    dataOriginNote: "Benchmark synthétique déterministe 90j (non issu de la DB production).",
  })

  console.log(
    `[MLOps 3-Way Synthetic Benchmark 90j | Train=${artifact.split.trainDays}j / Val=${artifact.split.validationDays}j / Test=${artifact.split.testDays}j]`,
  )
  console.log(
    `  Validation (Sélection) -> OLS MAE=${artifact.validationSelection.seasonalOls.maeEur}€ vs Naive MAE=${artifact.validationSelection.naiveBaselineJ7.maeEur}€ (Gain=${artifact.validationSelection.maeImprovementVsBaselinePct}%)`,
  )
  console.log(
    `  Test Isolé (Final)     -> OLS MAE=${artifact.evaluation.seasonalOls.maeEur}€, RMSE=${artifact.evaluation.seasonalOls.rmseEur}€, WAPE=${artifact.evaluation.seasonalOls.wapePct}% | Naive MAE=${artifact.evaluation.naiveBaselineJ7.maeEur}€, RMSE=${artifact.evaluation.naiveBaselineJ7.rmseEur}€, WAPE=${artifact.evaluation.naiveBaselineJ7.wapePct}% | Gain MAE=${artifact.evaluation.maeImprovementVsBaselinePct}%`,
  )
  console.log(
    `  Rolling-Origin CV (${artifact.rollingOriginCv.foldsCount} plis x ${artifact.rollingOriginCv.foldHorizonDays}j) -> Mean OLS MAE=${artifact.rollingOriginCv.aggregate.meanOlsMaeEur}€ (WAPE=${artifact.rollingOriginCv.aggregate.meanOlsWapePct}%) vs Mean Naive MAE=${artifact.rollingOriginCv.aggregate.meanNaiveMaeEur}€ (WAPE=${artifact.rollingOriginCv.aggregate.meanNaiveWapePct}%) | WinRate=${artifact.rollingOriginCv.aggregate.olsWinRatePct}%`,
  )

  assert.equal(artifact.selectedChampion, "sales-forecast-seasonal-ols-v2.1")
  assert.ok(artifact.evaluation.seasonalOls.maeEur < artifact.evaluation.naiveBaselineJ7.maeEur)
  assert.ok(artifact.rollingOriginCv.foldsCount === 4)
  assert.ok(artifact.rollingOriginCv.aggregate.meanOlsMaeEur < artifact.rollingOriginCv.aggregate.meanNaiveMaeEur)
  assert.ok(artifact.rollingOriginCv.aggregate.meanOlsRmseEur < artifact.rollingOriginCv.aggregate.meanNaiveRmseEur)
  assert.ok(artifact.rollingOriginCv.aggregate.olsWinRatePct >= 50)

  // Persist versioned artifact to data/ml-artifacts/
  const outDir = path.join(ROOT, "data/ml-artifacts")
  const saved = persistForecastArtifact(artifact, outDir)
  assert.ok(fs.existsSync(saved.latestPath))
  assert.ok(fs.existsSync(saved.versionedPath))
  const reloaded = JSON.parse(fs.readFileSync(saved.latestPath, "utf8"))
  assert.equal(reloaded.datasetHash, artifact.datasetHash)
  assert.equal(reloaded.modelVersion, "2.1.0")
})

test("MLOps 4: Drift monitor flags sharp recent mean shift (>= 25%)", () => {
  const series = buildOfflineBenchmarkDailySeries(60, "2026-11-28").map((pt, idx) =>
    idx >= 53 ? { ...pt, revenueEur: Math.round(pt.revenueEur * 1.6 * 100) / 100 } : pt,
  )
  const artifact = trainAndForecastSales(series, {
    horizonDays: 7,
    dataOrigin: "isolated_test_fixture",
  })
  assert.equal(artifact.drift.status, "drift_detected")
  assert.ok(artifact.drift.meanShiftPct >= 25)
})

test("MLOps 5: Rejects insufficient history (< 28 days) cleanly", () => {
  const shortSeries = buildOfflineBenchmarkDailySeries(20, "2026-11-28")
  assert.throws(() => trainAndForecastSales(shortSeries), /Au moins 28 jours/)
})
