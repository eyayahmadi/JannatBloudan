import { NextRequest, NextResponse } from "next/server"
import { createServiceRoleClient, requireRoles } from "@/lib/auth/admin-api"
import { hasServerSupabaseEnv } from "@/lib/supabase/config"
import { logAgentExecution } from "@/lib/ai/observability"
import {
  aggregateOrdersToDailySeries,
  buildOfflineBenchmarkDailySeries,
  trainAndForecastSales,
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
    let dataOrigin: "live_supabase" | "benchmark_insufficient_live_history" = "live_supabase"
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
        dataOriginNote = `Base Supabase indisponible localement (${error.message}). Évaluation sur jeu de benchmark déterministe étiqueté.`
      }
    } else {
      dataOriginNote = "Client Supabase admin non configuré localement. Évaluation sur jeu de benchmark déterministe étiqueté."
    }

    if (series.length < 14) {
      dataOrigin = "benchmark_insufficient_live_history"
      if (liveDailyCount > 0) {
        dataOriginNote = `Historique Supabase insuffisant (${liveDailyCount} jour(s) < 14 jours requis pour un split chronologique 80/20). Démonstration calibrée sur jeu de benchmark déterministe étiqueté.`
      }
      series = buildOfflineBenchmarkDailySeries(90)
    }

    const artifact = trainAndForecastSales(series, {
      horizonDays,
      trainRatio: 0.8,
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
        maeEur: artifact.evaluation.seasonalOls.maeEur,
        wapePct: artifact.evaluation.seasonalOls.wapePct,
        drift: artifact.drift.status,
      },
      latencyMs: Date.now() - startedAt,
      status: "success",
      userId: guard.user.id,
    })

    return NextResponse.json({
      success: true,
      mlops: artifact,
      // Backward-compatible summary fields for existing UI widgets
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
