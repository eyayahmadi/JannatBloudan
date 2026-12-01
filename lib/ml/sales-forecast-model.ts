import crypto from "node:crypto"
import fs from "node:fs"
import path from "node:path"

export type ForecastDataOrigin =
  | "live_supabase_orders"
  | "synthetic_benchmark_90d"
  | "isolated_test_fixture"

export interface DailySalesPoint {
  date: string // YYYY-MM-DD
  revenueEur: number
  ordersCount: number
  dayOfWeek: number // 0 = Sun .. 6 = Sat
  isWeekend: boolean
}

export interface ForecastPredictionPoint {
  date: string
  dayOfWeek: number
  predictedRevenueEur: number
  lowerBoundEur: number
  upperBoundEur: number
  predictedOrders: number
  seasonalFactor: number
  modelUsed: string
}

export interface ModelEvaluationMetrics {
  maeEur: number
  rmseEur: number
  wapePct: number
}

export interface RollingFoldResult {
  foldIndex: number
  trainSize: number
  trainEndDate: string
  evalStartDate: string
  evalEndDate: string
  seasonalOls: ModelEvaluationMetrics
  naiveBaselineJ7: ModelEvaluationMetrics
  olsBeatsBaseline: boolean
}

export interface RollingOriginEvaluation {
  foldsCount: number
  foldHorizonDays: number
  folds: RollingFoldResult[]
  aggregate: {
    meanOlsMaeEur: number
    meanNaiveMaeEur: number
    meanOlsRmseEur: number
    meanNaiveRmseEur: number
    meanOlsWapePct: number
    meanNaiveWapePct: number
    olsWinRatePct: number
    maeImprovementPct: number
  }
}

export interface DriftMonitorResult {
  recent7dMeanEur: number
  trainMeanEur: number
  meanShiftPct: number
  status: "stable" | "watch" | "drift_detected"
}

export interface SalesForecastArtifact {
  modelId: string
  modelVersion: string
  rollbackModelVersion: string
  selectedChampion: "sales-forecast-seasonal-ols-v2.1" | "seasonal-naive-j7-v1.0"
  championSelectionBasis: string
  dataOrigin: ForecastDataOrigin
  dataOriginNote: string
  datasetHash: string
  trainedAt: string
  split: {
    protocol: "chronological_3way_train_val_test"
    totalDays: number
    trainDays: number
    validationDays: number
    testDays: number
    trainStartDate: string
    trainEndDate: string
    validationStartDate: string
    validationEndDate: string
    testStartDate: string
    testEndDate: string
    leakageCheckPassed: boolean
  }
  parameters: {
    interceptEur: number
    dailyTrendSlopeEur: number
    ridgeLambda: number
    avgTicketEur: number
    weekdayFactors: Record<number, number>
  }
  /** Sélection Champion/Rollback effectuée UNIQUEMENT sur le jeu de validation */
  validationSelection: {
    seasonalOls: ModelEvaluationMetrics
    naiveBaselineJ7: ModelEvaluationMetrics
    maeImprovementVsBaselinePct: number
  }
  /** Évaluation finale non biaisée sur le jeu de test jamais vu ni en train ni en sélection */
  evaluation: {
    seasonalOls: ModelEvaluationMetrics
    naiveBaselineJ7: ModelEvaluationMetrics
    maeImprovementVsBaselinePct: number
    rmseImprovementVsBaselinePct: number
  }
  /** Validation temporelle glissante (expanding window) */
  rollingOriginCv: RollingOriginEvaluation
  drift: DriftMonitorResult
  historical: DailySalesPoint[]
  predictions: ForecastPredictionPoint[]
}

const CANCELLED = new Set(["cancelled", "canceled", "void", "refunded"])

function round2(v: number): number {
  return Math.round(v * 100) / 100
}

function isoDateUTC(d: Date): string {
  return d.toISOString().slice(0, 10)
}

function addDaysUTC(isoDate: string, days: number): string {
  const d = new Date(`${isoDate}T00:00:00.000Z`)
  d.setUTCDate(d.getUTCDate() + days)
  return isoDateUTC(d)
}

