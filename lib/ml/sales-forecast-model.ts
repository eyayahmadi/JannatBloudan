import crypto from "node:crypto"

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
  selectedChampion: "sales-forecast-seasonal-ols-v2.0" | "seasonal-naive-j7-v1.0"
  dataOrigin: "live_supabase" | "benchmark_insufficient_live_history"
  dataOriginNote: string
  datasetHash: string
  trainedAt: string
  split: {
    totalDays: number
    trainDays: number
    validationDays: number
    trainStartDate: string
    trainEndDate: string
    validationStartDate: string
    validationEndDate: string
    leakageCheckPassed: boolean
  }
  parameters: {
    interceptEur: number
    dailyTrendSlopeEur: number
    ridgeLambda: number
    avgTicketEur: number
    weekdayFactors: Record<number, number>
  }
  evaluation: {
    seasonalOls: ModelEvaluationMetrics
    naiveBaselineJ7: ModelEvaluationMetrics
    maeImprovementVsBaselinePct: number
    rmseImprovementVsBaselinePct: number
  }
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

/**
 * Aggregates raw ERP orders into a continuous chronological daily time series
 * (filling missing zero-sales days without any future lookahead).
 */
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
 * Deterministic labelled benchmark series (explicitly marked as benchmark, NEVER presented as live DB data).
 * Models realistic restaurant weekly seasonality (Fri/Sat peak, Mon lull) + mild positive trend.
 */
