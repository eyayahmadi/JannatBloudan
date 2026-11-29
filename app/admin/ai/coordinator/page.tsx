"use client"

import { useCallback, useEffect, useMemo, useState } from "react"
import Link from "next/link"
import {
  Activity,
  AlertTriangle,
  ArrowRight,
  BarChart3,
  Bot,
  Brain,
  CheckCircle2,
  Clock,
  MessageCircle,
  Network,
  Package,
  Play,
  RefreshCw,
  Shield,
  Sparkles,
  Zap,
  type LucideIcon,
} from "lucide-react"
import { RequireAuth } from "@/components/auth/RequireAuth"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { cn } from "@/lib/utils"

type AgentDomain = "client" | "operations" | "finance" | "orchestration"

type CoordinatedAgent = {
  id: string
  name: string
  shortName: string
  domain: AgentDomain
  maturity: "live" | "poc"
  status: "active" | "idle" | "warning"
  lastRun: string
  metric: string
  health: number
  endpoint: string
  page: string | null
  executions: number
  avgLatencyMs: number | null
}

type CoordinatorEvent = {
  id: string
  timestamp: string
  from: string
  to: string
  type: "alert" | "sync" | "trigger" | "query" | "prediction"
  message: string
  live: boolean
}

type Finding = {
  severity: "info" | "warning" | "success"
  agent: string
  summary: string
  href: string
}

type CoordinatorPayload = {
  agents: CoordinatedAgent[]
  recentEvents: CoordinatorEvent[]
  systemHealth: {
    overall: number
    activeAgents: number
    liveAgents: number
    totalAgents: number
    eventsLast24h: number
    alertsPending: number
    ordersToday: number
    revenueToday: number
    lowStockCount: number
    upcomingReservations: number
    llmConfigured: boolean
    rushLevel: string
    loadIndex: number
    source: string
  }
  generatedAt: string
  latencyMs?: number
  findings?: Finding[]
}

const DOMAIN_FILTERS: Array<{ id: "all" | AgentDomain; label: string }> = [
  { id: "all", label: "Tous les domaines" },
  { id: "orchestration", label: "Orchestration & Audit" },
  { id: "client", label: "Relation Client" },
  { id: "operations", label: "Opérations & Stock" },
  { id: "finance", label: "Finance & BI" },
]

const DEPENDENCY_LINKS = [
  { from: "Stock", to: "Achats & Pricing", label: "Alertes seuil → réapprovisionnement" },
  { from: "Chatbot", to: "Recommandation & RAG", label: "Intentions client → plats live" },
  { from: "Analytics", to: "Copilot & Coordinator", label: "Agrégats CA & commandes 7j" },
  { from: "Réservation", to: "Cuisine", label: "Charge couverts & événements" },
  { from: "Anomalies", to: "Audit Logs", label: "Contrôle opérations financières" },
  { from: "Forecast", to: "Stock", label: "Projection demande 30 jours" },
]

const AGENT_ICONS: Record<string, LucideIcon> = {
  coordinator: Network,
  chatbot: MessageCircle,
  stock: Package,
  analytics: BarChart3,
  anomaly: Shield,
  reservation: Clock,
  recommendation: Brain,
  memory: Sparkles,
  kitchen: Activity,
  pricing: Zap,
}

const EVENT_BADGE: Record<CoordinatorEvent["type"], { label: string; variant: "destructive" | "info" | "gold" | "secondary" | "success" }> = {
  alert: { label: "Alerte", variant: "destructive" },
  sync: { label: "Sync", variant: "info" },
  trigger: { label: "Trigger", variant: "gold" },
  query: { label: "Contrôle", variant: "secondary" },
  prediction: { label: "Prévision", variant: "success" },
}

function formatClock(iso: string): string {
  try {
    return new Date(iso).toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit", second: "2-digit" })
  } catch {
    return ""
  }
}