function dowUTC(isoDate: string): number {
  return new Date(`${isoDate}T00:00:00.000Z`).getUTCDay()
}

export function aggregateOrdersToDailySeries(
  orders: Array<{ created_at?: string | null; total?: number | null; status?: string | null }>,
): DailySalesPoint[] {
  const byDay = new Map<string, { revenue: number; count: number }>()

  for (const order of orders) {
    if (!order.created_at) continue
    if (CANCELLED.has(String(order.status ?? "").toLowerCase())) continue
    const total = Number(order.total)
    if (!Number.isFinite(total) || total < 0) continue
    const parsed = new Date(order.created_at)
    if (Number.isNaN(parsed.getTime())) continue
    const day = isoDateUTC(parsed)
    const cur = byDay.get(day) ?? { revenue: 0, count: 0 }
    cur.revenue += total
    cur.count += 1
    byDay.set(day, cur)
  }

  if (byDay.size === 0) return []

  const sortedDays = Array.from(byDay.keys()).sort()
  const firstDay = sortedDays[0]
  const lastDay = sortedDays[sortedDays.length - 1]
  const series: DailySalesPoint[] = []

  let cursor = firstDay
  let guard = 0
  while (cursor <= lastDay && guard < 730) {
    const agg = byDay.get(cursor) ?? { revenue: 0, count: 0 }
    const dow = dowUTC(cursor)
    series.push({
      date: cursor,
      revenueEur: round2(agg.revenue),
      ordersCount: agg.count,
      dayOfWeek: dow,
      isWeekend: dow === 5 || dow === 6 || dow === 0,
    })
    cursor = addDaysUTC(cursor, 1)
    guard++
  }

  return series
}

/**
 * Jeu de benchmark SYNTHÉTIQUE déterministe (90 jours) explicitement étiqueté
 * `synthetic_benchmark_90d` — JAMAIS présenté comme des ventes réelles du restaurant.
 */
export function buildOfflineBenchmarkDailySeries(days = 90, endDateIso = "2026-11-28"): DailySalesPoint[] {
  const weekdayBase = [1180, 690, 760, 840, 960, 1480, 1620] // Sun..Sat
  const startIso = addDaysUTC(endDateIso, -(days - 1))
  const series: DailySalesPoint[] = []

  for (let i = 0; i < days; i++) {
    const date = addDaysUTC(startIso, i)
    const dow = dowUTC(date)
    const trend = 1 + i * 0.0018
    const wave = 1 + Math.sin(i * 0.45) * 0.045 + Math.cos(i * 0.9) * 0.025
    const revenueEur = round2(weekdayBase[dow] * trend * wave)
    const avgTicket = 27.5 + (dow === 5 || dow === 6 ? 3.5 : 0)
    const ordersCount = Math.max(1, Math.round(revenueEur / avgTicket))
    series.push({
      date,
      revenueEur,
      ordersCount,
      dayOfWeek: dow,
      isWeekend: dow === 5 || dow === 6 || dow === 0,
    })
  }
  return series
}

function computeMetrics(actuals: number[], preds: number[]): ModelEvaluationMetrics {
  const n = actuals.length
  if (n === 0) return { maeEur: 0, rmseEur: 0, wapePct: 0 }

  let absErrSum = 0
  let sqErrSum = 0
  let actualSum = 0

  for (let i = 0; i < n; i++) {
    const err = actuals[i] - preds[i]
    absErrSum += Math.abs(err)
    sqErrSum += err * err
    actualSum += Math.abs(actuals[i])
  }

  const maeEur = round2(absErrSum / n)
  const rmseEur = round2(Math.sqrt(sqErrSum / n))
  const wapePct = actualSum > 0 ? round2((absErrSum / actualSum) * 100) : 0
  return { maeEur, rmseEur, wapePct }
}