export function buildOfflineBenchmarkDailySeries(days = 90, endDateIso = "2026-11-28"): DailySalesPoint[] {
  const weekdayBase = [1180, 690, 760, 840, 960, 1480, 1620] // Sun..Sat
  const startIso = addDaysUTC(endDateIso, -(days - 1))
  const series: DailySalesPoint[] = []

  for (let i = 0; i < days; i++) {
    const date = addDaysUTC(startIso, i)
    const dow = dowUTC(date)
    const trend = 1 + i * 0.0018
    // Deterministic bounded oscillation (reproducible across runs)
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

/**
 * Fits a Ridge-regularized Linear Trend + Shrinkage Weekday Seasonal Model
 * strictly on the chronological training partition (zero data leakage).
 */
export function trainAndForecastSales(
  series: DailySalesPoint[],
  options: {
    horizonDays?: number
    trainRatio?: number
    ridgeLambda?: number
    dataOrigin?: "live_supabase" | "benchmark_insufficient_live_history"
    dataOriginNote?: string
  } = {},
): SalesForecastArtifact {
  const horizonDays = Math.min(30, Math.max(1, Math.round(options.horizonDays ?? 14)))
  const trainRatio = Math.min(0.9, Math.max(0.6, options.trainRatio ?? 0.8))
  const ridgeLambda = Math.max(0.01, options.ridgeLambda ?? 2.0)

  if (series.length < 14) {
    throw new Error(`Au moins 14 jours d'historique sont requis (reçu: ${series.length}).`)
  }

  // Ensure strict chronological ordering
  const ordered = [...series].sort((a, b) => a.date.localeCompare(b.date))
  const splitIdx = Math.max(10, Math.min(ordered.length - 3, Math.floor(ordered.length * trainRatio)))
  const train = ordered.slice(0, splitIdx)
  const val = ordered.slice(splitIdx)

  const leakageCheckPassed = train[train.length - 1].date < val[0].date

  // 1) Fit Ridge OLS trend on training set only: y(t) = intercept + slope * t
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

  // 2) Estimate regularized weekday seasonal factors on training set only
  const dowRatioSum = new Array<number>(7).fill(0)
  const dowCount = new Array<number>(7).fill(0)
  for (let t = 0; t < nTrain; t++) {
    const baseTrend = Math.max(1, interceptEur + dailyTrendSlopeEur * t)
    const ratio = train[t].revenueEur / baseTrend
    const dow = train[t].dayOfWeek
    dowRatioSum[dow] += ratio
    dowCount[dow] += 1
  }

  // Empirical Bayes shrinkage toward 1.0 (prior strength = 2 observations)
  const priorStrength = 2
  const weekdayFactors: Record<number, number> = {}
  for (let dow = 0; dow < 7; dow++) {
    const factor = (dowRatioSum[dow] + priorStrength * 1.0) / (dowCount[dow] + priorStrength)
    weekdayFactors[dow] = Math.round(Math.min(2.2, Math.max(0.35, factor)) * 1000) / 1000
  }

  // 3) Evaluate both Seasonal OLS and Seasonal Naive (J-7) on held-out validation window
  const valActuals: number[] = []
  const valOlsPreds: number[] = []
  const valNaivePreds: number[] = []
  const valResiduals: number[] = []

  for (let i = 0; i < val.length; i++) {
    const globalT = splitIdx + i
    const actual = val[i].revenueEur
    valActuals.push(actual)

    const olsBase = Math.max(0, interceptEur + dailyTrendSlopeEur * globalT)
    const olsPred = round2(Math.max(0, olsBase * weekdayFactors[val[i].dayOfWeek]))
    valOlsPreds.push(olsPred)
    valResiduals.push(actual - olsPred)

    const lag7Idx = globalT - 7
    const naivePred = lag7Idx >= 0 ? ordered[lag7Idx].revenueEur : round2(meanY)
    valNaivePreds.push(naivePred)
  }

  const seasonalOlsMetrics = computeMetrics(valActuals, valOlsPreds)
  const naiveMetrics = computeMetrics(valActuals, valNaivePreds)

  const maeImprovementVsBaselinePct =
    naiveMetrics.maeEur > 0
      ? round2(((naiveMetrics.maeEur - seasonalOlsMetrics.maeEur) / naiveMetrics.maeEur) * 100)
      : 0
  const rmseImprovementVsBaselinePct =
    naiveMetrics.rmseEur > 0
      ? round2(((naiveMetrics.rmseEur - seasonalOlsMetrics.rmseEur) / naiveMetrics.rmseEur) * 100)
      : 0

  // Champion / Challenger automatic selection & rollback safety
  const selectedChampion =
    seasonalOlsMetrics.maeEur <= naiveMetrics.maeEur
      ? "sales-forecast-seasonal-ols-v2.0"
      : "seasonal-naive-j7-v1.0"

  // Empirical residual std for 90% prediction interval (±1.645 * std)
  const meanRes = valResiduals.reduce((s, r) => s + r, 0) / Math.max(1, valResiduals.length)
  const resVar =
    valResiduals.reduce((s, r) => s + (r - meanRes) ** 2, 0) / Math.max(1, valResiduals.length)
  const residualStd = Math.sqrt(resVar)

  // Average ticket from training window
  const totalTrainOrders = train.reduce((s, p) => s + p.ordersCount, 0)
  const avgTicketEur = totalTrainOrders > 0 ? round2(sumY / totalTrainOrders) : 28.0

  // 4) Drift monitor: recent 7d mean vs training mean
  const recent7 = ordered.slice(-7)
  const recent7dMeanEur = round2(recent7.reduce((s, p) => s + p.revenueEur, 0) / recent7.length)
  const meanShiftPct = meanY > 0 ? round2(((recent7dMeanEur - meanY) / meanY) * 100) : 0
  const absShift = Math.abs(meanShiftPct)
  const driftStatus: DriftMonitorResult["status"] =
    absShift >= 25 ? "drift_detected" : absShift >= 12 ? "watch" : "stable"

  // 5) Future horizon predictions using selected champion
  const lastDate = ordered[ordered.length - 1].date
  const predictions: ForecastPredictionPoint[] = []
  for (let step = 1; step <= horizonDays; step++) {
    const targetDate = addDaysUTC(lastDate, step)
    const dow = dowUTC(targetDate)
    const futureT = ordered.length - 1 + step
    let predRev: number
    if (selectedChampion === "sales-forecast-seasonal-ols-v2.0") {
      predRev = round2(Math.max(0, (interceptEur + dailyTrendSlopeEur * futureT) * weekdayFactors[dow]))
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
      predictedOrders: Math.max(0, Math.round(predRev / Math.max(1, avgTicketEur))),
      seasonalFactor: weekdayFactors[dow],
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
    modelVersion: "2.0.0",
    rollbackModelVersion: "seasonal-naive-j7-v1.0",
    selectedChampion,
    dataOrigin: options.dataOrigin ?? "live_supabase",
    dataOriginNote:
      options.dataOriginNote ??
      "Entraîné et évalué sur la série temporelle chronologique des commandes ERP.",
    datasetHash,
    trainedAt: new Date().toISOString(),
    split: {
      totalDays: ordered.length,
      trainDays: train.length,
      validationDays: val.length,
      trainStartDate: train[0].date,
      trainEndDate: train[train.length - 1].date,
      validationStartDate: val[0].date,
      validationEndDate: val[val.length - 1].date,
      leakageCheckPassed,
    },
    parameters: {
      interceptEur: round2(interceptEur),
      dailyTrendSlopeEur: Math.round(dailyTrendSlopeEur * 1000) / 1000,
      ridgeLambda,
      avgTicketEur,
      weekdayFactors,
    },
    evaluation: {
      seasonalOls: seasonalOlsMetrics,
      naiveBaselineJ7: naiveMetrics,
      maeImprovementVsBaselinePct,
      rmseImprovementVsBaselinePct,
    },
    drift: {
      recent7dMeanEur,
      trainMeanEur: round2(meanY),
      meanShiftPct,
      status: driftStatus,
    },
    historical: ordered.slice(-30),
    predictions,
  }
}