export default function CoordinatorPage() {
  const [data, setData] = useState<CoordinatorPayload | null>(null)
  const [loading, setLoading] = useState(true)
  const [runningAgent, setRunningAgent] = useState<string | null>(null)
  const [lastRunLatency, setLastRunLatency] = useState<number | null>(null)
  const [findings, setFindings] = useState<Finding[]>([])
  const [domainFilter, setDomainFilter] = useState<"all" | AgentDomain>("all")

  const loadCoordinator = useCallback(async () => {
    try {
      const res = await fetch("/api/ai/coordinator")
      if (res.ok) {
        const json = (await res.json()) as CoordinatorPayload
        setData(json)
      }
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    void loadCoordinator()
  }, [loadCoordinator])

  const runOrchestration = async (agentId?: string) => {
    const key = agentId ?? "all"
    setRunningAgent(key)
    try {
      const res = await fetch("/api/ai/coordinator", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ agentId: key }),
      })
      if (res.ok) {
        const json = (await res.json()) as CoordinatorPayload
        setData(json)
        setLastRunLatency(json.latencyMs ?? null)
        setFindings(json.findings ?? [])
      }
    } finally {
      setRunningAgent(null)
    }
  }

  const filteredAgents = useMemo(() => {
    const list = data?.agents ?? []
    if (domainFilter === "all") return list
    return list.filter((a) => a.domain === domainFilter)
  }, [data, domainFilter])

  const health = data?.systemHealth

  return (
    <RequireAuth roles={["ADMIN"]}>
      <div className="space-y-6">
        {/* Executive Command Header */}
        <Card className="overflow-hidden border-0 bg-[linear-gradient(135deg,#1E1612_0%,#3B281C_55%,#744E36_100%)] text-[#FFF9F0] shadow-[var(--elevation-md)]">
          <CardContent className="p-6 sm:p-8">
            <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/10 ring-1 ring-[#D9B76A]/45">
                  <Network className="h-6 w-6 text-[#F8E2B0]" />
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h1 className="font-display text-2xl font-semibold tracking-tight sm:text-3xl">
                      Orchestrateur Multi-Agents IA
                    </h1>
                    <Badge variant="gold" className="border-[#D9B76A]/45 bg-[#D9B76A]/20 text-[#F8E2B0]">
                      {health?.source === "supabase" ? "Connecté Live" : "Mode local"}
                    </Badge>
                  </div>
                  <p className="mt-1 text-sm text-[#E5D6C3]">
                    Supervision temps réel de la flotte d&apos;agents spécialistes, diagnostics croisés et traçabilité d&apos;exécution.
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <Button
                  variant="outline"
                  size="sm"
                  asChild
                  className="border-white/20 bg-white/10 text-[#FFF9F0] hover:bg-white/20"
                >
                  <Link href="/admin/copilot">
                    <Bot className="h-4 w-4" />
                    Ouvrir Copilot
                  </Link>
                </Button>
                <Button
                  size="sm"
                  variant="gold"
                  loading={runningAgent === "all"}
                  onClick={() => void runOrchestration()}
                >
                  <Play className="h-4 w-4" />
                  Exécuter cycle multi-agents
                </Button>
              </div>
            </div>

            {/* Live Health Telemetry Row */}
            <div className="mt-6 grid grid-cols-2 gap-4 border-t border-white/12 pt-6 sm:grid-cols-3 lg:grid-cols-5">
              <div>
                <p className="text-xs font-medium text-[#D6C3AE]">Santé globale</p>
                <p className="mt-1 font-display text-3xl font-bold">
                  {health ? health.overall : "—"}
                  <span className="text-base font-normal text-[#D6C3AE]">/100</span>
                </p>
              </div>
              <div>
                <p className="text-xs font-medium text-[#D6C3AE]">Agents Live / Total</p>
                <p className="mt-1 font-display text-3xl font-bold">
                  {health ? health.liveAgents : "—"}
                  <span className="text-base font-normal text-[#D6C3AE]">/{health ? health.totalAgents : "—"}</span>
                </p>
              </div>
              <div>
                <p className="text-xs font-medium text-[#D6C3AE]">Commandes aujourd&apos;hui</p>
                <p className="mt-1 font-display text-3xl font-bold">
                  {health ? health.ordersToday : "—"}
                </p>
              </div>
              <div>
                <p className="text-xs font-medium text-[#D6C3AE]">CA du jour</p>
                <p className="mt-1 font-display text-3xl font-bold text-[#F8E2B0]">
                  {health ? `${health.revenueToday.toFixed(0)} €` : "—"}
                </p>
              </div>
              <div>
                <p className="text-xs font-medium text-[#D6C3AE]">Alertes en attente</p>
                <p className="mt-1 font-display text-3xl font-bold text-amber-300">
                  {health ? health.alertsPending : "—"}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Live Cycle Findings (shown after real POST orchestration run) */}
        {findings.length > 0 ? (
          <Card className="border-[color:var(--lux-gold)]/40 bg-[#FAF6F0]/80 dark:bg-card">
            <CardHeader className="pb-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <CardTitle className="flex items-center gap-2 text-base">
                  <CheckCircle2 className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
                  Résultat du cycle d&apos;orchestration
                </CardTitle>
                {lastRunLatency !== null ? (
                  <Badge variant="success">Exécuté en {lastRunLatency} ms · journalisé</Badge>
                ) : null}
              </div>
            </CardHeader>
            <CardContent className="grid grid-cols-1 gap-3 md:grid-cols-2">
              {findings.map((f, idx) => (
                <Link
                  key={idx}
                  href={f.href}
                  className="group flex items-start justify-between gap-3 rounded-xl border border-amber-900/10 bg-white p-3.5 transition hover:border-[color:var(--lux-gold)]/55 dark:border-amber-200/10 dark:bg-white/[0.03]"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <Badge
                        variant={
                          f.severity === "warning"
                            ? "warning"
                            : f.severity === "success"
                              ? "success"
                              : "info"
                        }
                      >
                        {f.agent}
                      </Badge>
                    </div>
                    <p className="mt-1.5 text-sm text-amber-950 dark:text-amber-50">{f.summary}</p>
                  </div>
                  <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5" />
                </Link>
              ))}
            </CardContent>
          </Card>
        ) : null}

        {/* Domain Filter Pills */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-1.5">
            {DOMAIN_FILTERS.map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setDomainFilter(f.id)}
                className={cn(
                  "rounded-full px-3.5 py-1.5 text-xs font-semibold transition",
                  domainFilter === f.id
                    ? "bg-[color:var(--suite-sidebar-active)] text-[#FFF9F0] shadow-xs"
                    : "border border-amber-900/12 bg-white text-amber-950/75 hover:border-[color:var(--lux-gold)]/50 dark:border-amber-200/12 dark:bg-card dark:text-amber-100/80",
                )}
              >
                {f.label}
              </button>
            ))}
          </div>
          <Button variant="outline" size="sm" onClick={() => void loadCoordinator()} disabled={loading}>
            <RefreshCw className={cn("h-4 w-4", loading && "animate-spin")} />
            Actualiser
          </Button>
        </div>

        {/* Agent Fleet Grid */}
        {loading ? (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="skeleton-warm h-44 rounded-2xl" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filteredAgents.map((agent) => {
              const Icon = AGENT_ICONS[agent.id] ?? Sparkles
              return (
                <Card key={agent.id} className="flex flex-col justify-between p-5">
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-3">
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[color:var(--lux-gold)]/15 text-[color:var(--lux-gold-deep)] dark:text-[color:var(--lux-gold-bright)]">
                          <Icon className="h-5 w-5" />
                        </span>
                        <div className="min-w-0">
                          <p className="truncate font-semibold text-amber-950 dark:text-amber-50">
                            {agent.name}
                          </p>
                          <p className="text-xs text-muted-foreground">{agent.lastRun}</p>
                        </div>
                      </div>
                      <Badge variant={agent.maturity === "live" ? "success" : "secondary"}>
                        {agent.maturity === "live" ? "Live" : "POC"}
                      </Badge>
                    </div>

                    <div className="mt-4 flex items-center justify-between text-xs">
                      <span className="font-medium text-amber-950/85 dark:text-amber-100/85">
                        {agent.metric}
                      </span>
                      <span className="font-semibold text-muted-foreground">{agent.health}%</span>
                    </div>
                    <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-[#EFE7DB] dark:bg-white/10">
                      <div
                        className={cn(
                          "h-full rounded-full transition-all duration-300",
                          agent.status === "warning"
                            ? "bg-amber-500"
                            : "bg-gradient-to-r from-[#744E36] to-[#D9B76A]",
                        )}
                        style={{ width: `${agent.health}%` }}
                      />
                    </div>
                  </div>

                  <div className="mt-4 flex items-center justify-between gap-2 border-t border-amber-900/8 pt-3 dark:border-amber-200/8">
                    <button
                      type="button"
                      disabled={runningAgent !== null}
                      onClick={() => void runOrchestration(agent.id)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[color:var(--lux-bordeaux)] transition hover:underline disabled:opacity-50 dark:text-[color:var(--lux-gold-bright)]"
                    >
                      <Play className="h-3.5 w-3.5" />
                      {runningAgent === agent.id ? "Exécution…" : "Lancer diagnostic"}
                    </button>
                    {agent.page ? (
                      <Link
                        href={agent.page}
                        className="inline-flex items-center gap-1 text-xs font-medium text-muted-foreground transition hover:text-foreground"
                      >
                        Ouvrir
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    ) : null}
                  </div>
                </Card>
              )
            })}
          </div>
        )}

        {/* Bottom 2-Column: Inter-Agent Bus + Dependency Map */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <Activity className="h-4 w-4 text-[color:var(--lux-gold-deep)] dark:text-[color:var(--lux-gold-bright)]" />
                Flux inter-agents en direct
              </CardTitle>
              <CardDescription>
                Événements générés dynamiquement depuis l&apos;état opérationnel réel du restaurant.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-2.5">
              {(data?.recentEvents ?? []).map((ev) => {
                const badge = EVENT_BADGE[ev.type]
                return (
                  <div
                    key={ev.id}
                    className="flex flex-col gap-2 rounded-xl border border-amber-900/8 bg-[#FAF6F0]/75 p-3.5 dark:border-amber-200/8 dark:bg-white/[0.03] sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div className="min-w-0 space-y-1">
                      <div className="flex flex-wrap items-center gap-2 text-xs">
                        <Badge variant={badge.variant}>{badge.label}</Badge>
                        <span className="font-semibold text-amber-950 dark:text-amber-50">
                          {ev.from} → {ev.to}
                        </span>
                      </div>
                      <p className="text-sm text-amber-950/85 dark:text-amber-100/85">{ev.message}</p>
                    </div>
                    <span className="shrink-0 font-mono text-[11px] text-muted-foreground">
                      {formatClock(ev.timestamp)}
                    </span>
                  </div>
                )
              })}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Chaînes de collaboration</CardTitle>
              <CardDescription>Interactions principales entre agents spécialistes</CardDescription>
            </CardHeader>
            <CardContent className="space-y-2.5">
              {DEPENDENCY_LINKS.map((link) => (
                <div
                  key={`${link.from}-${link.to}`}
                  className="rounded-xl border border-amber-900/10 bg-[#FAF6F0]/70 p-3 dark:border-amber-200/10 dark:bg-white/[0.03]"
                >
                  <p className="text-xs font-semibold text-amber-950 dark:text-amber-50">
                    {link.from} <span className="text-[color:var(--lux-gold-deep)] dark:text-[color:var(--lux-gold-bright)]">→</span> {link.to}
                  </p>
                  <p className="mt-0.5 text-xs text-muted-foreground">{link.label}</p>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </RequireAuth>
  )
}