interface FittedOlsModel {
  interceptEur: number
  dailyTrendSlopeEur: number
  meanY: number
  avgTicketEur: number
  weekdayFactors: Record<number, number>
}

function fitSeasonalOls(train: DailySalesPoint[], ridgeLambda: number): FittedOlsModel {
  const nTrain = train.length
  let sumT = 0
  let sumY = 0
  for (let t = 0; t < nTrain; t++) {
    sumT += t
    sumY += train[t].revenueEur
  }
  const meanT = sumT / nTrain
  const meanY = sumY / nTrain

  let covTY = 0
  let varT = 0
  for (let t = 0; t < nTrain; t++) {
    const dt = t - meanT
    covTY += dt * (train[t].revenueEur - meanY)
    varT += dt * dt
  }
  const dailyTrendSlopeEur = covTY / (varT + ridgeLambda)
  const interceptEur = meanY - dailyTrendSlopeEur * meanT

  const dowRatioSum = new Array<number>(7).fill(0)
  const dowCount = new Array<number>(7).fill(0)
  for (let t = 0; t < nTrain; t++) {
    const baseTrend = Math.max(1, interceptEur + dailyTrendSlopeEur * t)
    const ratio = train[t].revenueEur / baseTrend
    const dow = train[t].dayOfWeek
    dowRatioSum[dow] += ratio
    dowCount[dow] += 1
  }

  // Légère régularisation bayésienne (force a priori = 0.5) : évite les biais forts sur la saisonnalité week-end tout en stabilisant les jours rares
  const priorStrength = 0.5
  const weekdayFactors: Record<number, number> = {}
  for (let dow = 0; dow < 7; dow++) {
    const factor = (dowRatioSum[dow] + priorStrength * 1.0) / (dowCount[dow] + priorStrength)
    weekdayFactors[dow] = Math.round(Math.min(2.2, Math.max(0.35, factor)) * 1000) / 1000
  }

  const totalTrainOrders = train.reduce((s, p) => s + p.ordersCount, 0)
  const avgTicketEur = totalTrainOrders > 0 ? round2(sumY / totalTrainOrders) : 28.0

  return {
    interceptEur,
    dailyTrendSlopeEur,
    meanY,
    avgTicketEur,
    weekdayFactors,
  }
}

function evaluateWindow(
  ordered: DailySalesPoint[],
  model: FittedOlsModel,
  startIdx: number,
  endIdxExclusive: number,
) {
  const actuals: number[] = []
  const olsPreds: number[] = []
  const naivePreds: number[] = []
  const residuals: number[] = []

  for (let idx = startIdx; idx < endIdxExclusive; idx++) {
    const pt = ordered[idx]
    actuals.push(pt.revenueEur)
    const olsBase = Math.max(0, model.interceptEur + model.dailyTrendSlopeEur * idx)
    const olsPred = round2(Math.max(0, olsBase * model.weekdayFactors[pt.dayOfWeek]))
    olsPreds.push(olsPred)
    residuals.push(pt.revenueEur - olsPred)

    const lag7Idx = idx - 7
    const naivePred = lag7Idx >= 0 ? ordered[lag7Idx].revenueEur : round2(model.meanY)
    naivePreds.push(naivePred)
  }

  return {
    olsMetrics: computeMetrics(actuals, olsPreds),
    naiveMetrics: computeMetrics(actuals, naivePreds),
    residuals,
  }
}

/**
 * Validation temporelle glissante à origine croissante (Expanding-Window Rolling-Origin CV).
 * Chaque pli entraîne un modèle neuf exclusivement sur le passé strict [0..cutoff)
 * et évalue sur l'horizon futur [cutoff..cutoff+horizon).
 */
