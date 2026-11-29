"use client"

import { useCallback, useEffect, useMemo, useState } from "react"
import Link from "next/link"
import {
  Activity,
  AlertCircle,
  Bot,
  CheckCircle2,
  Clock,
  DollarSign,
  Network,
  Play,
  RefreshCw,
  TrendingUp,
  XCircle,
  Zap,
} from "lucide-react"
import { RequireAuth } from "@/components/auth/RequireAuth"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { cn } from "@/lib/utils"

type AgentStat = {
  name: string
  type: string
  version?: string | null
  executions: number
  avgLatencyMs: number
  totalTokens: number
  totalCost: number
  errors: number
  errorRate: number
  lastRunAt?: string | null
}

type RecentExecution = {
  id: string
  agent_name: string
  status: string
  latency_ms: number | null
  tokens_used: number | null
  cost_usd: number | null
  created_at: string
}

type StatsResponse = {
  agents: AgentStat[]
  recent: RecentExecution[]
  totalExecutions: number
  totalCost: number
  errorsRate: number
  source: string
}

const AGENT_LABELS: Record<string, { label: string; badge: string }> = {
  agent_chatbot: { label: "Chatbot Client", badge: "Client" },
  agent_recommendation: { label: "Recommandation", badge: "Client" },
  agent_stock: { label: "Stock Prédictif", badge: "Ops" },
  agent_pricing: { label: "Pricing Dynamique", badge: "Finance" },
  agent_anomaly: { label: "Anomalies & Audit", badge: "Sécurité" },
  agent_analytics: { label: "Analytics & BI", badge: "Finance" },
  agent_reservation: { label: "Réservation", badge: "Ops" },
  agent_sentiment: { label: "Sentiment", badge: "Client" },
  agent_upsell: { label: "Upsell", badge: "Client" },
  agent_memory: { label: "Mémoire RAG", badge: "RAG" },
  agent_marketing: { label: "Marketing", badge: "Client" },
  agent_coordinator: { label: "Coordinator", badge: "Orchestrateur" },
}

