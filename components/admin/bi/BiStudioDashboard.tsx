"use client"

import { useCallback, useEffect, useMemo, useState } from "react"
import Link from "next/link"
import {
  Activity,
  AlertTriangle,
  ArrowRight,
  BarChart2,
  BarChart3,
  CheckCircle2,
  Database,
  Download,
  FileText,
  Flame,
  Grid3X3,
  Layers,
  Lightbulb,
  LineChart as LineChartIcon,
  Loader2,
  PieChart as PieChartIcon,
  Radar as RadarIcon,
  Radio,
  RefreshCw,
  ScatterChart as ScatterIcon,
  SlidersHorizontal,
  Sparkles,
  Table as TableIcon,
  TrendingDown,
  TrendingUp,
  Zap,
} from "lucide-react"
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ComposedChart,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  PolarAngleAxis,
  PolarGrid,
  PolarRadiusAxis,
  Radar,
  RadarChart,
  ResponsiveContainer,
  Scatter,
  ScatterChart,
  Tooltip,
  XAxis,
  YAxis,
  ZAxis,
} from "recharts"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import { onRealtimeRefresh, scopeMatches } from "@/lib/realtime/bus"
import {
  BI_CHARTS,
  BI_DIMENSIONS,
  BI_METRICS,
  BI_PRESETS,
  recommendChartType,
  type BiChartType,
  type BiDimensionId,
  type BiMetricId,
  type BiPayload,
  type BiPeriod,
  type BiRow,
} from "@/lib/bi/bi-engine"

const PALETTE = [
  "#b45309", // warm amber-700
  "#d97706", // gold-600
  "#059669", // emerald-600
  "#2563eb", // blue-600
  "#7c3aed", // violet-600
  "#dc2626", // rose-600
  "#0891b2", // cyan-600
  "#ca8a04", // yellow-600
]

