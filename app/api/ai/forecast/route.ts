import { NextRequest, NextResponse } from "next/server"
import { createServiceRoleClient, requireRoles } from "@/lib/auth/admin-api"
import { hasServerSupabaseEnv } from "@/lib/supabase/config"
import { logAgentExecution } from "@/lib/ai/observability"
import {
  aggregateOrdersToDailySeries,
  buildOfflineBenchmarkDailySeries,
  trainAndForecastSales,
  type ForecastDataOrigin,
} from "@/lib/ml/sales-forecast-model"

export const dynamic = "force-dynamic"

export async function GET(request: NextRequest) {
  const startedAt = Date.now()
  const guard = await requireRoles(["ADMIN", "STAFF"])
  if (!guard.ok) return guard.response

  try {
    const horizonParam = Number(request.nextUrl.searchParams.get("days") ?? "14")
    const horizonDays = Number.isFinite(horizonParam) ? Math.min(30, Math.max(7, Math.round(horizonParam))) : 14

    let liveDailyCount = 0
    let series = [] as ReturnType<typeof aggregateOrdersToDailySeries>
    let dataOrigin: ForecastDataOrigin = "live_supabase_orders"
    let dataOriginNote = "Série chronologique réelle extraite de la table Supabase orders (90 derniers jours)."

    const supabase = hasServerSupabaseEnv() ? createServiceRoleClient() : null
    if (supabase) {
      const since = new Date(Date.now() - 90 * 24 * 60 * 60 * 1000).toISOString()
      const { data: orders, error } = await supabase
        .from("orders")
        .select("created_at, total, status")
        .gte("created_at", since)
        .limit(5000)

      if (!error && Array.isArray(orders)) {
        series = aggregateOrdersToDailySeries(orders)
        liveDailyCount = series.length
      } else if (error) {
        dataOriginNote = `Base Supabase indisponible localement (${error.message}). Évaluation exécutée sur jeu de benchmark synthétique déterministe (90 jours).`
      }
    } else {
      dataOriginNote = "Client Supabase admin non configuré localement. Évaluation exécutée sur jeu de benchmark synthétique déterministe (90 jours)."
    }

    if (series.length < 28) {
      dataOrigin = "synthetic_benchmark_90d"
      if (liveDailyCount > 0) {
        dataOriginNote = `Historique Supabase insuffisant (${liveDailyCount} jour(s) < 28 jours requis pour le split 3-way Train/Val/Test et la validation glissante). Démonstration calibrée sur jeu de benchmark synthétique déterministe (90 jours).`
      }
      series = buildOfflineBenchmarkDailySeries(90)
    }

    const artifact = trainAndForecastSales(series, {
      horizonDays,
      ridgeLambda: 2.0,
      dataOrigin,
      dataOriginNote,
    })

    const totalPredictedRevenue = Math.round(
      artifact.predictions.reduce((sum, p) => sum + p.predictedRevenueEur, 0) * 100,
    ) / 100
    const totalPredictedOrders = artifact.predictions.reduce((sum, p) => sum + p.predictedOrders, 0)

    void logAgentExecution({
      agentName: "ml_sales_forecast",
      input: { horizonDays, liveDailyCount, dataOrigin },
      output: {
        champion: artifact.selectedChampion,
        testMaeEur: artifact.evaluation.seasonalOls.maeEur,
        testWapePct: artifact.evaluation.seasonalOls.wapePct,
        rollingMeanMaeEur: artifact.rollingOriginCv.aggregate.meanOlsMaeEur,
        drift: artifact.drift.status,
      },
      latencyMs: Date.now() - startedAt,
      status: "success",
      userId: guard.user.id,
    })

    return NextResponse.json({
      success: true,
      mlops: artifact,
      historical: artifact.historical.map((d) => ({
        date: d.date,
        revenue: d.revenueEur,
        orders: d.ordersCount,
        dayOfWeek: d.dayOfWeek,
        isWeekend: d.isWeekend,
      })),
      predictions: artifact.predictions.map((p) => ({
        date: p.date,
        predictedRevenue: p.predictedRevenueEur,
        lowerBound: p.lowerBoundEur,
        upperBound: p.upperBoundEur,
        predictedOrders: p.predictedOrders,
        seasonalFactor: p.seasonalFactor,
      })),
      summary: {
        horizonDays,
        totalPredictedRevenue,
        totalPredictedOrders,
        selectedChampion: artifact.selectedChampion,
        maeEur: artifact.evaluation.seasonalOls.maeEur,
        rmseEur: artifact.evaluation.seasonalOls.rmseEur,
        wapePct: artifact.evaluation.seasonalOls.wapePct,
        maeImprovementVsBaselinePct: artifact.evaluation.maeImprovementVsBaselinePct,
        rollingCvMeanMaeEur: artifact.rollingOriginCv.aggregate.meanOlsMaeEur,
        rollingCvWinRatePct: artifact.rollingOriginCv.aggregate.olsWinRatePct,
        driftStatus: artifact.drift.status,
        dataOrigin: artifact.dataOrigin,
        dataOriginNote: artifact.dataOriginNote,
      },
    })
  } catch (err) {
    console.error("[api/ai/forecast] error:", err)
    return NextResponse.json(
      { error: "Erreur lors de l'entraînement ou du calcul de prévision des ventes." },
      { status: 500 },
    )
  }
}