const formatCost = (v: number) => `$${v.toFixed(4)}`
const formatLatency = (ms: number) => (ms < 1000 ? `${Math.round(ms)} ms` : `${(ms / 1000).toFixed(2)} s`)
const formatDate = (iso: string) => {
  const d = new Date(iso)
  const diff = Date.now() - d.getTime()
  if (diff < 60000) return "à l'instant"
  if (diff < 3600000) return `il y a ${Math.floor(diff / 60000)} min`
  if (diff < 86400000) return `il y a ${Math.floor(diff / 3600000)} h`
  return d.toLocaleDateString("fr-FR", { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit" })
}

export default function AgentsDashboardPage() {
  const [stats, setStats] = useState<StatsResponse | null>(null)
  const [loading, setLoading] = useState(true)
  const [days, setDays] = useState(30)
  const [refreshing, setRefreshing] = useState(false)
  const [triggering, setTriggering] = useState(false)

  const load = useCallback(async () => {
    setRefreshing(true)
    try {
      const res = await fetch(`/api/agents/stats?days=${days}`)
      if (res.ok) {
        const data = (await res.json()) as StatsResponse
        setStats(data)
      }
    } finally {
      setLoading(false)
      setRefreshing(false)
    }
  }, [days])

  useEffect(() => {
    void load()
  }, [load])

  const triggerTestCycle = async () => {
    setTriggering(true)
    try {
      await fetch("/api/ai/coordinator", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ agentId: "all" }),
      })
      await load()
    } finally {
      setTriggering(false)
    }
  }

  const maxExecutions = useMemo(
    () => Math.max(1, ...(stats?.agents ?? []).map((a) => a.executions)),
    [stats],
  )

  return (
    <RequireAuth roles={["ADMIN"]}>
      <div className="space-y-6">
        {/* Header Bar */}
        <div className="flex flex-col gap-4 rounded-2xl bg-[linear-gradient(135deg,#1E1612_0%,#3D291D_60%,#744E36_100%)] p-6 text-[#FFF9F0] shadow-[var(--elevation-md)] lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-start gap-3.5">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/10 ring-1 ring-[#D9B76A]/45">
              <Bot className="h-6 w-6 text-[#F8E2B0]" />
            </span>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="font-display text-2xl font-semibold tracking-tight sm:text-3xl">
                  Observability Agents IA
                </h1>
                <Badge variant={stats?.source === "supabase" ? "success" : "warning"}>
                  {stats?.source === "supabase" ? "Live Supabase" : "Mode local"}
                </Badge>
              </div>
              <p className="mt-1 text-sm text-[#E5D6C3]">
                Monitoring des exécutions, latences, tokens consommés, coûts estimés et taux d&apos;erreur.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="flex rounded-full border border-white/15 bg-white/10 p-1">
              {[7, 30, 90].map((d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => setDays(d)}
                  className={cn(
                    "rounded-full px-3 py-1 text-xs font-semibold transition",
                    days === d ? "bg-[#D9B76A] text-[#1E1612]" : "text-[#FFF9F0]/80 hover:text-white",
                  )}
                >
                  {d}j
                </button>
              ))}
            </div>
            <Button
              size="sm"
              variant="gold"
              loading={triggering}
              onClick={() => void triggerTestCycle()}
            >
              <Play className="h-4 w-4" />
              Lancer un cycle
            </Button>
            <Button
              size="icon-sm"
              variant="outline"
              onClick={() => void load()}
              disabled={refreshing}
              aria-label="Actualiser"
              className="border-white/20 bg-white/10 text-[#FFF9F0] hover:bg-white/20"
            >
              <RefreshCw className={cn("h-4 w-4", refreshing && "animate-spin")} />
            </Button>
          </div>
        </div>

        {/* KPIs */}
        {loading ? (
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="skeleton-warm h-28 rounded-2xl" />
            ))}
          </div>
        ) : (
          <>
            <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
              <Card className="p-5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-muted-foreground">Exécutions totales</span>
                  <Zap className="h-4 w-4 text-[color:var(--lux-gold-deep)] dark:text-[color:var(--lux-gold-bright)]" />
                </div>
                <p className="mt-2 font-display text-3xl font-bold text-amber-950 dark:text-amber-50">
                  {stats?.totalExecutions ?? 0}
                </p>
                <p className="mt-1 text-xs text-muted-foreground">Fenêtre {days} jours</p>
              </Card>

              <Card className="p-5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-muted-foreground">Coût estimé LLM</span>
                  <DollarSign className="h-4 w-4 text-emerald-700 dark:text-emerald-400" />
                </div>
                <p className="mt-2 font-display text-3xl font-bold text-amber-950 dark:text-amber-50">
                  {formatCost(stats?.totalCost ?? 0)}
                </p>
                <p className="mt-1 text-xs text-muted-foreground">Tokens API cumulés</p>
              </Card>

              <Card className="p-5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-muted-foreground">Taux d&apos;erreur</span>
                  <AlertCircle
                    className={cn(
                      "h-4 w-4",
                      (stats?.errorsRate ?? 0) > 0.05
                        ? "text-red-600 dark:text-red-400"
                        : "text-emerald-600 dark:text-emerald-400",
                    )}
                  />
                </div>
                <p
                  className={cn(
                    "mt-2 font-display text-3xl font-bold",
                    (stats?.errorsRate ?? 0) > 0.05
                      ? "text-red-600 dark:text-red-400"
                      : "text-emerald-700 dark:text-emerald-400",
                  )}
                >
                  {((stats?.errorsRate ?? 0) * 100).toFixed(1)}%
                </p>
                <p className="mt-1 text-xs text-muted-foreground">Seuil cible &lt; 5 %</p>
              </Card>

              <Card className="p-5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-muted-foreground">Agents tracés</span>
                  <Activity className="h-4 w-4 text-[color:var(--lux-bordeaux)] dark:text-[color:var(--lux-gold-bright)]" />
                </div>
                <p className="mt-2 font-display text-3xl font-bold text-amber-950 dark:text-amber-50">
                  {stats?.agents.length ?? 0}
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  <Link href="/admin/ai/coordinator" className="underline hover:text-foreground">
                    Voir le coordinateur
                  </Link>
                </p>
              </Card>
            </div>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
              {/* Agents ranking */}
              <Card className="lg:col-span-2">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-base">
                    <TrendingUp className="h-4 w-4 text-[color:var(--lux-gold-deep)] dark:text-[color:var(--lux-gold-bright)]" />
                    Activité par agent
                  </CardTitle>
                  <CardDescription>Volume d&apos;exécutions, latence moyenne et coût sur {days} jours</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {(stats?.agents ?? []).length === 0 ? (
                    <div className="rounded-xl border border-dashed border-amber-900/15 bg-[#FAF6F0]/70 p-8 text-center dark:border-amber-200/15 dark:bg-white/[0.03]">
                      <Network className="mx-auto mb-3 h-8 w-8 text-muted-foreground" />
                      <p className="font-semibold text-amber-950 dark:text-amber-50">
                        Aucune exécution enregistrée sur cette période
                      </p>
                      <p className="mt-1 text-xs text-muted-foreground">
                        Cliquez sur « Lancer un cycle » ci-dessus ou testez le Copilot ERP pour générer des traces live.
                      </p>
                    </div>
                  ) : (
                    stats!.agents.map((a) => {
                      const meta = AGENT_LABELS[a.name] ?? { label: a.name, badge: a.type }
                      const pct = Math.max(4, Math.round((a.executions / maxExecutions) * 100))
                      return (
                        <div key={a.name} className="space-y-1.5">
                          <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
                            <div className="flex items-center gap-2">
                              <span className="font-semibold text-amber-950 dark:text-amber-50">
                                {meta.label}
                              </span>
                              <Badge variant="gold">{meta.badge}</Badge>
                            </div>
                            <div className="flex items-center gap-3 text-xs text-muted-foreground">
                              <span>{a.executions} runs</span>
                              <span>{formatLatency(a.avgLatencyMs)}</span>
                              <span>{formatCost(a.totalCost)}</span>
                            </div>
                          </div>
                          <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#EFE7DB] dark:bg-white/10">
                            <div
                              className="h-full rounded-full bg-gradient-to-r from-[#744E36] via-[#A97848] to-[#D9B76A]"
                              style={{ width: `${pct}%` }}
                            />
                          </div>
                        </div>
                      )
                    })
                  )}
                </CardContent>
              </Card>

              {/* Recent traces */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-base">
                    <Clock className="h-4 w-4 text-[color:var(--lux-gold-deep)] dark:text-[color:var(--lux-gold-bright)]" />
                    Dernières traces
                  </CardTitle>
                  <CardDescription>30 exécutions les plus récentes</CardDescription>
                </CardHeader>
                <CardContent className="space-y-2.5">
                  {(stats?.recent ?? []).length === 0 ? (
                    <p className="py-6 text-center text-xs text-muted-foreground">
                      En attente d&apos;exécutions…
                    </p>
                  ) : (
                    stats!.recent.slice(0, 12).map((r) => {
                      const ok = r.status === "success"
                      const meta = AGENT_LABELS[r.agent_name] ?? { label: r.agent_name, badge: "" }
                      return (
                        <div
                          key={r.id}
                          className="flex items-center justify-between gap-2 rounded-xl border border-amber-900/8 bg-[#FAF6F0]/75 px-3 py-2.5 text-xs dark:border-amber-200/8 dark:bg-white/[0.03]"
                        >
                          <div className="flex min-w-0 items-center gap-2">
                            {ok ? (
                              <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                            ) : (
                              <XCircle className="h-4 w-4 shrink-0 text-red-600 dark:text-red-400" />
                            )}
                            <div className="min-w-0">
                              <p className="truncate font-semibold text-amber-950 dark:text-amber-50">
                                {meta.label}
                              </p>
                              <p className="text-[11px] text-muted-foreground">{formatDate(r.created_at)}</p>
                            </div>
                          </div>
                          <span className="shrink-0 font-mono text-[11px] text-muted-foreground">
                            {r.latency_ms != null ? formatLatency(r.latency_ms) : "—"}
                          </span>
                        </div>
                      )
                    })
                  )}
                </CardContent>
              </Card>
            </div>
          </>
        )}
      </div>
    </RequireAuth>
  )
}