const QUADRANT_META = {
  star: { label: "Star (Forte vente · Fort CA)", color: "#059669", bg: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300" },
  plowhorse: { label: "Vache à lait (Volume élevé)", color: "#2563eb", bg: "bg-blue-500/15 text-blue-700 dark:text-blue-300" },
  puzzle: { label: "Dilemme (Fort CA · À promouvoir)", color: "#d97706", bg: "bg-amber-500/15 text-amber-700 dark:text-amber-300" },
  dog: { label: "À revoir (Faible rotation)", color: "#dc2626", bg: "bg-rose-500/15 text-rose-700 dark:text-rose-300" },
} as const

const CHART_ICONS: Record<BiChartType, typeof BarChart3> = {
  area: TrendingUp,
  line: LineChartIcon,
  bar: BarChart3,
  horizontalBar: BarChart2,
  donut: PieChartIcon,
  composed: Layers,
  scatter: ScatterIcon,
  radar: RadarIcon,
  heatmap: Grid3X3,
  table: TableIcon,
}

function formatMetricValue(value: number, metric: BiMetricId): string {
  const meta = BI_METRICS.find((m) => m.id === metric)
  if (meta?.unit === "EUR") {
    return `${value.toLocaleString("fr-FR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} €`
  }
  return value.toLocaleString("fr-FR")
}

function formatCompactValue(value: number, metric: BiMetricId): string {
  const meta = BI_METRICS.find((m) => m.id === metric)
  if (meta?.unit === "EUR") {
    if (value >= 1000) return `${(value / 1000).toFixed(1)}k€`
    return `${Math.round(value)}€`
  }
  return String(Math.round(value))
}

function exportCsv(rows: BiRow[], filename: string) {
  const headers = ["Clé", "Libellé", "CA (€)", "Commandes", "Panier Moyen (€)", "Quantité", "Marge Estimée (€)", "Part (%)"]
  const lines = [
    headers.join(";"),
    ...rows.map((r) =>
      [
        r.key,
        `"${r.label.replace(/"/g, '""')}"`,
        r.revenue.toFixed(2),
        r.orders,
        r.avgBasket.toFixed(2),
        r.quantity,
        r.estimatedMargin.toFixed(2),
        r.sharePct.toFixed(1),
      ].join(";"),
    ),
  ]
  const blob = new Blob(["\uFEFF" + lines.join("\n")], { type: "text/csv;charset=utf-8;" })
  const url = URL.createObjectURL(blob)
  const a = document.createElement("a")
  a.href = url
  a.download = filename
  a.click()
  URL.revokeObjectURL(url)
}

export function BiStudioDashboard() {
  const [period, setPeriod] = useState<BiPeriod>("7d")
  const [channel, setChannel] = useState<string>("all")
  const [station, setStation] = useState<string>("all")
  const [dimension, setDimension] = useState<BiDimensionId>("day")
  const [metric, setMetric] = useState<BiMetricId>("revenue")
  const [chartType, setChartType] = useState<BiChartType>("composed")
  const [autoFollowRecommendation, setAutoFollowRecommendation] = useState<boolean>(false)
  const [liveAutoRefresh, setLiveAutoRefresh] = useState<boolean>(true)
  const [data, setData] = useState<BiPayload | null>(null)
  const [loading, setLoading] = useState<boolean>(true)
  const [refreshing, setRefreshing] = useState<boolean>(false)
  const [error, setError] = useState<string | null>(null)

  const recommendation = useMemo(() => recommendChartType(dimension, metric), [dimension, metric])

  const loadBi = useCallback(
    async (silent = false) => {
      if (silent) setRefreshing(true)
      else setLoading(true)
      try {
        const qs = new URLSearchParams({
          period,
          channel,
          station,
          _: String(Date.now()),
        })
        const res = await fetch(`/api/admin/bi?${qs.toString()}`, {
          cache: "no-store",
          headers: { "Cache-Control": "no-cache" },
        })
        const json = (await res.json()) as BiPayload & { error?: string }
        if (!res.ok) {
          setError(json.error ?? "Impossible de charger les données BI")
          return
        }
        setData(json)
        setError(null)
      } catch {
        setError("Réseau indisponible pour la collecte BI")
      } finally {
        setLoading(false)
        setRefreshing(false)
      }
    },
    [period, channel, station],
  )

  useEffect(() => {
    void loadBi(false)
  }, [loadBi])

  useEffect(() => {
    if (!liveAutoRefresh) return
    const interval = window.setInterval(() => void loadBi(true), 20_000)
    const unsub = onRealtimeRefresh((scope) => {
      if (scopeMatches(["orders", "tables", "menu", "stations"], scope)) {
        void loadBi(true)
      }
    })
    return () => {
      window.clearInterval(interval)
      unsub()
    }
  }, [liveAutoRefresh, loadBi])

  const handleDimensionChange = (nextDim: BiDimensionId) => {
    setDimension(nextDim)
    if (autoFollowRecommendation) {
      setChartType(recommendChartType(nextDim, metric).recommended)
    }
  }

  const handleMetricChange = (nextMetric: BiMetricId) => {
    setMetric(nextMetric)
    if (autoFollowRecommendation) {
      setChartType(recommendChartType(dimension, nextMetric).recommended)
    }
  }

  const applyPreset = (presetId: string) => {
    const p = BI_PRESETS.find((x) => x.id === presetId)
    if (!p) return
    setDimension(p.dimension)
    setMetric(p.metric)
    setChartType(p.chart)
  }

  const activeRows = useMemo(() => {
    if (!data) return []
    return data.dimensions[dimension] ?? []
  }, [data, dimension])

  const activeMetricMeta = useMemo(
    () => BI_METRICS.find((m) => m.id === metric) ?? BI_METRICS[0]!,
    [metric],
  )
  const activeDimMeta = useMemo(
    () => BI_DIMENSIONS.find((d) => d.id === dimension) ?? BI_DIMENSIONS[0]!,
    [dimension],
  )

  const heatmapMaxOrders = useMemo(() => {
    if (!data?.heatmap.length) return 1
    return Math.max(1, ...data.heatmap.map((c) => c.orders))
  }, [data])

  const heatmapSlots = useMemo(() => {
    if (!data?.heatmap.length) return []
    return [...new Set(data.heatmap.map((c) => c.slotLabel))]
  }, [data])

  const heatmapWeekdays = ["Lun", "Mar", "Mer", "Jeu", "Ven", "Sam", "Dim"]

  return (
    <div className="space-y-6">
      {/* 1. Bandeau Architecture ERP -> Collecte -> BI -> Décision Temps Réel */}
      <Card className="overflow-hidden border-amber-200/70 bg-gradient-to-br from-[#231812] via-[#2c1e16] to-[#3a2618] text-amber-50 shadow-lg dark:border-amber-900/50">
        <CardContent className="p-5 sm:p-6">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <Badge className="border-amber-400/30 bg-amber-500/20 text-amber-200 hover:bg-amber-500/25">
                  <Radio className={cn("mr-1.5 h-3 w-3", liveAutoRefresh && "animate-pulse text-emerald-400")} />
                  {data?.source === "supabase" ? "Collecte ERP Supabase Live" : "Mode Démonstration BI"}
                </Badge>
                {data ? (
                  <Badge variant="outline" className="border-amber-200/25 text-amber-100/90">
                    {data.totalRecordsCollected.toLocaleString("fr-FR")} enregistrements collectés · {data.queryLatencyMs} ms
                  </Badge>
                ) : null}
              </div>
              <h2 className="font-display text-xl font-semibold tracking-tight text-white sm:text-2xl">
                Pipeline ERP → Collecte de Données → Studio BI → Prise de Décision
              </h2>
              <p className="max-w-3xl text-xs leading-relaxed text-amber-100/75 sm:text-sm">
                Chaque commande (QR, POS, Serveur, Livraison), encaissement, mouvement de stock et réservation
                est collecté en continu par l&apos;ERP, agrégé multi-dimensions et transformé en visualisations
                configurables et actions prioritaires en temps réel.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <Button
                type="button"
                size="sm"
                variant="outline"
                onClick={() => setLiveAutoRefresh((v) => !v)}
                className={cn(
                  "border-amber-200/30 bg-white/10 text-amber-50 hover:bg-white/20",
                  liveAutoRefresh && "border-emerald-400/50 bg-emerald-500/20 text-emerald-100",
                )}
              >
                <Activity className="mr-1.5 h-3.5 w-3.5" />
                Temps réel : {liveAutoRefresh ? "ON" : "OFF"}
              </Button>
              <Button
                type="button"
                size="sm"
                variant="outline"
                disabled={refreshing}
                onClick={() => void loadBi(true)}
                className="border-amber-200/30 bg-white/10 text-amber-50 hover:bg-white/20"
              >
                <RefreshCw className={cn("mr-1.5 h-3.5 w-3.5", refreshing && "animate-spin")} />
                Actualiser
              </Button>
              <Button
                asChild
                size="sm"
                variant="outline"
                className="border-amber-200/30 bg-white/10 text-amber-50 hover:bg-white/20"
              >
                <Link href="/admin/ops-hub">
                  <Zap className="mr-1.5 h-3.5 w-3.5 text-amber-300" />
                  DataOps / MLOps
                </Link>
              </Button>
              <Button
                type="button"
                size="sm"
                disabled={!activeRows.length}
                onClick={() => exportCsv(activeRows, `jannat-bi-${dimension}-${period}.csv`)}
                className="bg-amber-500 text-stone-950 hover:bg-amber-400"
              >
                <Download className="mr-1.5 h-3.5 w-3.5" />
                Export CSV
              </Button>
            </div>
          </div>

          {/* Mini schéma visuel de la chaîne de valeur data */}
          <div className="mt-5 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                step: "1. ERP Quotidien",
                desc: "POS, Menu QR, Serveurs, KDS, Caisse, Stocks",
                metric: `${data?.collectionSources.length ?? 8} sources`,
                icon: Database,
              },
              {
                step: "2. Collecte & ETL Live",
                desc: "Nettoyage, normalisation canaux & calcul marges",
                metric: data ? `${data.totalRecordsCollected.toLocaleString("fr-FR")} lignes` : "—",
                icon: Zap,
              },
              {
                step: "3. Visualisation BI",
                desc: "8 dimensions × 5 KPIs × 10 types de graphiques",
                metric: activeDimMeta.shortLabel,
                icon: BarChart3,
              },
              {
                step: "4. Prise de Décision",
                desc: "Alertes priorisées & liens d'action ERP directs",
                metric: `${data?.decisions.length ?? 0} actions`,
                icon: Lightbulb,
              },
            ].map((item) => {
              const Icon = item.icon
              return (
                <div
                  key={item.step}
                  className="flex items-start gap-3 rounded-xl border border-amber-200/15 bg-white/[0.06] p-3 backdrop-blur-sm"
                >
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-amber-500/20 text-amber-300">
                    <Icon className="h-4 w-4" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <p className="truncate text-xs font-semibold text-white">{item.step}</p>
                      <span className="shrink-0 rounded-full bg-amber-400/20 px-2 py-0.5 text-[10px] font-medium text-amber-200">
                        {item.metric}
                      </span>
                    </div>
                    <p className="mt-0.5 text-[11px] leading-snug text-amber-100/70">{item.desc}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </CardContent>
      </Card>

      {/* Filtres Globaux (Période, Canal, Station) */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border/70 bg-card/90 p-3.5 shadow-sm">
        <div className="flex flex-wrap items-center gap-2">
          <span className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
            <SlidersHorizontal className="h-3.5 w-3.5 text-amber-600" />
            Période :
          </span>
          {(
            [
              ["today", "Aujourd'hui"],
              ["7d", "7 jours"],
              ["30d", "30 jours"],
              ["90d", "90 jours"],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setPeriod(id)}
              className={cn(
                "rounded-full px-3 py-1.5 text-xs font-medium transition",
                period === id
                  ? "bg-amber-600 text-white shadow-sm"
                  : "bg-muted text-muted-foreground hover:bg-muted/80 hover:text-foreground",
              )}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <select
            aria-label="Filtrer par canal ERP"
            value={channel}
            onChange={(e) => setChannel(e.target.value)}
            className="h-8 rounded-lg border border-border bg-background px-2.5 text-xs font-medium text-foreground"
          >
            <option value="all">Tous les canaux</option>
            <option value="qr">Menu QR Table</option>
            <option value="server">Prise Serveur</option>
            <option value="pos">Caisse / POS</option>
            <option value="delivery">Livraison &amp; Web</option>
          </select>

          <select
            aria-label="Filtrer par station"
            value={station}
            onChange={(e) => setStation(e.target.value)}
            className="h-8 rounded-lg border border-border bg-background px-2.5 text-xs font-medium text-foreground"
          >
            <option value="all">Toutes les stations</option>
            <option value="KITCHEN">Cuisine (KDS)</option>
            <option value="BAR">Bar &amp; Boissons</option>
            <option value="SHISHA">Lounge Chicha</option>
          </select>

          {data?.generatedAt ? (
            <span className="text-[11px] text-muted-foreground">
              MAJ {new Date(data.generatedAt).toLocaleTimeString("fr-FR")}
            </span>
          ) : null}
        </div>
      </div>

      {error ? (
        <Card className="border-rose-300 bg-rose-50/70 dark:border-rose-900 dark:bg-rose-950/30">
          <CardContent className="flex items-center gap-2 py-3 text-sm text-rose-700 dark:text-rose-300">
            <AlertTriangle className="h-4 w-4 shrink-0" />
            {error}
          </CardContent>
        </Card>
      ) : null}

      {loading && !data ? (
        <div className="flex items-center justify-center gap-2 py-16 text-sm text-muted-foreground">
          <Loader2 className="h-5 w-5 animate-spin text-amber-600" />
          Collecte et agrégation des données ERP en cours…
        </div>
      ) : data ? (
        <>
          {/* 2. Barre KPI Exécutive (6 indicateurs clés) */}
          <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
            <KpiCard
              label="Chiffre d'affaires"
              value={`${data.kpis.totalRevenue.toLocaleString("fr-FR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} €`}
              delta={data.kpis.revenueDeltaPct}
              sub="vs période préc."
            />
            <KpiCard
              label="Commandes actives"
              value={data.kpis.totalOrders.toLocaleString("fr-FR")}
              delta={data.kpis.ordersDeltaPct}
              sub={`${data.kpis.totalItemsSold} articles vendus`}
            />
            <KpiCard
              label="Panier moyen"
              value={`${data.kpis.avgBasket.toFixed(2)} €`}
              delta={data.kpis.avgBasketDeltaPct}
              sub={`Annulations : ${data.kpis.cancellationRatePct.toFixed(1)}%`}
            />
            <KpiCard
              label="Marge estimée"
              value={`${data.kpis.estimatedGrossMargin.toLocaleString("fr-FR", { maximumFractionDigits: 0 })} €`}
              badge={`${data.kpis.estimatedMarginPct.toFixed(1)}%`}
              sub={`Dépenses : ${data.kpis.totalExpenses.toFixed(0)} €`}
            />
            <KpiCard
              label="Occupation salle"
              value={`${data.kpis.activeTablesCount}/${data.kpis.totalTablesCount}`}
              badge={`${data.kpis.tableOccupancyPct.toFixed(0)}%`}
              sub={`${data.kpis.reservationsCount} réservations`}
            />
            <KpiCard
              label="Santé stock"
              value={
                data.kpis.outOfStockCount > 0
                  ? `${data.kpis.outOfStockCount} rupture(s)`
                  : `${data.kpis.lowStockCount} alerte(s)`
              }
              tone={data.kpis.outOfStockCount > 0 ? "danger" : data.kpis.lowStockCount > 0 ? "warn" : "ok"}
              sub={`Valeur : ${data.kpis.inventoryValue.toLocaleString("fr-FR", { maximumFractionDigits: 0 })} €`}
            />
          </div>

          {/* 3. STUDIO DE VISUALISATION CONFIGURABLE */}
          <Card className="border-border/80 shadow-sm">
            <CardHeader className="space-y-4 border-b border-border/60 pb-5">
              <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
                <div>
                  <CardTitle className="flex items-center gap-2 text-lg sm:text-xl">
                    <Sparkles className="h-5 w-5 text-amber-600" />
                    Explorateur BI Interactif — Choisissez votre visualisation
                  </CardTitle>
                  <CardDescription className="mt-1">
                    Sélectionnez librement <strong>ce que vous mesurez (KPI)</strong>,{" "}
                    <strong>en fonction de quoi (Dimension)</strong> et <strong>le type de graphique</strong>.
                  </CardDescription>
                </div>

                <label className="flex cursor-pointer items-center gap-2 self-start rounded-full border border-border bg-muted/50 px-3 py-1.5 text-xs font-medium">
                  <input
                    type="checkbox"
                    checked={autoFollowRecommendation}
                    onChange={(e) => setAutoFollowRecommendation(e.target.checked)}
                    className="accent-amber-600"
                  />
                  Choix graphique auto (IA)
                </label>
              </div>

              {/* Presets PFE en 1 clic */}
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
                  Analyses prêtes :
                </span>
                {BI_PRESETS.map((p) => {
                  const isActive =
                    dimension === p.dimension && metric === p.metric && chartType === p.chart
                  return (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => applyPreset(p.id)}
                      className={cn(
                        "rounded-full border px-3 py-1 text-xs font-medium transition",
                        isActive
                          ? "border-amber-600 bg-amber-600/15 text-amber-900 dark:text-amber-200"
                          : "border-border bg-background text-muted-foreground hover:border-amber-400/60 hover:text-foreground",
                      )}
                    >
                      {p.label}
                    </button>
                  )
                })}
              </div>

              {/* Contrôles 3 colonnes : Métrique × Dimension × Visualisation */}
              <div className="grid gap-4 lg:grid-cols-12">
                {/* Col 1 : Indicateur (Axe Y) */}
                <div className="space-y-1.5 lg:col-span-4">
                  <p className="text-xs font-semibold text-foreground">1. Indicateur clé (Quoi mesurer)</p>
                  <div className="flex flex-wrap gap-1.5">
                    {BI_METRICS.map((m) => (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => handleMetricChange(m.id)}
                        className={cn(
                          "rounded-lg border px-2.5 py-1.5 text-xs font-medium transition",
                          metric === m.id
                            ? "border-amber-600 bg-amber-600 text-white shadow-sm"
                            : "border-border bg-background text-foreground hover:border-amber-400",
                        )}
                      >
                        {m.shortLabel}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Col 2 : Dimension (En fonction de quoi / Axe X) */}
                <div className="space-y-1.5 lg:col-span-4">
                  <p className="text-xs font-semibold text-foreground">2. Dimension (En fonction de quoi)</p>
                  <div className="flex flex-wrap gap-1.5">
                    {BI_DIMENSIONS.map((d) => (
                      <button
                        key={d.id}
                        type="button"
                        onClick={() => handleDimensionChange(d.id)}
                        className={cn(
                          "rounded-lg border px-2.5 py-1.5 text-xs font-medium transition",
                          dimension === d.id
                            ? "border-stone-900 bg-stone-900 text-white shadow-sm dark:border-amber-500 dark:bg-amber-500 dark:text-stone-950"
                            : "border-border bg-background text-foreground hover:border-amber-400",
                        )}
                      >
                        {d.shortLabel}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Col 3 : Type de visualisation */}
                <div className="space-y-1.5 lg:col-span-4">
                  <p className="text-xs font-semibold text-foreground">3. Type de visualisation</p>
                  <div className="flex flex-wrap gap-1.5">
                    {BI_CHARTS.map((c) => {
                      const Icon = CHART_ICONS[c.id]
                      const isRec = recommendation.recommended === c.id
                      const isSel = chartType === c.id
                      return (
                        <button
                          key={c.id}
                          type="button"
                          onClick={() => setChartType(c.id)}
                          title={`${c.label} — ${c.description}`}
                          className={cn(
                            "inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition",
                            isSel
                              ? "border-amber-600 bg-amber-600 text-white shadow-sm"
                              : isRec
                                ? "border-amber-400 bg-amber-50 text-amber-900 hover:bg-amber-100 dark:border-amber-600/60 dark:bg-amber-950/40 dark:text-amber-200"
                                : "border-border bg-background text-muted-foreground hover:text-foreground",
                          )}
                        >
                          <Icon className="h-3.5 w-3.5" />
                          {c.label}
                          {isRec && !isSel ? <span className="ml-0.5 text-[10px]">★</span> : null}
                        </button>
                      )
                    })}
                  </div>
                </div>
              </div>

              {/* Bandeau de recommandation intelligente */}
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-amber-200/70 bg-amber-50/70 px-3.5 py-2.5 text-xs text-amber-950 dark:border-amber-900/50 dark:bg-amber-950/30 dark:text-amber-100">
                <div className="flex items-center gap-2">
                  <Sparkles className="h-4 w-4 shrink-0 text-amber-600" />
                  <span>
                    <strong>Recommandation BI :</strong> {recommendation.reason}
                  </span>
                </div>
                {chartType !== recommendation.recommended ? (
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    onClick={() => setChartType(recommendation.recommended)}
                    className="h-7 border-amber-400/60 bg-white/80 text-xs text-amber-900 hover:bg-amber-100 dark:bg-amber-900/40 dark:text-amber-100"
                  >
                    Appliquer : {BI_CHARTS.find((c) => c.id === recommendation.recommended)?.label}
                  </Button>
                ) : (
                  <Badge variant="outline" className="border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300">
                    <CheckCircle2 className="mr-1 h-3 w-3" />
                    Visualisation optimale active
                  </Badge>
                )}
              </div>
            </CardHeader>

            {/* Zone de graphique principal */}
            <CardContent className="p-4 sm:p-6">
              <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
                <div>
                  <h3 className="text-sm font-semibold text-foreground">
                    {activeMetricMeta.label} — <span className="text-amber-700 dark:text-amber-400">{activeDimMeta.label}</span>
                  </h3>
                  <p className="text-xs text-muted-foreground">{activeDimMeta.description}</p>
                </div>
                <Badge variant="secondary" className="text-xs">
                  {chartType === "heatmap"
                    ? `${data.heatmap.length} créneaux Jour × Heure`
                    : `${activeRows.length} segments analysés`}
                </Badge>
              </div>

              {chartType === "heatmap" ? (
                <div className="overflow-x-auto">
                  <div className="min-w-[540px]">
                    <div className="grid grid-cols-7 gap-1.5 text-center text-xs font-medium text-muted-foreground">
                      <div className="text-left">Jour / Créneau</div>
                      {heatmapSlots.map((slot) => (
                        <div key={slot}>{slot}</div>
                      ))}
                    </div>
                    <div className="mt-2 space-y-1.5">
                      {heatmapWeekdays.map((dayLbl, wdIdx) => (
                        <div key={dayLbl} className="grid grid-cols-7 items-center gap-1.5">
                          <div className="text-xs font-semibold text-foreground">{dayLbl}</div>
                          {heatmapSlots.map((slot, slIdx) => {
                            const cell = data.heatmap.find(
                              (c) => c.weekdayIndex === wdIdx && c.slotIndex === slIdx,
                            )
                            const orders = cell?.orders ?? 0
                            const rev = cell?.revenue ?? 0
                            const intensity = orders / heatmapMaxOrders
                            return (
                              <div
                                key={`${wdIdx}-${slIdx}`}
                                title={`${dayLbl} ${slot} : ${orders} cmd · ${rev.toFixed(0)} €`}
                                className="flex flex-col items-center justify-center rounded-lg border border-amber-900/10 py-2.5 text-center transition hover:scale-[1.02]"
                                style={{
                                  backgroundColor: `rgba(180, 83, 9, ${Math.max(0.08, intensity * 0.88)})`,
                                  color: intensity > 0.45 ? "#fffbeb" : undefined,
                                }}
                              >
                                <span className="text-xs font-bold tabular-nums">{orders} cmd</span>
                                <span className="text-[10px] opacity-85 tabular-nums">{Math.round(rev)} €</span>
                              </div>
                            )
                          })}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ) : chartType === "table" ? (
                <div className="overflow-x-auto rounded-xl border border-border">
                  <table className="w-full text-left text-xs sm:text-sm">
                    <thead className="bg-muted/60 text-muted-foreground">
                      <tr>
                        <th className="p-3 font-semibold">{activeDimMeta.shortLabel}</th>
                        <th className="p-3 text-right font-semibold">CA (€)</th>
                        <th className="p-3 text-right font-semibold">Commandes</th>
                        <th className="p-3 text-right font-semibold">Panier moy.</th>
                        <th className="p-3 text-right font-semibold">Unités</th>
                        <th className="p-3 text-right font-semibold">Marge est.</th>
                        <th className="p-3 text-right font-semibold">Part (%)</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border/70">
                      {activeRows.map((row) => (
                        <tr key={row.key} className="hover:bg-muted/30">
                          <td className="p-3 font-medium text-foreground">
                            {row.label}
                            {row.quadrant ? (
                              <span className={cn("ml-2 rounded-full px-2 py-0.5 text-[10px]", QUADRANT_META[row.quadrant].bg)}>
                                {row.quadrant.toUpperCase()}
                              </span>
                            ) : null}
                          </td>
                          <td className="p-3 text-right font-semibold tabular-nums">{row.revenue.toFixed(2)} €</td>
                          <td className="p-3 text-right tabular-nums">{row.orders}</td>
                          <td className="p-3 text-right tabular-nums">{row.avgBasket.toFixed(2)} €</td>
                          <td className="p-3 text-right tabular-nums">{row.quantity}</td>
                          <td className="p-3 text-right tabular-nums text-emerald-700 dark:text-emerald-400">
                            {row.estimatedMargin.toFixed(0)} €
                          </td>
                          <td className="p-3 text-right">
                            <div className="flex items-center justify-end gap-2">
                              <div className="h-1.5 w-16 overflow-hidden rounded-full bg-muted">
                                <div
                                  className="h-full rounded-full bg-amber-600"
                                  style={{ width: `${Math.min(100, row.sharePct)}%` }}
                                />
                              </div>
                              <span className="w-10 text-right tabular-nums">{row.sharePct.toFixed(1)}%</span>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : activeRows.length === 0 ? (
                <div className="flex h-64 flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-border text-center text-sm text-muted-foreground">
                  <Database className="h-7 w-7 opacity-40" />
                  Aucune donnée sur cette combinaison de filtres. Essayez une période plus large (30j / 90j).
                </div>
              ) : (
                <div className="h-[360px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    {chartType === "area" ? (
                      <AreaChart data={activeRows} margin={{ top: 10, right: 16, left: 4, bottom: 8 }}>
                        <defs>
                          <linearGradient id="biAreaFill" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor={activeMetricMeta.color} stopOpacity={0.35} />
                            <stop offset="95%" stopColor={activeMetricMeta.color} stopOpacity={0.02} />
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" opacity={0.25} />
                        <XAxis dataKey="label" tick={{ fontSize: 11 }} />
                        <YAxis tick={{ fontSize: 11 }} tickFormatter={(v) => formatCompactValue(Number(v), metric)} />
                        <Tooltip
                          formatter={(val: unknown) => [formatMetricValue(Number(val) || 0, metric), activeMetricMeta.label]}
                        />
                        <Area
                          type="monotone"
                          dataKey={metric}
                          stroke={activeMetricMeta.color}
                          strokeWidth={2.5}
                          fill="url(#biAreaFill)"
                        />
                      </AreaChart>
                    ) : chartType === "line" ? (
                      <LineChart data={activeRows} margin={{ top: 10, right: 16, left: 4, bottom: 8 }}>
                        <CartesianGrid strokeDasharray="3 3" opacity={0.25} />
                        <XAxis dataKey="label" tick={{ fontSize: 11 }} />
                        <YAxis tick={{ fontSize: 11 }} tickFormatter={(v) => formatCompactValue(Number(v), metric)} />
                        <Tooltip
                          formatter={(val: unknown) => [formatMetricValue(Number(val) || 0, metric), activeMetricMeta.label]}
                        />
                        <Line
                          type="monotone"
                          dataKey={metric}
                          stroke={activeMetricMeta.color}
                          strokeWidth={2.75}
                          dot={{ r: 3.5 }}
                          activeDot={{ r: 6 }}
                        />
                      </LineChart>
                    ) : chartType === "bar" ? (
                      <BarChart data={activeRows.slice(0, 14)} margin={{ top: 10, right: 16, left: 4, bottom: 8 }}>
                        <CartesianGrid strokeDasharray="3 3" opacity={0.25} />
                        <XAxis dataKey="label" tick={{ fontSize: 11 }} />
                        <YAxis tick={{ fontSize: 11 }} tickFormatter={(v) => formatCompactValue(Number(v), metric)} />
                        <Tooltip
                          formatter={(val: unknown) => [formatMetricValue(Number(val) || 0, metric), activeMetricMeta.label]}
                        />
                        <Bar dataKey={metric} radius={[8, 8, 0, 0]}>
                          {activeRows.slice(0, 14).map((entry, idx) => (
                            <Cell key={entry.key} fill={PALETTE[idx % PALETTE.length]} />
                          ))}
                        </Bar>
                      </BarChart>
                    ) : chartType === "horizontalBar" ? (
                      <BarChart
                        data={activeRows.slice(0, 10)}
                        layout="vertical"
                        margin={{ top: 6, right: 24, left: 20, bottom: 6 }}
                      >
                        <CartesianGrid strokeDasharray="3 3" opacity={0.25} horizontal={false} />
                        <XAxis
                          type="number"
                          tick={{ fontSize: 11 }}
                          tickFormatter={(v) => formatCompactValue(Number(v), metric)}
                        />
                        <YAxis
                          type="category"
                          dataKey="label"
                          width={120}
                          tick={{ fontSize: 11 }}
                        />
                        <Tooltip
                          formatter={(val: unknown) => [formatMetricValue(Number(val) || 0, metric), activeMetricMeta.label]}
                        />
                        <Bar dataKey={metric} radius={[0, 8, 8, 0]}>
                          {activeRows.slice(0, 10).map((entry, idx) => (
                            <Cell key={entry.key} fill={PALETTE[idx % PALETTE.length]} />
                          ))}
                        </Bar>
                      </BarChart>
                    ) : chartType === "donut" ? (
                      <PieChart>
                        <Pie
                          data={activeRows.slice(0, 8)}
                          dataKey={metric}
                          nameKey="label"
                          cx="50%"
                          cy="50%"
                          innerRadius={72}
                          outerRadius={128}
                          paddingAngle={3}
                          label={({ name, percent }) => `${name} (${((percent ?? 0) * 100).toFixed(0)}%)`}
                        >
                          {activeRows.slice(0, 8).map((entry, idx) => (
                            <Cell key={entry.key} fill={PALETTE[idx % PALETTE.length]} />
                          ))}
                        </Pie>
                        <Tooltip
                          formatter={(val: unknown) => [formatMetricValue(Number(val) || 0, metric), activeMetricMeta.label]}
                        />
                        <Legend />
                      </PieChart>
                    ) : chartType === "composed" ? (
                      <ComposedChart data={activeRows.slice(0, 16)} margin={{ top: 10, right: 16, left: 4, bottom: 8 }}>
                        <CartesianGrid strokeDasharray="3 3" opacity={0.25} />
                        <XAxis dataKey="label" tick={{ fontSize: 11 }} />
                        <YAxis
                          yAxisId="left"
                          tick={{ fontSize: 11 }}
                          tickFormatter={(v) => `${Math.round(Number(v))}€`}
                        />
                        <YAxis yAxisId="right" orientation="right" tick={{ fontSize: 11 }} />
                        <Tooltip />
                        <Legend />
                        <Bar
                          yAxisId="left"
                          dataKey="revenue"
                          name="CA (€)"
                          fill="#b45309"
                          radius={[6, 6, 0, 0]}
                        />
                        <Line
                          yAxisId="right"
                          type="monotone"
                          dataKey="orders"
                          name="Commandes"
                          stroke="#2563eb"
                          strokeWidth={2.5}
                          dot={{ r: 3 }}
                        />
                      </ComposedChart>
                    ) : chartType === "scatter" ? (
                      <ScatterChart margin={{ top: 16, right: 20, left: 10, bottom: 16 }}>
                        <CartesianGrid strokeDasharray="3 3" opacity={0.25} />
                        <XAxis
                          type="number"
                          dataKey="quantity"
                          name="Quantité"
                          tick={{ fontSize: 11 }}
                          label={{ value: "Quantités vendues", position: "insideBottom", offset: -8, fontSize: 11 }}
                        />
                        <YAxis
                          type="number"
                          dataKey="revenue"
                          name="CA (€)"
                          tick={{ fontSize: 11 }}
                          tickFormatter={(v) => `${Math.round(Number(v))}€`}
                        />
                        <ZAxis type="number" dataKey="estimatedMargin" range={[90, 420]} name="Marge (€)" />
                        <Tooltip
                          cursor={{ strokeDasharray: "3 3" }}
                          content={({ active, payload }) => {
                            if (!active || !payload?.length) return null
                            const p = payload[0]?.payload as BiRow | undefined
                            if (!p) return null
                            return (
                              <div className="rounded-xl border border-border bg-popover p-3 text-xs shadow-lg">
                                <p className="font-semibold text-foreground">{p.label}</p>
                                {p.category ? <p className="text-muted-foreground">{p.category}</p> : null}
                                <p className="mt-1">Quantité : <strong>{p.quantity}</strong></p>
                                <p>Chiffre d&apos;affaires : <strong>{p.revenue.toFixed(2)} €</strong></p>
                                <p>Marge estimée : <strong>{p.estimatedMargin.toFixed(0)} €</strong></p>
                                {p.quadrant ? (
                                  <p className="mt-1 font-medium text-amber-700 dark:text-amber-300">
                                    {QUADRANT_META[p.quadrant].label}
                                  </p>
                                ) : null}
                              </div>
                            )
                          }}
                        />
                        <Scatter name="Produits / Segments" data={activeRows}>
                          {activeRows.map((row, idx) => (
                            <Cell
                              key={row.key}
                              fill={
                                row.quadrant
                                  ? QUADRANT_META[row.quadrant].color
                                  : PALETTE[idx % PALETTE.length]
                              }
                            />
                          ))}
                        </Scatter>
                      </ScatterChart>
                    ) : (
                      <RadarChart cx="50%" cy="50%" outerRadius="74%" data={activeRows.slice(0, 8)}>
                        <PolarGrid opacity={0.35} />
                        <PolarAngleAxis dataKey="label" tick={{ fontSize: 11 }} />
                        <PolarRadiusAxis tick={{ fontSize: 10 }} />
                        <Radar
                          name={activeMetricMeta.label}
                          dataKey={metric}
                          stroke={activeMetricMeta.color}
                          fill={activeMetricMeta.color}
                          fillOpacity={0.35}
                        />
                        <Tooltip
                          formatter={(val: unknown) => [formatMetricValue(Number(val) || 0, metric), activeMetricMeta.label]}
                        />
                      </RadarChart>
                    )}
                  </ResponsiveContainer>
                </div>
              )}

              {/* Légende Menu Engineering si scatter actif */}
              {chartType === "scatter" ? (
                <div className="mt-3 flex flex-wrap gap-2">
                  {(Object.entries(QUADRANT_META) as Array<[keyof typeof QUADRANT_META, (typeof QUADRANT_META)[keyof typeof QUADRANT_META]]>).map(
                    ([k, meta]) => (
                      <span
                        key={k}
                        className={cn("inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-medium", meta.bg)}
                      >
                        <span className="h-2 w-2 rounded-full" style={{ backgroundColor: meta.color }} />
                        {meta.label}
                      </span>
                    ),
                  )}
                </div>
              ) : null}
            </CardContent>
          </Card>

          {/* 4. Prise de Décision Temps Réel + Synthèse NLG */}
          <div className="grid gap-6 lg:grid-cols-12">
            <Card className="border-border/80 lg:col-span-7">
              <CardHeader className="flex flex-row items-center justify-between gap-2 pb-3">
                <div>
                  <CardTitle className="flex items-center gap-2 text-base">
                    <Flame className="h-5 w-5 text-amber-600" />
                    Centre de Prise de Décision en Temps Réel
                  </CardTitle>
                  <CardDescription>
                    Actions priorisées automatiquement à partir des signaux collectés dans l&apos;ERP
                  </CardDescription>
                </div>
                <Badge variant="outline">{data.decisions.length} décisions</Badge>
              </CardHeader>
              <CardContent className="space-y-3">
                {data.decisions.length === 0 ? (
                  <p className="text-sm text-muted-foreground">
                    Aucune alerte critique sur cette période — les indicateurs ERP sont nominaux.
                  </p>
                ) : (
                  data.decisions.map((dec) => (
                    <div
                      key={dec.id}
                      className={cn(
                        "flex flex-col gap-2.5 rounded-xl border p-3.5 sm:flex-row sm:items-center sm:justify-between",
                        dec.priority === "high"
                          ? "border-rose-300/80 bg-rose-50/60 dark:border-rose-900/60 dark:bg-rose-950/20"
                          : dec.priority === "medium"
                            ? "border-amber-300/80 bg-amber-50/50 dark:border-amber-900/50 dark:bg-amber-950/20"
                            : "border-border bg-muted/25",
                      )}
                    >
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <Badge
                            variant={dec.priority === "high" ? "destructive" : "secondary"}
                            className="text-[10px] uppercase"
                          >
                            {dec.priority === "high"
                              ? "Priorité haute"
                              : dec.priority === "medium"
                                ? "À optimiser"
                                : "Opportunité"}
                          </Badge>
                          <span className="text-[11px] font-medium text-amber-800 dark:text-amber-300">
                            {dec.impactLabel}
                          </span>
                        </div>
                        <p className="text-sm font-semibold text-foreground">{dec.title}</p>
                        <p className="text-xs leading-relaxed text-muted-foreground">{dec.rationale}</p>
                      </div>
                      <Button asChild size="sm" variant="outline" className="shrink-0">
                        <Link href={dec.actionHref}>
                          {dec.actionLabel}
                          <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
                        </Link>
                      </Button>
                    </div>
                  ))
                )}
              </CardContent>
            </Card>

            {/* Colonne droite : Brief Exécutif NLG + Top Canaux */}
            <div className="space-y-6 lg:col-span-5">
              <Card className="border-amber-200/70 bg-gradient-to-br from-amber-50/80 to-orange-50/40 dark:border-amber-900/50 dark:from-amber-950/30 dark:to-stone-950/60">
                <CardHeader className="pb-2">
                  <CardTitle className="flex items-center gap-2 text-base">
                    <FileText className="h-4 w-4 text-amber-700 dark:text-amber-400" />
                    Brief Exécutif Automatique (NLG)
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm leading-relaxed text-foreground/90">{data.executiveNarrative}</p>
                </CardContent>
              </Card>

              <Card className="border-border/80">
                <CardHeader className="pb-2">
                  <CardTitle className="text-base">Performance par Canal ERP</CardTitle>
                  <CardDescription>Contribution de chaque point de collecte quotidien</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  {(data.dimensions.channel ?? []).map((ch, idx) => (
                    <div key={ch.key} className="space-y-1">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-semibold text-foreground">{ch.label}</span>
                        <span className="tabular-nums text-muted-foreground">
                          {ch.revenue.toFixed(0)} € · {ch.orders} cmd ({ch.sharePct.toFixed(0)}%)
                        </span>
                      </div>
                      <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
                        <div
                          className="h-full rounded-full transition-all"
                          style={{
                            width: `${Math.min(100, ch.sharePct)}%`,
                            backgroundColor: PALETTE[idx % PALETTE.length],
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>
          </div>

          {/* 5. Collecteurs de Données ERP Opérationnels (Traçabilité Data) */}
          <Card className="border-border/80">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-base">
                <Database className="h-5 w-5 text-amber-600" />
                Sources de Collecte ERP alimentant la BI Temps Réel
              </CardTitle>
              <CardDescription>
                Traçabilité complète des tables métier exploitées quotidiennement pour l&apos;analyse et la décision
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {data.collectionSources.map((src) => (
                  <div
                    key={src.id}
                    className="rounded-xl border border-border/70 bg-muted/20 p-3.5 transition hover:border-amber-400/50"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-foreground">{src.label}</span>
                      <Badge
                        variant="outline"
                        className={cn(
                          "text-[10px]",
                          src.status === "live"
                            ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
                            : src.status === "fallback"
                              ? "border-amber-500/40 bg-amber-500/10 text-amber-700 dark:text-amber-300"
                              : "text-muted-foreground",
                        )}
                      >
                        {src.status === "live" ? "Live" : src.status === "fallback" ? "Démo" : "0 ligne"}
                      </Badge>
                    </div>
                    <p className="mt-1 text-lg font-bold tabular-nums text-foreground">
                      {src.recordsCollected.toLocaleString("fr-FR")}
                    </p>
                    <p className="text-[11px] font-medium text-amber-700 dark:text-amber-400">
                      {src.module} · <code className="text-[10px]">{src.table}</code>
                    </p>
                    <p className="mt-1 text-[11px] text-muted-foreground">{src.purpose}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </>
      ) : null}
    </div>
  )
}

function KpiCard({
  label,
  value,
  delta,
  badge,
  sub,
  tone = "default",
}: {
  label: string
  value: string
  delta?: number
  badge?: string
  sub: string
  tone?: "default" | "ok" | "warn" | "danger"
}) {
  return (
    <Card
      className={cn(
        "border-border/80 transition hover:shadow-md",
        tone === "danger" && "border-rose-300/80 dark:border-rose-900/60",
        tone === "warn" && "border-amber-300/80 dark:border-amber-900/60",
      )}
    >
      <CardContent className="p-4">
        <p className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">{label}</p>
        <div className="mt-1.5 flex items-baseline justify-between gap-2">
          <p className="truncate text-lg font-bold tabular-nums text-foreground sm:text-xl">{value}</p>
          {badge ? (
            <Badge variant="secondary" className="shrink-0 text-[11px]">
              {badge}
            </Badge>
          ) : null}
        </div>
        <div className="mt-1.5 flex items-center gap-1 text-[11px] text-muted-foreground">
          {delta !== undefined ? (
            <>
              {delta >= 0 ? (
                <TrendingUp className="h-3.5 w-3.5 text-emerald-600" />
              ) : (
                <TrendingDown className="h-3.5 w-3.5 text-rose-600" />
              )}
              <span className={cn("font-semibold", delta >= 0 ? "text-emerald-600" : "text-rose-600")}>
                {delta >= 0 ? "+" : ""}
                {delta.toFixed(1)}%
              </span>
              <span className="truncate">{sub}</span>
            </>
          ) : (
            <span className="truncate">{sub}</span>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