export function runRollingOriginValidation(
  ordered: DailySalesPoint[],
  ridgeLambda = 2.0,
  foldsTarget = 4,
  foldHorizonDays = 7,
): RollingOriginEvaluation {
  const minTrain = 21
  const maxFolds = Math.max(1, Math.floor((ordered.length - minTrain) / foldHorizonDays))
  const foldsCount = Math.min(foldsTarget, maxFolds)
  const folds: RollingFoldResult[] = []

  for (let f = 0; f < foldsCount; f++) {
    const evalEnd = ordered.length - (foldsCount - 1 - f) * foldHorizonDays
    const evalStart = evalEnd - foldHorizonDays
    if (evalStart < minTrain) continue

    const trainSlice = ordered.slice(0, evalStart)
    const fitted = fitSeasonalOls(trainSlice, ridgeLambda)
    const { olsMetrics, naiveMetrics } = evaluateWindow(ordered, fitted, evalStart, evalEnd)

    folds.push({
      foldIndex: folds.length + 1,
      trainSize: trainSlice.length,
      trainEndDate: trainSlice[trainSlice.length - 1].date,
      evalStartDate: ordered[evalStart].date,
      evalEndDate: ordered[evalEnd - 1].date,
      seasonalOls: olsMetrics,
      naiveBaselineJ7: naiveMetrics,
      olsBeatsBaseline: olsMetrics.maeEur <= naiveMetrics.maeEur,
    })
  }

  const n = Math.max(1, folds.length)
  const meanOlsMaeEur = round2(folds.reduce((s, f) => s + f.seasonalOls.maeEur, 0) / n)
  const meanNaiveMaeEur = round2(folds.reduce((s, f) => s + f.naiveBaselineJ7.maeEur, 0) / n)
  const meanOlsRmseEur = round2(folds.reduce((s, f) => s + f.seasonalOls.rmseEur, 0) / n)
  const meanNaiveRmseEur = round2(folds.reduce((s, f) => s + f.naiveBaselineJ7.rmseEur, 0) / n)
  const meanOlsWapePct = round2(folds.reduce((s, f) => s + f.seasonalOls.wapePct, 0) / n)
  const meanNaiveWapePct = round2(folds.reduce((s, f) => s + f.naiveBaselineJ7.wapePct, 0) / n)
  const olsWinRatePct = round2((folds.filter((f) => f.olsBeatsBaseline).length / n) * 100)
  const maeImprovementPct =
    meanNaiveMaeEur > 0 ? round2(((meanNaiveMaeEur - meanOlsMaeEur) / meanNaiveMaeEur) * 100) : 0

  return {
    foldsCount: folds.length,
    foldHorizonDays,
    folds,
    aggregate: {
      meanOlsMaeEur,
      meanNaiveMaeEur,
      meanOlsRmseEur,
      meanNaiveRmseEur,
      meanOlsWapePct,
      meanNaiveWapePct,
      olsWinRatePct,
      maeImprovementPct,
    },
  }
}

/**
 * Entraîne et évalue le modèle avec séparation chronologique stricte en 3 jeux disjoints :
 * - Train (~65 %) : ajustement des paramètres
 * - Validation (~15 %) : décision Champion / Rollback uniquement
 * - Test (~20 %) : évaluation finale non biaisée (jamais vue en train ni en sélection)
 * + Validation temporelle glissante multi-plis (Rolling-Origin CV).
 */
