"use client"

import { useState, useEffect } from "react"
import {
  TrendingUp,
  TrendingDown,
  DollarSign,
  ShoppingCart,
  ShieldCheck,
  SlidersHorizontal,
  Activity,
  Database,
  CheckCircle2,
  AlertTriangle,
} from "lucide-react"
import { toast } from "sonner"
import { RequireAuth } from "@/components/auth/RequireAuth"
import { PageShell } from "@/components/site/PageShell"
import { SiteHeader } from "@/components/site/SiteHeader"
import { SiteFooter } from "@/components/site/SiteFooter"
import type { SalesForecastArtifact } from "@/lib/ml/sales-forecast-model"

type ForecastApiResponse = {
  success: boolean
  mlops: SalesForecastArtifact
  summary: {
    horizonDays: number
    totalPredictedRevenue: number
    totalPredictedOrders: number
    selectedChampion: string
    maeEur: number
    rmseEur: number
    wapePct: number
    maeImprovementVsBaselinePct: number
    rollingCvMeanMaeEur: number
    rollingCvWinRatePct: number
    driftStatus: "stable" | "watch" | "drift_detected"
    dataOrigin: "live_supabase_orders" | "synthetic_benchmark_90d" | "isolated_test_fixture"
    dataOriginNote: string
  }
}

const DAY_LABELS = ["Dim", "Lun", "Mar", "Mer", "Jeu", "Ven", "Sam"]

function driftBadge(status: "stable" | "watch" | "drift_detected") {
  if (status === "stable") {
    return { label: "Stable", cls: "bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300" }
  }
  if (status === "watch") {
    return { label: "Surveillance", cls: "bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300" }
  }
  return { label: "Dérive détectée", cls: "bg-red-100 text-red-800 dark:bg-red-950/60 dark:text-red-300" }
}

