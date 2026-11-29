"use client"

import { useEffect, useMemo, useState } from "react"
import Link from "next/link"
import {
  Activity,
  AlertTriangle,
  ArrowRight,
  BarChart3,
  Bell,
  Bot,
  Brain,
  ChefHat,
  Database,
  DollarSign,
  Gavel,
  Gift,
  GraduationCap,
  Heart,
  Megaphone,
  MessageCircle,
  Network,
  Package,
  PartyPopper,
  PieChart,
  Rocket,
  Route,
  Search,
  ShoppingBag,
  Sparkles,
  TrendingUp,
  Zap,
  type LucideIcon,
} from "lucide-react"
import { RequireAuth } from "@/components/auth/RequireAuth"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"

type AgentDomain = "client" | "operations" | "finance" | "orchestration"

type HubAgent = {
  id: string
  name: string
  href: string
  icon: LucideIcon
  domain: AgentDomain
  maturity: "live" | "poc"
  defaultMetric: string
  description: string
}

const HUB_AGENTS: HubAgent[] = [
  {
    id: "coordinator",
    name: "Agent Coordinator",
    href: "/admin/ai/coordinator",
    icon: Network,
    domain: "orchestration",
    maturity: "live",
    defaultMetric: "Orchestrateur central",
    description: "Supervise la flotte multi-agents, lance les diagnostics live et trace les flux inter-agents.",
  },
  {
    id: "chatbot",
    name: "Chatbot Client & Copilot ERP",
    href: "/admin/copilot",
    icon: MessageCircle,
    domain: "client",
    maturity: "live",
    defaultMetric: "Multilingue FR/EN/DE/AR",
    description: "Assistant client connecté au catalogue live + Copilote direction connecté aux KPIs Supabase.",
  },
  {
    id: "stock",
    name: "Agent Stock Prédictif",
    href: "/admin/ai/stock",
    icon: Package,
    domain: "operations",
    maturity: "live",
    defaultMetric: "Surveillance seuils",
    description: "Détection en temps réel des ingrédients sous seuil et suggestions de réapprovisionnement.",
  },
  {
    id: "analytics",
    name: "Agent Analytics & BI",
    href: "/admin/ai/analytics",
    icon: BarChart3,
    domain: "finance",
    maturity: "live",
    defaultMetric: "Agrégats temps réel",
    description: "KPIs financiers, évolution des ventes et synthèses actionnables pour la direction.",
  },
  {
    id: "anomaly",
    name: "Agent Détection Anomalies",
    href: "/admin/ai/anomalies",
    icon: AlertTriangle,
    domain: "orchestration",
    maturity: "live",
    defaultMetric: "Audit & surveillance",
    description: "Détection d'écarts de caisse, commandes en retard et traçabilité audit_logs.",
  },
  {
    id: "reservation",
    name: "Agent Réservations",
    href: "/admin/ai/reservation",
    icon: Bell,
    domain: "operations",
    maturity: "live",
    defaultMetric: "Occupation tables",
    description: "Suivi des réservations à venir, capacité salle/terrasse et anticipation cuisine.",
  },
  {
    id: "recommendation",
    name: "Agent Recommandation",
    href: "/admin/ai/recommendations",
    icon: Brain,
    domain: "client",
    maturity: "live",
    defaultMetric: "Catalogue personnalisé",
    description: "Suggestions personnalisées selon les préférences client et le contexte de charge.",
  },
  {
    id: "memory",
    name: "Agent Mémoire & RAG",
    href: "/admin/ai/memory",
    icon: Database,
    domain: "client",
    maturity: "live",
    defaultMetric: "Mémoire conversationnelle",
    description: "Enrichissement du contexte client et mémorisation des préférences alimentaires.",
  },
  {
    id: "kitchen",
    name: "Agent Optimisation Cuisine",
    href: "/admin/ai/kitchen",
    icon: ChefHat,
    domain: "operations",
    maturity: "poc",
    defaultMetric: "Flux KDS",
    description: "Priorisation des tickets stations cuisine/bar/chicha et estimation des temps de préparation.",
  },
  {
    id: "pricing",
    name: "Agent Pricing Dynamique",
    href: "/admin/ai/pricing",
    icon: DollarSign,
    domain: "finance",
    maturity: "poc",
    defaultMetric: "Simulation marges",
    description: "Simulation d'ajustements tarifaires selon la demande et les coûts matières.",
  },
  {
    id: "forecast",
    name: "Agent Prévision Business",
    href: "/admin/ai/forecast",
    icon: TrendingUp,
    domain: "finance",
    maturity: "poc",
    defaultMetric: "Projection 30j",
    description: "Modélisation de l'affluence et des revenus attendus selon les tendances saisonnières.",
  },
  {
    id: "menuEng",
    name: "Agent Menu Engineering",
    href: "/admin/ai/menu-engineering",
    icon: PieChart,
    domain: "finance",
    maturity: "poc",
    defaultMetric: "Matrice BCG",
    description: "Classification des plats (Stars, Plowhorses, Puzzles, Dogs) par popularité et marge.",
  },
  {
    id: "upsell",
    name: "Agent Upselling",
    href: "/admin/ai/upsell",
    icon: ShoppingBag,
    domain: "client",
    maturity: "poc",
    defaultMetric: "Panier moyen",
    description: "Suggestions d'accompagnements, boissons et desserts au moment de la commande.",
  },
  {
    id: "sentiment",
    name: "Agent Analyse Sentiment",
    href: "/admin/ai/sentiment",
    icon: Heart,
    domain: "client",
    maturity: "poc",
    defaultMetric: "NLP avis clients",
    description: "Analyse de tonalité des retours clients et détection rapide d'insatisfactions.",
  },
  {
    id: "marketing",
    name: "Agent Marketing",
    href: "/admin/ai/marketing",
    icon: Megaphone,
    domain: "client",
    maturity: "poc",
    defaultMetric: "Campagnes ciblées",
    description: "Segmentation clientèle et propositions de campagnes promotionnelles.",
  },
  {
    id: "loyalty",
    name: "Agent Fidélité",
    href: "/admin/ai/loyalty",
    icon: Gift,
    domain: "client",
    maturity: "poc",
    defaultMetric: "Paliers & points",
    description: "Optimisation des paliers fidélité et récompenses de rétention.",
  },
  {
    id: "journey",
    name: "Customer Journey",
    href: "/admin/ai/customer-journey",
    icon: Route,
    domain: "client",
    maturity: "poc",
    defaultMetric: "Funnel multi-étapes",
    description: "Suivi du parcours client de la découverte du menu jusqu'au paiement.",
  },
  {
    id: "vision",
    name: "Agent Vision Culinaire",
    href: "/admin/ai/vision",
    icon: Sparkles,
    domain: "operations",
    maturity: "poc",
    defaultMetric: "Contrôle visuel",
    description: "Module exploratoire de contrôle qualité visuel des assiettes.",
  },
  {
    id: "quality",
    name: "Agent Qualité",
    href: "/admin/ai/quality",
    icon: Activity,
    domain: "operations",
    maturity: "poc",
    defaultMetric: "Conformité HACCP",
    description: "Suivi des points de contrôle qualité et hygiène en salle et cuisine.",
  },
  {
    id: "realtime",
    name: "Ops Temps Réel",
    href: "/admin/ai/realtime-ops",
    icon: Zap,
    domain: "operations",
    maturity: "poc",
    defaultMetric: "Charge instantanée",
    description: "Monitoring opérationnel des pics d'activité par station.",
  },
  {
    id: "eventPlanner",
    name: "Agent Event Planner",
    href: "/admin/ai/event-planner",
    icon: PartyPopper,
    domain: "operations",
    maturity: "poc",
    defaultMetric: "Soirées & privatisations",
    description: "Assistance à la planification de menus, budgets et plannings d'événements privés.",
  },
  {
    id: "autoDecision",
    name: "Décisions Automatiques",
    href: "/admin/ai/auto-decisions",
    icon: Gavel,
    domain: "orchestration",
    maturity: "poc",
    defaultMetric: "Règles supervisées",
    description: "Moteur d'actions assistées soumises à validation administrateur.",
  },
  {
    id: "learning",
    name: "Auto-Learning Registry",
    href: "/admin/ai/learning",
    icon: GraduationCap,
    domain: "orchestration",
    maturity: "poc",
    defaultMetric: "Suivi modèles",
    description: "Registre des versions de modèles et signaux de feedback.",
  },
  {
    id: "nextgen",
    name: "Innovations Next-Gen",
    href: "/admin/ai/next-gen",
    icon: Rocket,
    domain: "orchestration",
    maturity: "poc",
    defaultMetric: "Roadmap R&D",
    description: "Prototypes et pistes d'évolution futures de la plateforme.",
  },
]