export function trainAndForecastSales(
  series: DailySalesPoint[],
  options: {
    horizonDays?: number
    ridgeLambda?: number
    dataOrigin?: ForecastDataOrigin
    dataOriginNote?: string
  } = {},
): SalesForecastArtifact {
  const horizonDays = Math.min(30, Math.max(1, Math.round(options.horizonDays ?? 14)))
  const ridgeLambda = Math.max(0.01, options.ridgeLambda ?? 2.0)

  if (series.length < 28) {
    throw new Error(
      `Au moins 28 jours d'historique sont requis pour un split chronologique 3-way (Train/Val/Test) et une validation glissante (reçu: ${series.length}).`,
    )
  }

  const ordered = [...series].sort((a, b) => a.date.localeCompare(b.date))
  const trainEndIdx = Math.max(14, Math.floor(ordered.length * 0.65))
  const valEndIdx = Math.max(trainEndIdx + 5, Math.floor(ordered.length * 0.8))

  const train = ordered.slice(0, trainEndIdx)
  const val = ordered.slice(trainEndIdx, valEndIdx)
  const test = ordered.slice(valEndIdx)

  const leakageCheckPassed =
    train[train.length - 1].date < val[0].date && val[val.length - 1].date < test[0].date

  // 1) Fit on Train ONLY -> select Champion/Rollback on Validation ONLY
  const trainOnlyModel = fitSeasonalOls(train, ridgeLambda)
  const valEval = evaluateWindow(ordered, trainOnlyModel, trainEndIdx, valEndIdx)
  const valMaeImprovementPct =
    valEval.naiveMetrics.maeEur > 0
      ? round2(
          ((valEval.naiveMetrics.maeEur - valEval.olsMetrics.maeEur) / valEval.naiveMetrics.maeEur) * 100,
        )
      : 0

  const selectedChampion: SalesForecastArtifact["selectedChampion"] =
    valEval.olsMetrics.maeEur <= valEval.naiveMetrics.maeEur
      ? "sales-forecast-seasonal-ols-v2.1"
      : "seasonal-naive-j7-v1.0"

  // 2) Refit on Train+Validation -> Unbiased final evaluation on held-out Test ONLY
  const trainValModel = fitSeasonalOls(ordered.slice(0, valEndIdx), ridgeLambda)
  const testEval = evaluateWindow(ordered, trainValModel, valEndIdx, ordered.length)

  const testMaeImprovementPct =
    testEval.naiveMetrics.maeEur > 0
      ? round2(
          ((testEval.naiveMetrics.maeEur - testEval.olsMetrics.maeEur) / testEval.naiveMetrics.maeEur) *
            100,
        )
      : 0
  const testRmseImprovementPct =
    testEval.naiveMetrics.rmseEur > 0
      ? round2(
          ((testEval.naiveMetrics.rmseEur - testEval.olsMetrics.rmseEur) / testEval.naiveMetrics.rmseEur) *
            100,
        )
      : 0

  // 3) Rolling-origin cross-validation (expanding windows)
  const rollingOriginCv = runRollingOriginValidation(ordered, ridgeLambda, 4, 7)

  // 4) Residual std from held-out test set for 90% prediction intervals
  const meanRes =
    testEval.residuals.reduce((s, r) => s + r, 0) / Math.max(1, testEval.residuals.length)
  const resVar =
    testEval.residuals.reduce((s, r) => s + (r - meanRes) ** 2, 0) /
    Math.max(1, testEval.residuals.length)
  const residualStd = Math.sqrt(resVar)

  // 5) Final production fit on full available history for future forecasts
  const finalModel = fitSeasonalOls(ordered, ridgeLambda)

  // 6) Drift monitor: recent 7d mean vs train baseline mean
  const recent7 = ordered.slice(-7)
  const recent7dMeanEur = round2(recent7.reduce((s, p) => s + p.revenueEur, 0) / recent7.length)
  const meanShiftPct =
    trainOnlyModel.meanY > 0
      ? round2(((recent7dMeanEur - trainOnlyModel.meanY) / trainOnlyModel.meanY) * 100)
      : 0
  const absShift = Math.abs(meanShiftPct)
  const driftStatus: DriftMonitorResult["status"] =
    absShift >= 25 ? "drift_detected" : absShift >= 12 ? "watch" : "stable"

  const lastDate = ordered[ordered.length - 1].date
  const predictions: ForecastPredictionPoint[] = []
  for (let step = 1; step <= horizonDays; step++) {
    const targetDate = addDaysUTC(lastDate, step)
    const dow = dowUTC(targetDate)
    const futureT = ordered.length - 1 + step
    let predRev: number
    if (selectedChampion === "sales-forecast-seasonal-ols-v2.1") {
      predRev = round2(
        Math.max(0, (finalModel.interceptEur + finalModel.dailyTrendSlopeEur * futureT) * finalModel.weekdayFactors[dow]),
      )
    } else {
      const refIdx = ordered.length - 7 + ((step - 1) % 7)
      predRev = round2(ordered[Math.max(0, refIdx)].revenueEur)
    }
    const margin = round2(1.645 * residualStd * (1 + step * 0.02))
    predictions.push({
      date: targetDate,
      dayOfWeek: dow,
      predictedRevenueEur: predRev,
      lowerBoundEur: round2(Math.max(0, predRev - margin)),
      upperBoundEur: round2(predRev + margin),
      predictedOrders: Math.max(0, Math.round(predRev / Math.max(1, finalModel.avgTicketEur))),
      seasonalFactor: finalModel.weekdayFactors[dow],
      modelUsed: selectedChampion,
    })
  }

  const datasetHash = crypto
    .createHash("sha256")
    .update(JSON.stringify(ordered.map((p) => [p.date, p.revenueEur, p.ordersCount])))
    .digest("hex")
    .slice(0, 16)

  return {
    modelId: "sales-forecast-seasonal-ols",
    modelVersion: "2.1.0",
    rollbackModelVersion: "seasonal-naive-j7-v1.0",
    selectedChampion,
    championSelectionBasis:
      "Sélection Champion/Rollback réalisée exclusivement sur le jeu de Validation ; métriques finales mesurées sur le jeu de Test isolé.",
    dataOrigin: options.dataOrigin ?? "live_supabase_orders",
    dataOriginNote:
      options.dataOriginNote ??
      "Entraîné et évalué sur la série temporelle chronologique des commandes ERP.",
    datasetHash,
    trainedAt: new Date().toISOString(),
    split: {
      protocol: "chronological_3way_train_val_test",
      totalDays: ordered.length,
      trainDays: train.length,
      validationDays: val.length,
      testDays: test.length,
      trainStartDate: train[0].date,
      trainEndDate: train[train.length - 1].date,
      validationStartDate: val[0].date,
      validationEndDate: val[val.length - 1].date,
      testStartDate: test[0].date,
      testEndDate: test[test.length - 1].date,
      leakageCheckPassed,
    },
    parameters: {
      interceptEur: round2(finalModel.interceptEur),
      dailyTrendSlopeEur: Math.round(finalModel.dailyTrendSlopeEur * 1000) / 1000,
      ridgeLambda,
      avgTicketEur: finalModel.avgTicketEur,
      weekdayFactors: finalModel.weekdayFactors,
    },
    validationSelection: {
      seasonalOls: valEval.olsMetrics,
      naiveBaselineJ7: valEval.naiveMetrics,
      maeImprovementVsBaselinePct: valMaeImprovementPct,
    },
    evaluation: {
      seasonalOls: testEval.olsMetrics,
      naiveBaselineJ7: testEval.naiveMetrics,
      maeImprovementVsBaselinePct: testMaeImprovementPct,
      rmseImprovementVsBaselinePct: testRmseImprovementPct,
    },
    rollingOriginCv,
    drift: {
      recent7dMeanEur,
      trainMeanEur: round2(trainOnlyModel.meanY),
      meanShiftPct,
      status: driftStatus,
    },
    historical: ordered.slice(-30),
    predictions,
  }
}

/**
 * Persiste l'artefact versionné du modèle (paramètres, hash dataset, métriques 3-way & rolling CV)
 * sous forme de fichier JSON auditable sans dépendance à un serveur MLflow externe.
 */
export function persistForecastArtifact(
  artifact: SalesForecastArtifact,
  outputDir: string,
): { latestPath: string; versionedPath: string } {
  fs.mkdirSync(outputDir, { recursive: true })
  const payload = JSON.stringify(artifact, null, 2)
  const latestPath = path.join(outputDir, "sales-forecast-latest.json")
  const versionedPath = path.join(
    outputDir,
    `sales-forecast-v${artifact.modelVersion}-${artifact.datasetHash}.json`,
  )
  fs.writeFileSync(latestPath, payload, "utf8")
  fs.writeFileSync(versionedPath, payload, "utf8")
  return { latestPath, versionedPath }
}