export default function ForecastPage() {
  const [data, setData] = useState<ForecastApiResponse | null>(null)
  const [loading, setLoading] = useState(true)
  const [horizonDays, setHorizonDays] = useState<7 | 14 | 30>(14)
  const [promo, setPromo] = useState(-10)
  const [budget, setBudget] = useState(0)

  useEffect(() => {
    let cancelled = false
    const controller = new AbortController()
    setLoading(true)
    fetch(`/api/ai/forecast?days=${horizonDays}`, { signal: controller.signal, cache: "no-store" })
      .then((r) => {
        if (!r.ok) throw new Error(`HTTP ${r.status}`)
        return r.json()
      })
      .then((d: ForecastApiResponse) => {
        if (!cancelled) setData(d)
      })
      .catch((err) => {
        if (!cancelled && err?.name !== "AbortError") {
          toast.error("Erreur lors du chargement des prévisions MLOps")
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })
    return () => {
      cancelled = true
      controller.abort()
    }
  }, [horizonDays])

  const artifact = data?.mlops
  const predictions = artifact?.predictions ?? []
  const historical = artifact?.historical ?? []
  const baseRevenue = data?.summary?.totalPredictedRevenue ?? 0
  const promoMultiplier = 1 + Math.abs(promo) * 0.008
  const budgetMultiplier = 1 + budget * 0.0004
  const simulatedRevenue = Math.round(baseRevenue * promoMultiplier * budgetMultiplier)

  const avgHistRevenue =
    historical.length > 0
      ? Math.round((historical.reduce((s, d) => s + d.revenueEur, 0) / historical.length) * 100) / 100
      : 0
  const avgHistOrders =
    historical.length > 0
      ? Math.round(historical.reduce((s, d) => s + d.ordersCount, 0) / historical.length)
      : 0
  const totalHistRevenue = Math.round(historical.reduce((s, d) => s + d.revenueEur, 0) * 100) / 100
  const bestDay = historical.reduce(
    (best, cur) => (cur.revenueEur > best.revenueEur ? cur : best),
    historical[0] ?? { date: "—", revenueEur: 0 },
  )

  const maxUpper = Math.max(1, ...predictions.map((p) => p.upperBoundEur))
  const drift = driftBadge(artifact?.drift.status ?? "stable")

  return (
    <RequireAuth roles={["ADMIN", "STAFF"]}>
      <PageShell>
        <SiteHeader backHref="/admin/ai" />

        <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <h1 className="font-display text-2xl font-bold tracking-tight text-amber-950 dark:text-amber-100 sm:text-3xl">
                Prévisions Business MLOps (Seasonal OLS v2.1)
              </h1>
              <p className="mt-1 text-sm text-amber-800/70 dark:text-amber-300/70">
                Split chronologique 3-way anti-fuite, validation temporelle glissante & sélection Champion/Rollback
              </p>
            </div>

            <div className="flex items-center gap-2 rounded-xl border border-amber-200/70 bg-white/80 p-1 shadow-sm dark:border-amber-800/40 dark:bg-amber-950/40">
              {([7, 14, 30] as const).map((d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => setHorizonDays(d)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                    horizonDays === d
                      ? "bg-amber-700 text-white shadow"
                      : "text-amber-900 hover:bg-amber-100 dark:text-amber-200 dark:hover:bg-amber-900/40"
                  }`}
                >
                  {d} jours
                </button>
              ))}
            </div>
          </div>

          {loading ? (
            <div className="mt-12 text-center text-amber-700 dark:text-amber-400">
              Entraînement et évaluation chronologique en cours...
            </div>
          ) : data && artifact ? (
            <div className="mt-6 space-y-8">
              {/* Transparence origine des données */}
              <div
                className={`flex flex-wrap items-center justify-between gap-3 rounded-2xl border p-4 text-sm ${
                  artifact.dataOrigin === "live_supabase_orders"
                    ? "border-emerald-300 bg-emerald-50/70 text-emerald-950 dark:border-emerald-800/60 dark:bg-emerald-950/30 dark:text-emerald-200"
                    : "border-amber-300 bg-amber-50/80 text-amber-950 dark:border-amber-700/60 dark:bg-amber-950/40 dark:text-amber-200"
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <Database className="h-4 w-4 shrink-0" />
                  <div>
                    <span className="font-semibold">
                      Origine :{" "}
                      {artifact.dataOrigin === "live_supabase_orders"
                        ? "Commandes réelles Supabase"
                        : "Benchmark synthétique déterministe (90 j)"}
                    </span>
                    <span className="ml-2 text-xs opacity-80">{artifact.dataOriginNote}</span>
                  </div>
                </div>
                <span className="rounded-md bg-black/5 px-2 py-0.5 font-mono text-[11px] dark:bg-white/10">
                  SHA-256 : {artifact.datasetHash}
                </span>
              </div>

              {/* Cartes MLOps Champion / Performance / Drift */}
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <div className="rounded-2xl border border-amber-200/60 bg-white/80 p-5 shadow-sm dark:border-amber-800/40 dark:bg-amber-950/30">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium text-amber-700/70 dark:text-amber-400/70">Modèle Champion</span>
                    <ShieldCheck className="h-4 w-4 text-emerald-600" />
                  </div>
                  <p className="mt-2 truncate font-mono text-sm font-bold text-amber-950 dark:text-amber-100">
                    {artifact.selectedChampion}
                  </p>
                  <p className="mt-1 text-[11px] text-amber-700/70 dark:text-amber-400/70">
                    Rollback : {artifact.rollbackModelVersion}
                  </p>
                </div>

                <div className="rounded-2xl border border-amber-200/60 bg-white/80 p-5 shadow-sm dark:border-amber-800/40 dark:bg-amber-950/30">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium text-amber-700/70 dark:text-amber-400/70">
                      Test Isolé (MAE · WAPE)
                    </span>
                    {artifact.evaluation.maeImprovementVsBaselinePct >= 0 ? (
                      <TrendingUp className="h-4 w-4 text-emerald-600" />
                    ) : (
                      <TrendingDown className="h-4 w-4 text-red-500" />
                    )}
                  </div>
                  <p className="mt-2 text-2xl font-bold text-amber-950 dark:text-amber-100">
                    {artifact.evaluation.seasonalOls.maeEur.toFixed(2)} €{" "}
                    <span className="text-sm font-semibold text-emerald-600">
                      ({artifact.evaluation.seasonalOls.wapePct.toFixed(2)} %)
                    </span>
                  </p>
                  <p className="mt-1 text-[11px] text-emerald-700 dark:text-emerald-400">
                    {artifact.evaluation.maeImprovementVsBaselinePct >= 0 ? "-" : "+"}
                    {Math.abs(artifact.evaluation.maeImprovementVsBaselinePct).toFixed(1)} % erreur vs Naive J-7 (
                    {artifact.evaluation.naiveBaselineJ7.maeEur.toFixed(2)} €)
                  </p>
                </div>

                <div className="rounded-2xl border border-amber-200/60 bg-white/80 p-5 shadow-sm dark:border-amber-800/40 dark:bg-amber-950/30">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium text-amber-700/70 dark:text-amber-400/70">
                      CA Prévu ({horizonDays} j)
                    </span>
                    <DollarSign className="h-4 w-4 text-amber-600" />
                  </div>
                  <p className="mt-2 text-2xl font-bold text-amber-950 dark:text-amber-100">
                    {Math.round(baseRevenue).toLocaleString("fr-FR")} €
                  </p>
                  <p className="mt-1 flex items-center gap-1 text-[11px] text-amber-700/70 dark:text-amber-400/70">
                    <ShoppingCart className="h-3 w-3" /> {data.summary.totalPredictedOrders} commandes estimées
                  </p>
                </div>

                <div className="rounded-2xl border border-amber-200/60 bg-white/80 p-5 shadow-sm dark:border-amber-800/40 dark:bg-amber-950/30">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium text-amber-700/70 dark:text-amber-400/70">
                      Surveillance Dérive (Drift)
                    </span>
                    <Activity className="h-4 w-4 text-amber-600" />
                  </div>
                  <div className="mt-2 flex items-center gap-2">
                    <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${drift.cls}`}>
                      {drift.label}
                    </span>
                    <span className="text-sm font-bold text-amber-950 dark:text-amber-100">
                      {artifact.drift.meanShiftPct >= 0 ? "+" : ""}
                      {artifact.drift.meanShiftPct.toFixed(1)} %
                    </span>
                  </div>
                  <p className="mt-1 text-[11px] text-amber-700/70 dark:text-amber-400/70">
                    Moy. 7j : {artifact.drift.recent7dMeanEur.toFixed(0)} € vs Train {artifact.drift.trainMeanEur.toFixed(0)} €
                  </p>
                </div>
              </div>

              {/* Graphique prévisions + intervalles 90 % */}
              <section className="rounded-2xl border border-amber-200/60 bg-white/80 p-6 shadow-sm dark:border-amber-800/40 dark:bg-amber-950/30">
                <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                  <h2 className="text-lg font-semibold text-amber-950 dark:text-amber-100">
                    Prévisions journalières ({horizonDays} jours) & Intervalle de confiance 90 %
                  </h2>
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-700 dark:text-emerald-400">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    Split 3-way ({artifact.split.trainDays}j Train / {artifact.split.validationDays}j Val /{" "}
                    {artifact.split.testDays}j Test · Anti-fuite vérifié)
                  </span>
                </div>
                <div className="flex items-end gap-1.5 overflow-x-auto pb-2 pt-6">
                  {predictions.map((p) => {
                    const barH = Math.max(8, (p.predictedRevenueEur / maxUpper) * 180)
                    const upperH = Math.max(barH, (p.upperBoundEur / maxUpper) * 180)
                    const lowerH = Math.max(4, (p.lowerBoundEur / maxUpper) * 180)
                    return (
                      <div key={p.date} className="flex min-w-[44px] flex-1 flex-col items-center gap-1">
                        <span className="text-[10px] font-bold text-amber-900 dark:text-amber-200">
                          {Math.round(p.predictedRevenueEur)}€
                        </span>
                        <div className="relative w-full" style={{ height: `${upperH}px` }}>
                          <div
                            className="absolute inset-x-0 bottom-0 rounded-t-md bg-amber-200/50 dark:bg-amber-800/30"
                            style={{ height: `${upperH}px` }}
                          />
                          <div
                            className="absolute inset-x-0 bottom-0 rounded-t-md bg-gradient-to-t from-orange-600 to-amber-400"
                            style={{ height: `${barH}px` }}
                          />
                          <div
                            className="absolute inset-x-0 bottom-0 rounded-t-md border-t border-dashed border-amber-950/30"
                            style={{ height: `${lowerH}px` }}
                          />
                        </div>
                        <span className="text-[10px] font-semibold text-amber-800 dark:text-amber-300">
                          {DAY_LABELS[p.dayOfWeek] ?? "?"}
                        </span>
                        <span className="text-[9px] text-amber-700/60 dark:text-amber-400/60">
                          {p.date.slice(5)}
                        </span>
                      </div>
                    )
                  })}
                </div>
              </section>

              {/* Validation temporelle glissante (Rolling-Origin CV) */}
              <section className="rounded-2xl border border-amber-200/60 bg-white/80 p-6 shadow-sm dark:border-amber-800/40 dark:bg-amber-950/30">
                <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                  <h2 className="text-lg font-semibold text-amber-950 dark:text-amber-100">
                    Validation Temporelle Glissante ({artifact.rollingOriginCv.foldsCount} plis ×{" "}
                    {artifact.rollingOriginCv.foldHorizonDays} j)
                  </h2>
                  <span className="text-xs font-semibold text-amber-800 dark:text-amber-300">
                    Moyenne OLS : {artifact.rollingOriginCv.aggregate.meanOlsMaeEur.toFixed(2)} € (WAPE{" "}
                    {artifact.rollingOriginCv.aggregate.meanOlsWapePct.toFixed(2)} %) vs Naive J-7 :{" "}
                    {artifact.rollingOriginCv.aggregate.meanNaiveMaeEur.toFixed(2)} € (Gain{" "}
                    {artifact.rollingOriginCv.aggregate.maeImprovementPct.toFixed(1)} %)
                  </span>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead>
                      <tr className="border-b border-amber-200/70 text-amber-700 dark:border-amber-800/50 dark:text-amber-300">
                        <th className="px-3 py-2">Pli</th>
                        <th className="px-3 py-2">Fenêtre Train</th>
                        <th className="px-3 py-2">Fenêtre Évaluée</th>
                        <th className="px-3 py-2 text-right">OLS MAE / WAPE</th>
                        <th className="px-3 py-2 text-right">Naive J-7 MAE / WAPE</th>
                        <th className="px-3 py-2 text-center">Vainqueur</th>
                      </tr>
                    </thead>
                    <tbody>
                      {artifact.rollingOriginCv.folds.map((f) => (
                        <tr key={f.foldIndex} className="border-b border-amber-100/70 dark:border-amber-900/30">
                          <td className="px-3 py-2 font-semibold">#{f.foldIndex}</td>
                          <td className="px-3 py-2 font-mono">{f.trainSize} j (→ {f.trainEndDate})</td>
                          <td className="px-3 py-2 font-mono">
                            {f.evalStartDate} → {f.evalEndDate}
                          </td>
                          <td className="px-3 py-2 text-right font-semibold">
                            {f.seasonalOls.maeEur.toFixed(2)} € · {f.seasonalOls.wapePct.toFixed(2)} %
                          </td>
                          <td className="px-3 py-2 text-right">
                            {f.naiveBaselineJ7.maeEur.toFixed(2)} € · {f.naiveBaselineJ7.wapePct.toFixed(2)} %
                          </td>
                          <td className="px-3 py-2 text-center">
                            <span
                              className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                                f.olsBeatsBaseline
                                  ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300"
                                  : "bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300"
                              }`}
                            >
                              {f.olsBeatsBaseline ? "Seasonal OLS" : "Naive J-7"}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>

              {/* Simulation What-If */}
              <section className="rounded-2xl border border-amber-200/60 bg-white/80 p-6 shadow-sm dark:border-amber-800/40 dark:bg-amber-950/30">
                <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold text-amber-950 dark:text-amber-100">
                  <SlidersHorizontal className="h-5 w-5 text-orange-600" /> Simulation What-If ({horizonDays} j)
                </h2>
                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <label className="mb-2 block text-sm font-medium text-amber-800 dark:text-amber-300">
                      Promotion ciblée : {promo}%
                    </label>
                    <input
                      type="range"
                      min={-30}
                      max={-5}
                      value={promo}
                      onChange={(e) => setPromo(Number(e.target.value))}
                      className="w-full accent-amber-600"
                    />
                  </div>
                  <div>
                    <label className="mb-2 block text-sm font-medium text-amber-800 dark:text-amber-300">
                      Budget marketing : {budget} EUR
                    </label>
                    <input
                      type="range"
                      min={0}
                      max={500}
                      step={10}
                      value={budget}
                      onChange={(e) => setBudget(Number(e.target.value))}
                      className="w-full accent-amber-600"
                    />
                  </div>
                </div>
                <div className="mt-5 rounded-xl bg-gradient-to-r from-amber-50 to-orange-50 p-5 dark:from-amber-950/40 dark:to-orange-950/30">
                  <p className="text-sm text-amber-700/80 dark:text-amber-400/70">
                    CA projeté simulé ({horizonDays} jours)
                  </p>
                  <p className="text-3xl font-bold text-amber-950 dark:text-amber-100">
                    {simulatedRevenue.toLocaleString("fr-FR")} €
                  </p>
                  {baseRevenue > 0 && simulatedRevenue > baseRevenue && (
                    <p className="mt-1 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                      +{((simulatedRevenue / baseRevenue - 1) * 100).toFixed(1)} % vs prévision de base
                    </p>
                  )}
                </div>
              </section>

              {/* Résumé historique */}
              <section className="rounded-2xl border border-amber-200/60 bg-white/80 p-6 shadow-sm dark:border-amber-800/40 dark:bg-amber-950/30">
                <h2 className="mb-4 text-lg font-semibold text-amber-950 dark:text-amber-100">
                  Résumé historique (30 derniers jours affichés)
                </h2>
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  {[
                    { label: "CA moyen / jour", value: `${avgHistRevenue.toLocaleString("fr-FR")} €` },
                    { label: "Commandes moy. / jour", value: String(avgHistOrders) },
                    { label: "CA cumulé (30 j)", value: `${totalHistRevenue.toLocaleString("fr-FR")} €` },
                    {
                      label: "Meilleur jour",
                      value: `${bestDay.date} — ${Math.round(bestDay.revenueEur).toLocaleString("fr-FR")} €`,
                    },
                  ].map((item) => (
                    <div key={item.label} className="rounded-xl bg-amber-50/50 p-4 dark:bg-amber-950/40">
                      <p className="text-xs font-medium text-amber-700/70 dark:text-amber-400/60">{item.label}</p>
                      <p className="mt-1 text-lg font-bold text-amber-950 dark:text-amber-100">{item.value}</p>
                    </div>
                  ))}
                </div>
              </section>
            </div>
          ) : (
            <div className="mt-12 flex items-center justify-center gap-2 text-red-600">
              <AlertTriangle className="h-5 w-5" /> Erreur de chargement des prévisions
            </div>
          )}
        </main>

        <SiteFooter />
      </PageShell>
    </RequireAuth>
  )
}