const DOMAINS: Array<{ id: "all" | AgentDomain; label: string }> = [
  { id: "all", label: "Tous" },
  { id: "orchestration", label: "Orchestration" },
  { id: "client", label: "Relation Client" },
  { id: "operations", label: "Opérations & Stock" },
  { id: "finance", label: "Finance & BI" },
]

export default function AIHubPage() {
  const [domain, setDomain] = useState<"all" | AgentDomain>("all")
  const [maturity, setMaturity] = useState<"all" | "live" | "poc">("all")
  const [search, setSearch] = useState("")
  const [liveMetrics, setLiveMetrics] = useState<Record<string, string>>({})
  const [summary, setSummary] = useState<{ overall: number; liveAgents: number; totalAgents: number; llmConfigured: boolean } | null>(null)

  useEffect(() => {
    fetch("/api/ai/coordinator")
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (!d) return
        const map: Record<string, string> = {}
        for (const a of d.agents ?? []) {
          map[a.id] = a.metric
        }
        setLiveMetrics(map)
        if (d.systemHealth) {
          setSummary({
            overall: d.systemHealth.overall,
            liveAgents: d.systemHealth.liveAgents,
            totalAgents: d.systemHealth.totalAgents,
            llmConfigured: d.systemHealth.llmConfigured,
          })
        }
      })
      .catch(() => null)
  }, [])

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase()
    return HUB_AGENTS.filter((a) => {
      if (domain !== "all" && a.domain !== domain) return false
      if (maturity !== "all" && a.maturity !== maturity) return false
      if (q && !a.name.toLowerCase().includes(q) && !a.description.toLowerCase().includes(q)) return false
      return true
    })
  }, [domain, maturity, search])

  const liveCount = HUB_AGENTS.filter((a) => a.maturity === "live").length

  return (
    <RequireAuth roles={["ADMIN"]}>
      <div className="space-y-6">
        {/* Warm Espresso AI Hub Hero */}
        <div className="rounded-2xl bg-[linear-gradient(135deg,#1E1612_0%,#3D291D_55%,#744E36_100%)] p-6 text-[#FFF9F0] shadow-[var(--elevation-md)] sm:p-8">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="gold" className="border-[#D9B76A]/45 bg-[#D9B76A]/20 text-[#F8E2B0]">
                  Centre IA Jannat Bloudan
                </Badge>
                <Badge variant="success" className="bg-emerald-500/20 text-emerald-200">
                  {liveCount} agents connectés Live
                </Badge>
              </div>
              <h1 className="mt-3 font-display text-2xl font-semibold tracking-tight sm:text-3xl">
                Écosystème Multi-Agents & Copilote ERP
              </h1>
              <p className="mt-1.5 text-sm text-[#E5D6C3]">
                Pilotage unifié des agents connectés aux données réelles (Live) et des modules analytiques avancés (POC), avec traçabilité et observabilité centralisées.
              </p>
            </div>
            <div className="flex flex-wrap gap-2.5">
              <Button variant="gold" size="sm" asChild>
                <Link href="/admin/copilot">
                  <Bot className="h-4 w-4" />
                  Copilot ERP
                </Link>
              </Button>
              <Button variant="outline" size="sm" asChild className="border-white/20 bg-white/10 text-[#FFF9F0] hover:bg-white/20">
                <Link href="/admin/ai/coordinator">
                  <Network className="h-4 w-4" />
                  Coordinateur
                </Link>
              </Button>
              <Button variant="outline" size="sm" asChild className="border-white/20 bg-white/10 text-[#FFF9F0] hover:bg-white/20">
                <Link href="/admin/agents">
                  <Activity className="h-4 w-4" />
                  Observability
                </Link>
              </Button>
            </div>
          </div>

          {summary ? (
            <div className="mt-6 flex flex-wrap items-center gap-6 border-t border-white/12 pt-4 text-xs text-[#E5D6C3]">
              <span>
                Santé flotte : <strong className="text-[#F8E2B0]">{summary.overall}/100</strong>
              </span>
              <span>
                Moteur conversationnel :{" "}
                <strong className="text-[#F8E2B0]">
                  {summary.llmConfigured ? "LLM + Supabase Live" : "Moteur Live SQL"}
                </strong>
              </span>
              <span>
                Modules recensés : <strong className="text-[#FFF9F0]">{HUB_AGENTS.length}</strong>
              </span>
            </div>
          ) : null}
        </div>

        {/* Filters Toolbar */}
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center gap-1.5">
            {DOMAINS.map((d) => (
              <button
                key={d.id}
                type="button"
                onClick={() => setDomain(d.id)}
                className={cn(
                  "rounded-full px-3.5 py-1.5 text-xs font-semibold transition",
                  domain === d.id
                    ? "bg-[color:var(--suite-sidebar-active)] text-[#FFF9F0] shadow-xs"
                    : "border border-amber-900/12 bg-white text-amber-950/75 hover:border-[color:var(--lux-gold)]/50 dark:border-amber-200/12 dark:bg-card dark:text-amber-100/80",
                )}
              >
                {d.label}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="flex rounded-full border border-amber-900/12 bg-white p-0.5 dark:border-amber-200/12 dark:bg-card">
              {(
                [
                  { id: "all", label: "Tous" },
                  { id: "live", label: "Live" },
                  { id: "poc", label: "POC" },
                ] as const
              ).map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setMaturity(m.id)}
                  className={cn(
                    "rounded-full px-3 py-1 text-xs font-medium transition",
                    maturity === m.id
                      ? "bg-[color:var(--lux-gold)]/25 text-amber-950 dark:text-amber-50"
                      : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {m.label}
                </button>
              ))}
            </div>
            <div className="relative min-w-[200px] flex-1 sm:w-56 sm:flex-none">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Filtrer un agent…"
                className="h-9 pl-9"
              />
            </div>
          </div>
        </div>

        {/* Agent Cards Grid */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((agent) => {
            const Icon = agent.icon
            const metric = liveMetrics[agent.id] ?? agent.defaultMetric
            return (
              <Link key={agent.id} href={agent.href} className="group block">
                <Card className="h-full p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[color:var(--lux-gold)]/55 hover:shadow-[var(--elevation-md)]">
                  <CardContent className="flex h-full flex-col justify-between p-0">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[color:var(--lux-gold)]/15 text-[color:var(--lux-gold-deep)] transition-colors group-hover:bg-[color:var(--suite-sidebar-active)] group-hover:text-[#F8E2B0] dark:text-[color:var(--lux-gold-bright)]">
                          <Icon className="h-5 w-5" />
                        </span>
                        <Badge variant={agent.maturity === "live" ? "success" : "secondary"}>
                          {agent.maturity === "live" ? "Live" : "POC"}
                        </Badge>
                      </div>
                      <h2 className="mt-3.5 font-display text-base font-semibold text-amber-950 dark:text-amber-50">
                        {agent.name}
                      </h2>
                      <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                        {agent.description}
                      </p>
                    </div>
                    <div className="mt-4 flex items-center justify-between border-t border-amber-900/8 pt-3 text-xs dark:border-amber-200/8">
                      <span className="truncate font-medium text-amber-950/80 dark:text-amber-200/85">
                        {metric}
                      </span>
                      <ArrowRight className="h-3.5 w-3.5 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5" />
                    </div>
                  </CardContent>
                </Card>
              </Link>
            )
          })}
        </div>
      </div>
    </RequireAuth>
  )
}
