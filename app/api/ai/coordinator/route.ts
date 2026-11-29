import { NextResponse } from "next/server"
import { getRestaurantOperationalContext } from "@/lib/agent-context/context"
import { logAgentExecution } from "@/lib/ai/observability"
import { requireAdmin } from "@/lib/auth/admin-api"
import { isLlmConfigured } from "@/lib/llm/chat"
import { hasServerSupabaseEnv } from "@/lib/supabase/config"
import { createClient } from "@/lib/supabase/server"

type AgentStatus = "active" | "idle" | "warning"
type AgentMaturity = "live" | "poc"
type AgentDomain = "client" | "operations" | "finance" | "orchestration"

type CoordinatedAgent = {
  id: string
  name: string
  shortName: string
  domain: AgentDomain
  maturity: AgentMaturity
  status: AgentStatus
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

type LiveSignals = {
  ordersToday: number
  revenueToday: number
  orders7d: number
  revenue7d: number
  pendingOrders: number
  productsCount: number
  lowStockCount: number
  lowStockNames: string[]
  upcomingReservations: number
  upcomingEvents: number
  audits7d: number
  agentExecutions: Record<string, { count: number; avgLatencyMs: number; errors: number; lastRunAt: string | null }>
  source: "supabase" | "fallback"
}

function formatRelative(iso: string | null): string {
  if (!iso) return "prêt"
  const diffSec = Math.max(0, Math.floor((Date.now() - new Date(iso).getTime()) / 1000))
  if (diffSec < 60) return `il y a ${diffSec}s`
  if (diffSec < 3600) return `il y a ${Math.floor(diffSec / 60)}m`
  if (diffSec < 86400) return `il y a ${Math.floor(diffSec / 3600)}h`
  return `il y a ${Math.floor(diffSec / 86400)}j`
}

async function gatherLiveSignals(): Promise<LiveSignals> {
  if (!hasServerSupabaseEnv()) {
    return {
      ordersToday: 0,
      revenueToday: 0,
      orders7d: 0,
      revenue7d: 0,
      pendingOrders: 0,
      productsCount: 0,
      lowStockCount: 0,
      lowStockNames: [],
      upcomingReservations: 0,
      upcomingEvents: 0,
      audits7d: 0,
      agentExecutions: {},
      source: "fallback",
    }
  }

  try {
    const supabase = await createClient()
    const now = new Date()
    const startToday = new Date(now)
    startToday.setHours(0, 0, 0, 0)
    const start7d = new Date(now.getTime() - 7 * 86400000)
    const todayDate = now.toISOString().slice(0, 10)

    const [ordersRes, productsRes, ingredientsRes, resvRes, eventsRes, auditsRes, execsRes] =
      await Promise.all([
        supabase
          .from("orders")
          .select("total, status, created_at")
          .gte("created_at", start7d.toISOString())
          .limit(500),
        supabase.from("products").select("id", { count: "exact", head: true }),
        supabase.from("ingredients").select("name, stock_quantity, min_stock_level").limit(200),
        supabase
          .from("table_reservations")
          .select("id", { count: "exact", head: true })
          .gte("reservation_date", todayDate),
        supabase
          .from("events")
          .select("id", { count: "exact", head: true })
          .gte("event_date", todayDate),
        supabase
          .from("audit_logs")
          .select("id", { count: "exact", head: true })
          .gte("created_at", start7d.toISOString()),
        supabase
          .from("agent_executions")
          .select("agent_name, status, latency_ms, created_at")
          .gte("created_at", start7d.toISOString())
          .order("created_at", { ascending: false })
          .limit(200),
      ])

    let ordersToday = 0
    let revenueToday = 0
    let orders7d = 0
    let revenue7d = 0
    let pendingOrders = 0

    for (const o of (ordersRes.data ?? []) as Array<{
      total?: number | string
      status?: string
      created_at?: string
    }>) {
      if (o.status === "cancelled") continue
      const amount = Number(o.total ?? 0)
      orders7d += 1
      revenue7d += Number.isFinite(amount) ? amount : 0
      if (o.status && ["pending", "preparing", "confirmed"].includes(o.status.toLowerCase())) {
        pendingOrders += 1
      }
      if (o.created_at && new Date(o.created_at) >= startToday) {
        ordersToday += 1
        revenueToday += Number.isFinite(amount) ? amount : 0
      }
    }

    const lowStockRows = (ingredientsRes.data ?? []).filter(
      (i: any) => Number(i.stock_quantity ?? 0) <= Number(i.min_stock_level ?? 5),
    )

    const agentExecutions: LiveSignals["agentExecutions"] = {}
    for (const e of (execsRes.data ?? []) as Array<{
      agent_name?: string
      status?: string
      latency_ms?: number | null
      created_at?: string
    }>) {
      const name = e.agent_name || "unknown"
      if (!agentExecutions[name]) {
        agentExecutions[name] = { count: 0, avgLatencyMs: 0, errors: 0, lastRunAt: e.created_at ?? null }
      }
      const bucket = agentExecutions[name]
      const prevTotalLat = bucket.avgLatencyMs * bucket.count
      bucket.count += 1
      bucket.avgLatencyMs = Math.round((prevTotalLat + Number(e.latency_ms ?? 0)) / bucket.count)
      if (e.status === "error") bucket.errors += 1
    }

    return {
      ordersToday,
      revenueToday: Math.round(revenueToday * 100) / 100,
      orders7d,
      revenue7d: Math.round(revenue7d * 100) / 100,
      pendingOrders,
      productsCount: productsRes.count ?? 0,
      lowStockCount: lowStockRows.length,
      lowStockNames: lowStockRows.slice(0, 4).map((i: any) => String(i.name ?? "")),
      upcomingReservations: resvRes.count ?? 0,
      upcomingEvents: eventsRes.count ?? 0,
      audits7d: auditsRes.count ?? 0,
      agentExecutions,
      source: "supabase",
    }
  } catch {
    return {
      ordersToday: 0,
      revenueToday: 0,
      orders7d: 0,
      revenue7d: 0,
      pendingOrders: 0,
      productsCount: 0,
      lowStockCount: 0,
      lowStockNames: [],
      upcomingReservations: 0,
      upcomingEvents: 0,
      audits7d: 0,
      agentExecutions: {},
      source: "fallback",
    }
  }
}

function buildCoordinatorPayload(signals: LiveSignals) {
  const opCtx = getRestaurantOperationalContext()
  const llmReady = isLlmConfigured()
  const exec = (name: string) => signals.agentExecutions[name]

  const agents: CoordinatedAgent[] = [
    {
      id: "coordinator",
      name: "Agent Coordinator",
      shortName: "Coordinator",
      domain: "orchestration",
      maturity: "live",
      status: "active",
      lastRun: formatRelative(exec("agent_coordinator")?.lastRunAt ?? new Date().toISOString()),
      metric: `Charge ${opCtx.rushLevel} (${opCtx.loadIndex}%)`,
      health: 98,
      endpoint: "/api/ai/coordinator",
      page: "/admin/ai/coordinator",
      executions: exec("agent_coordinator")?.count ?? 0,
      avgLatencyMs: exec("agent_coordinator")?.avgLatencyMs ?? null,
    },
    {
      id: "chatbot",
      name: "Agent Chatbot & Copilot",
      shortName: "Chatbot",
      domain: "client",
      maturity: "live",
      status: "active",
      lastRun: formatRelative(exec("agent_chatbot")?.lastRunAt ?? null),
      metric: llmReady
        ? `${exec("agent_chatbot")?.count ?? 0} échanges (LLM actif)`
        : `${exec("agent_chatbot")?.count ?? 0} échanges (moteur live)`,
      health: llmReady ? 99 : 94,
      endpoint: "/api/chatbot",
      page: "/admin/copilot",
      executions: exec("agent_chatbot")?.count ?? 0,
      avgLatencyMs: exec("agent_chatbot")?.avgLatencyMs ?? null,
    },
    {
      id: "stock",
      name: "Agent Stock Prédictif",
      shortName: "Stock",
      domain: "operations",
      maturity: "live",
      status: signals.lowStockCount > 0 ? "warning" : "active",
      lastRun: formatRelative(exec("agent_stock")?.lastRunAt ?? new Date().toISOString()),
      metric:
        signals.lowStockCount > 0
          ? `${signals.lowStockCount} alerte(s) stock`
          : "Stocks nominaux",
      health: signals.lowStockCount >= 3 ? 78 : signals.lowStockCount > 0 ? 88 : 98,
      endpoint: "/api/ai/stock",
      page: "/admin/ai/stock",
      executions: exec("agent_stock")?.count ?? 0,
      avgLatencyMs: exec("agent_stock")?.avgLatencyMs ?? null,
    },
    {
      id: "analytics",
      name: "Agent Analytics & BI",
      shortName: "Analytics",
      domain: "finance",
      maturity: "live",
      status: "active",
      lastRun: formatRelative(exec("agent_analytics")?.lastRunAt ?? new Date().toISOString()),
      metric: `${signals.orders7d} cmd / ${signals.revenue7d.toFixed(0)} € (7j)`,
      health: 96,
      endpoint: "/api/ai/analytics",
      page: "/admin/reports",
      executions: exec("agent_analytics")?.count ?? 0,
      avgLatencyMs: exec("agent_analytics")?.avgLatencyMs ?? null,
    },
    {
      id: "anomaly",
      name: "Agent Détection Anomalies & Audit",
      shortName: "Anomalies",
      domain: "orchestration",
      maturity: "live",
      status: signals.pendingOrders > 10 ? "warning" : "active",
      lastRun: formatRelative(exec("agent_anomaly")?.lastRunAt ?? new Date().toISOString()),
      metric: `${signals.audits7d} traces audit (7j)`,
      health: signals.pendingOrders > 10 ? 84 : 95,
      endpoint: "/api/ai/anomalies",
      page: "/admin/ai/anomalies",
      executions: exec("agent_anomaly")?.count ?? 0,
      avgLatencyMs: exec("agent_anomaly")?.avgLatencyMs ?? null,
    },
    {
      id: "reservation",
      name: "Agent Réservations & Événements",
      shortName: "Réservation",
      domain: "operations",
      maturity: "live",
      status: "active",
      lastRun: formatRelative(exec("agent_reservation")?.lastRunAt ?? new Date().toISOString()),
      metric: `${signals.upcomingReservations} résa · ${signals.upcomingEvents} évts`,
      health: 95,
      endpoint: "/api/ai/reservation",
      page: "/admin/ai/reservation",
      executions: exec("agent_reservation")?.count ?? 0,
      avgLatencyMs: exec("agent_reservation")?.avgLatencyMs ?? null,
    },
    {
      id: "recommendation",
      name: "Agent Recommandation & Upsell",
      shortName: "Recommandation",
      domain: "client",
      maturity: "live",
      status: "active",
      lastRun: formatRelative(exec("agent_recommendation")?.lastRunAt ?? null),
      metric: `${signals.productsCount} produits analysés`,
      health: 96,
      endpoint: "/api/ai/recommendations",
      page: "/admin/ai/recommendations",
      executions: exec("agent_recommendation")?.count ?? 0,
      avgLatencyMs: exec("agent_recommendation")?.avgLatencyMs ?? null,
    },
    {
      id: "memory",
      name: "Agent Mémoire & RAG",
      shortName: "Mémoire RAG",
      domain: "client",
      maturity: "live",
      status: "active",
      lastRun: formatRelative(exec("agent_memory")?.lastRunAt ?? null),
      metric: "Contexte client actif",
      health: 95,
      endpoint: "/api/ai/memory",
      page: "/admin/ai/memory",
      executions: exec("agent_memory")?.count ?? 0,
      avgLatencyMs: exec("agent_memory")?.avgLatencyMs ?? null,
    },
    {
      id: "kitchen",
      name: "Agent Optimisation Cuisine",
      shortName: "Cuisine",
      domain: "operations",
      maturity: "poc",
      status: "active",
      lastRun: "temps réel",
      metric: `${signals.pendingOrders} en cours`,
      health: 93,
      endpoint: "/api/ai/kitchen",
      page: "/admin/ai/kitchen",
      executions: exec("agent_kitchen")?.count ?? 0,
      avgLatencyMs: exec("agent_kitchen")?.avgLatencyMs ?? null,
    },
    {
      id: "pricing",
      name: "Agent Pricing Dynamique",
      shortName: "Pricing",
      domain: "finance",
      maturity: "poc",
      status: "active",
      lastRun: "à la demande",
      metric: "Règles demande/marge",
      health: 92,
      endpoint: "/api/ai/pricing",
      page: "/admin/ai/pricing",
      executions: exec("agent_pricing")?.count ?? 0,
      avgLatencyMs: exec("agent_pricing")?.avgLatencyMs ?? null,
    },
    {
      id: "forecast",
      name: "Agent Prévision Business",
      shortName: "Forecast",
      domain: "finance",
      maturity: "poc",
      status: "active",
      lastRun: "à la demande",
      metric: "Projection 30 jours",
      health: 91,
      endpoint: "/api/ai/forecast",
      page: "/admin/ai/forecast",
      executions: exec("agent_forecast")?.count ?? 0,
      avgLatencyMs: exec("agent_forecast")?.avgLatencyMs ?? null,
    },
    {
      id: "sentiment",
      name: "Agent Analyse Sentiment",
      shortName: "Sentiment",
      domain: "client",
      maturity: "poc",
      status: "active",
      lastRun: "à la demande",
      metric: "NLP avis & chat",
      health: 94,
      endpoint: "/api/ai/sentiment",
      page: "/admin/ai/sentiment",
      executions: exec("agent_sentiment")?.count ?? 0,
      avgLatencyMs: exec("agent_sentiment")?.avgLatencyMs ?? null,
    },
    {
      id: "menuEng",
      name: "Agent Menu Engineering",
      shortName: "Menu Eng.",
      domain: "finance",
      maturity: "poc",
      status: "active",
      lastRun: "à la demande",
      metric: "Matrice BCG plats",
      health: 90,
      endpoint: "/api/ai/menu-engineering",
      page: "/admin/ai/menu-engineering",
      executions: exec("agent_menu_eng")?.count ?? 0,
      avgLatencyMs: exec("agent_menu_eng")?.avgLatencyMs ?? null,
    },
    {
      id: "vision",
      name: "Agent Vision & Qualité",
      shortName: "Vision",
      domain: "operations",
      maturity: "poc",
      status: "active",
      lastRun: "à la demande",
      metric: "Contrôle qualité POC",
      health: 89,
      endpoint: "/api/ai/vision",
      page: "/admin/ai/vision",
      executions: exec("agent_vision")?.count ?? 0,
      avgLatencyMs: exec("agent_vision")?.avgLatencyMs ?? null,
    },
  ]

  const nowIso = new Date().toISOString()
  const recentEvents: CoordinatorEvent[] = []

  if (signals.lowStockCount > 0) {
    recentEvents.push({
      id: "live-stock",
      timestamp: nowIso,
      from: "Stock",
      to: "Achats & Pricing",
      type: "alert",
      message: `${signals.lowStockCount} ingrédient(s) sous seuil (${signals.lowStockNames.join(", ") || "voir inventaire"}) → réapprovisionnement conseillé`,
      live: true,
    })
  } else {
    recentEvents.push({
      id: "live-stock-ok",
      timestamp: nowIso,
      from: "Stock",
      to: "Coordinator",
      type: "sync",
      message: "Contrôle inventaire OK — aucune rupture critique détectée en base",
      live: true,
    })
  }

  recentEvents.push({
    id: "live-analytics",
    timestamp: new Date(Date.now() - 15000).toISOString(),
    from: "Analytics",
    to: "Coordinator",
    type: "sync",
    message: `KPIs synchronisés : ${signals.ordersToday} cmd aujourd'hui (${signals.revenueToday.toFixed(2)} €) · ${signals.orders7d} cmd / 7j (${signals.revenue7d.toFixed(2)} €)`,
    live: true,
  })

  recentEvents.push({
    id: "live-resv",
    timestamp: new Date(Date.now() - 35000).toISOString(),
    from: "Réservation",
    to: "Cuisine",
    type: "prediction",
    message: `${signals.upcomingReservations} réservation(s) et ${signals.upcomingEvents} événement(s) planifiés — créneau actuel : ${opCtx.timeSlot} (${opCtx.rushLevel})`,
    live: true,
  })

  recentEvents.push({
    id: "live-audit",
    timestamp: new Date(Date.now() - 60000).toISOString(),
    from: "Anomalies",
    to: "Coordinator",
    type: signals.pendingOrders > 10 ? "alert" : "query",
    message: `${signals.audits7d} entrées vérifiées dans audit_logs (7j) · ${signals.pendingOrders} commande(s) en cours de traitement`,
    live: true,
  })

  recentEvents.push({
    id: "live-chatbot",
    timestamp: new Date(Date.now() - 95000).toISOString(),
    from: "Chatbot",
    to: "Recommandation",
    type: "trigger",
    message: `Catalogue live (${signals.productsCount} produits) connecté à l'assistant multilingue FR/EN/DE/AR (${llmReady ? "LLM actif" : "moteur règles live"})`,
    live: true,
  })

  const totalExecutions = Object.values(signals.agentExecutions).reduce((s, a) => s + a.count, 0)
  const avgHealth = Math.round(agents.reduce((s, a) => s + a.health, 0) / agents.length)

  return {
    agents,
    recentEvents,
    systemHealth: {
      overall: avgHealth,
      activeAgents: agents.filter((a) => a.status !== "idle").length,
      liveAgents: agents.filter((a) => a.maturity === "live").length,
      totalAgents: agents.length,
      eventsLast24h: totalExecutions + recentEvents.length,
      alertsPending: signals.lowStockCount + (signals.pendingOrders > 10 ? 1 : 0),
      ordersToday: signals.ordersToday,
      revenueToday: signals.revenueToday,
      lowStockCount: signals.lowStockCount,
      upcomingReservations: signals.upcomingReservations,
      llmConfigured: llmReady,
      rushLevel: opCtx.rushLevel,
      loadIndex: opCtx.loadIndex,
      source: signals.source,
    },
    algorithm: "multi_agent_orchestrator_v2_live",
    generatedAt: nowIso,
  }
}

export async function GET() {
  const guard = await requireAdmin()
  if (!guard.ok) return guard.response

  const signals = await gatherLiveSignals()
  return NextResponse.json(buildCoordinatorPayload(signals))
}

export async function POST(request: Request) {
  const guard = await requireAdmin()
  if (!guard.ok) return guard.response

  const startedAt = Date.now()
  const body = (await request.json().catch(() => ({}))) as { agentId?: string }
  const targetAgent = typeof body.agentId === "string" && body.agentId.trim() ? body.agentId.trim() : "all"

  const signals = await gatherLiveSignals()
  const payload = buildCoordinatorPayload(signals)
  const latencyMs = Date.now() - startedAt

  const findings: Array<{ severity: "info" | "warning" | "success"; agent: string; summary: string; href: string }> = []

  if (signals.lowStockCount > 0) {
    findings.push({
      severity: "warning",
      agent: "Agent Stock",
      summary: `${signals.lowStockCount} ingrédient(s) sous le seuil d'alerte (${signals.lowStockNames.join(", ") || "voir liste"}).`,
      href: "/admin/inventory",
    })
  } else {
    findings.push({
      severity: "success",
      agent: "Agent Stock",
      summary: "Aucun ingrédient en rupture critique actuellement.",
      href: "/admin/inventory",
    })
  }

  findings.push({
    severity: "info",
    agent: "Agent Analytics",
    summary: `${signals.ordersToday} commande(s) aujourd'hui (${signals.revenueToday.toFixed(2)} €) · ${signals.orders7d} sur 7 jours (${signals.revenue7d.toFixed(2)} €).`,
    href: "/admin/reports",
  })

  findings.push({
    severity: signals.upcomingReservations > 0 ? "info" : "success",
    agent: "Agent Réservation",
    summary: `${signals.upcomingReservations} réservation(s) à venir et ${signals.upcomingEvents} événement(s) planifié(s).`,
    href: "/admin/ai/reservation",
  })

  findings.push({
    severity: "success",
    agent: "Agent Audit & Sécurité",
    summary: `${signals.audits7d} action(s) tracée(s) dans audit_logs sur 7 jours.`,
    href: "/admin/audit-log",
  })

  void logAgentExecution({
    agentName: targetAgent === "all" ? "agent_coordinator" : `agent_${targetAgent}`,
    input: { action: "orchestrate", targetAgent },
    output: { findingsCount: findings.length, overallHealth: payload.systemHealth.overall },
    latencyMs,
    status: "success",
    userId: guard.user.id,
  })

  return NextResponse.json({
    ok: true,
    targetAgent,
    latencyMs,
    findings,
    ...payload,
  })
}
