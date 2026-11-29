"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import Link from "next/link"
import {
  AlertTriangle,
  ArrowRight,
  Bot,
  CalendarDays,
  ClipboardList,
  LineChart,
  Network,
  Package,
  RotateCcw,
  Send,
  ShoppingBag,
  Sparkles,
  Truck,
  Wallet,
} from "lucide-react"
import { RequireAuth } from "@/components/auth/RequireAuth"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { cn } from "@/lib/utils"

type QuickAction = { label: string; href: string }

type CopilotMessage = {
  id: string
  role: "user" | "assistant"
  text: string
  agentUsed?: string
  source?: "llm" | "rules"
  quickActions?: QuickAction[]
}

type LiveHealth = {
  ordersToday: number
  revenueToday: number
  lowStockCount: number
  upcomingReservations: number
  llmConfigured: boolean
  rushLevel: string
  source: string
}

const AGENT_NAMES: Record<string, string> = {
  agent_coordinator: "Agent Coordinator",
  agent_stock: "Agent Stock",
  agent_analytics: "Agent Analytics & BI",
  agent_reservation: "Agent Réservation",
  agent_anomaly: "Agent Anomalies & Audit",
}

const QUICK_PROMPTS = [
  "Donne-moi la synthèse globale du jour",
  "Quels ingrédients sont en alerte stock ?",
  "État des ventes et du chiffre d'affaires sur 7 jours",
  "Vérifie les réservations et événements à venir",
  "Contrôle les anomalies et le journal d'audit",
]

const MODULE_SHORTCUTS = [
  { href: "/admin/ai/coordinator", label: "Coordinateur Multi-Agents", desc: "Orchestration & flux live", Icon: Network },
  { href: "/admin/agents", label: "Observability IA", desc: "Latence, tokens, traces", Icon: Bot },
  { href: "/admin/reports", label: "Rapports Live", desc: "CA & agrégats commandes", Icon: LineChart },
  { href: "/admin/inventory", label: "Inventaire & Stock", desc: "Seuils & alertes", Icon: Package },
  { href: "/admin/supplier-invoices", label: "Factures & OCR", desc: "Validation fournisseurs", Icon: Truck },
  { href: "/admin/audit-log", label: "Journal d'audit", desc: "Traçabilité financière", Icon: ClipboardList },
]

function makeId() {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`
}

export default function AdminCopilotPage() {
  const [prompt, setPrompt] = useState("")
  const [loading, setLoading] = useState(false)
  const [health, setHealth] = useState<LiveHealth | null>(null)
  const [messages, setMessages] = useState<CopilotMessage[]>([
    {
      id: "intro",
      role: "assistant",
      agentUsed: "agent_coordinator",
      source: "rules",
      text: "Bonjour ! Je suis le Copilote Exécutif IA de Jannat Bloudan, connecté en direct à vos données opérationnelles (ventes, stocks, réservations, audit).\n\nCliquez sur une requête rapide ci-dessous ou posez votre question.",
      quickActions: [
        { label: "Coordinateur Multi-Agents", href: "/admin/ai/coordinator" },
        { label: "Rapports live", href: "/admin/reports" },
      ],
    },
  ])
  const scrollRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    fetch("/api/ai/coordinator")
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (d?.systemHealth) setHealth(d.systemHealth)
      })
      .catch(() => null)
  }, [])

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages, loading])

  const send = useCallback(
    async (override?: string) => {
      const msg = (override ?? prompt).trim()
      if (!msg || loading) return
      setMessages((prev) => [...prev, { id: makeId(), role: "user", text: msg }])
      if (!override) setPrompt("")
      setLoading(true)
      try {
        const res = await fetch("/api/chatbot", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ message: msg, role: "admin", sessionId: "" }),
        })
        const j = (await res.json()) as {
          reply?: string
          source?: "llm" | "rules"
          agentUsed?: string
          quickActions?: QuickAction[]
          error?: string
        }
        if (!res.ok) {
          throw new Error(j.error || "Erreur serveur")
        }
        setMessages((prev) => [
          ...prev,
          {
            id: makeId(),
            role: "assistant",
            text: typeof j.reply === "string" ? j.reply : "Réponse indisponible.",
            source: j.source,
            agentUsed: j.agentUsed,
            quickActions: Array.isArray(j.quickActions) ? j.quickActions : undefined,
          },
        ])
      } catch (e) {
        setMessages((prev) => [
          ...prev,
          {
            id: makeId(),
            role: "assistant",
            text: e instanceof Error ? `Erreur : ${e.message}` : "Erreur réseau.",
          },
        ])
      } finally {
        setLoading(false)
      }
    },
    [prompt, loading],
  )

  return (
    <RequireAuth roles={["ADMIN"]}>
      <div className="space-y-6">
        {/* Hero Header */}
        <div className="flex flex-col gap-4 rounded-2xl bg-[linear-gradient(135deg,#1E1612_0%,#3D291D_60%,#744E36_100%)] p-6 text-[#FFF9F0] shadow-[var(--elevation-md)] sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3.5">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/10 ring-1 ring-[#D9B76A]/45">
              <Bot className="h-6 w-6 text-[#F8E2B0]" />
            </span>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="font-display text-2xl font-semibold tracking-tight sm:text-3xl">
                  Copilot Exécutif ERP
                </h1>
                <Badge variant="gold" className="border-[#D9B76A]/40 bg-[#D9B76A]/20 text-[#F8E2B0]">
                  {health?.llmConfigured ? "LLM + Supabase Live" : "Moteur Live Supabase"}
                </Badge>
              </div>
              <p className="mt-1 text-sm text-[#E5D6C3]">
                Assistant direction multi-agents connecté en temps réel aux ventes, stocks, réservations et audit.
              </p>
            </div>
          </div>
          <div className="flex shrink-0 flex-wrap gap-2">
            <Button variant="outline" size="sm" asChild className="border-white/20 bg-white/10 text-[#FFF9F0] hover:bg-white/20">
              <Link href="/admin/ai/coordinator">
                <Network className="h-4 w-4" />
                Coordinateur
              </Link>
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setMessages((prev) => prev.slice(0, 1))}
              className="border-white/20 bg-white/10 text-[#FFF9F0] hover:bg-white/20"
            >
              <RotateCcw className="h-4 w-4" />
              Réinitialiser
            </Button>
          </div>
        </div>

        {/* Live Snapshot Strip */}
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          <Card className="p-4">
            <div className="flex items-center justify-between text-xs font-medium text-muted-foreground">
              <span>Commandes du jour</span>
              <ShoppingBag className="h-4 w-4 text-[color:var(--lux-gold-deep)] dark:text-[color:var(--lux-gold-bright)]" />
            </div>
            <p className="mt-1.5 font-display text-2xl font-bold text-amber-950 dark:text-amber-50">
              {health ? health.ordersToday : "—"}
            </p>
          </Card>
          <Card className="p-4">
            <div className="flex items-center justify-between text-xs font-medium text-muted-foreground">
              <span>CA aujourd&apos;hui</span>
              <Wallet className="h-4 w-4 text-emerald-700 dark:text-emerald-400" />
            </div>
            <p className="mt-1.5 font-display text-2xl font-bold text-amber-950 dark:text-amber-50">
              {health ? `${health.revenueToday.toFixed(2)} €` : "—"}
            </p>
          </Card>
          <Card className="p-4">
            <div className="flex items-center justify-between text-xs font-medium text-muted-foreground">
              <span>Alertes stock</span>
              <AlertTriangle className="h-4 w-4 text-amber-700 dark:text-amber-400" />
            </div>
            <p className="mt-1.5 font-display text-2xl font-bold text-amber-950 dark:text-amber-50">
              {health ? health.lowStockCount : "—"}
            </p>
          </Card>
          <Card className="p-4">
            <div className="flex items-center justify-between text-xs font-medium text-muted-foreground">
              <span>Réservations à venir</span>
              <CalendarDays className="h-4 w-4 text-[color:var(--lux-bordeaux)] dark:text-[color:var(--lux-gold-bright)]" />
            </div>
            <p className="mt-1.5 font-display text-2xl font-bold text-amber-950 dark:text-amber-50">
              {health ? health.upcomingReservations : "—"}
            </p>
          </Card>
        </div>

        {/* Main 2-column Copilot Workspace */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* Chat Column */}
          <Card className="flex flex-col lg:col-span-2">
            <CardHeader className="border-b border-amber-900/10 pb-4 dark:border-amber-200/10">
              <CardTitle className="flex items-center gap-2 text-lg">
                <Sparkles className="h-5 w-5 text-[color:var(--lux-gold-deep)] dark:text-[color:var(--lux-gold-bright)]" />
                Dialogue Exécutif Multi-Agents
              </CardTitle>
              <CardDescription>
                Vos questions sont routées automatiquement vers l&apos;agent spécialiste adapté (Stock, Analytics, Réservation, Audit).
              </CardDescription>
            </CardHeader>

            <CardContent className="flex flex-1 flex-col gap-4 pt-4">
              {/* Quick Executive Prompts */}
              <div className="flex flex-wrap gap-1.5">
                {QUICK_PROMPTS.map((q) => (
                  <button
                    key={q}
                    type="button"
                    disabled={loading}
                    onClick={() => void send(q)}
                    className="rounded-full border border-amber-900/12 bg-[#FAF6F0] px-3 py-1.5 text-xs font-medium text-amber-950/85 transition hover:border-[color:var(--lux-gold)]/60 hover:bg-white disabled:opacity-50 dark:border-amber-200/15 dark:bg-white/[0.04] dark:text-amber-100"
                  >
                    {q}
                  </button>
                ))}
              </div>

              {/* Conversation Thread */}
              <div
                ref={scrollRef}
                className="max-h-[420px] min-h-[280px] flex-1 space-y-4 overflow-y-auto rounded-2xl border border-amber-900/10 bg-[#FAF6F0]/70 p-4 dark:border-amber-200/10 dark:bg-background/40"
              >
                {messages.map((m) => (
                  <div
                    key={m.id}
                    className={cn("flex flex-col gap-1.5", m.role === "user" ? "items-end" : "items-start")}
                  >
                    {m.role === "assistant" ? (
                      <div className="flex items-center gap-2 px-1">
                        <span className="text-[11px] font-semibold text-amber-950/75 dark:text-amber-200/80">
                          {AGENT_NAMES[m.agentUsed ?? ""] ?? "Copilot ERP"}
                        </span>
                        {m.source ? (
                          <Badge variant={m.source === "llm" ? "gold" : "secondary"} className="px-2 py-0 text-[10px]">
                            {m.source === "llm" ? "LLM" : "Live SQL"}
                          </Badge>
                        ) : null}
                      </div>
                    ) : null}

                    <div
                      className={cn(
                        "max-w-[92%] whitespace-pre-wrap rounded-2xl px-4 py-3 text-sm leading-relaxed",
                        m.role === "user"
                          ? "rounded-br-sm bg-[color:var(--suite-sidebar-active)] text-[#FFF9F0] shadow-xs"
                          : "rounded-bl-sm border border-amber-900/10 bg-white text-amber-950 shadow-2xs dark:border-amber-200/10 dark:bg-card dark:text-amber-50",
                      )}
                    >
                      {m.text}
                    </div>

                    {m.role === "assistant" && m.quickActions && m.quickActions.length > 0 ? (
                      <div className="flex flex-wrap gap-1.5 pt-0.5">
                        {m.quickActions.map((act) => (
                          <Link
                            key={`${m.id}-${act.href}`}
                            href={act.href}
                            className="inline-flex items-center gap-1 rounded-full border border-[color:var(--lux-gold)]/45 bg-white px-3 py-1 text-xs font-medium text-amber-950 transition hover:border-[color:var(--lux-gold)] hover:bg-[#FAF6F0] dark:bg-card dark:text-amber-100"
                          >
                            {act.label}
                            <ArrowRight className="h-3 w-3 opacity-70" />
                          </Link>
                        ))}
                      </div>
                    ) : null}
                  </div>
                ))}

                {loading ? (
                  <div className="inline-flex items-center gap-2 rounded-2xl border border-amber-900/10 bg-white px-4 py-2.5 text-xs text-muted-foreground dark:border-amber-200/10 dark:bg-card">
                    <span className="h-2 w-2 animate-pulse rounded-full bg-[color:var(--lux-gold)]" />
                    Interrogation des agents spécialistes en cours…
                  </div>
                ) : null}
              </div>

              {/* Composer */}
              <div className="flex flex-col gap-2 sm:flex-row sm:items-end">
                <Textarea
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  placeholder="Posez une question au Copilot (ex: Synthétise les ventes et les alertes stock)…"
                  className="min-h-[72px] flex-1"
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && !e.shiftKey) {
                      e.preventDefault()
                      void send()
                    }
                  }}
                />
                <Button type="button" loading={loading} onClick={() => void send()} className="shrink-0 sm:h-11">
                  <Send className="h-4 w-4" />
                  Envoyer
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Right Rail: ERP & AI Shortcuts */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Raccourcis modules IA & ERP</CardTitle>
              <CardDescription>Accès direct aux consoles détaillées</CardDescription>
            </CardHeader>
            <CardContent className="space-y-2">
              {MODULE_SHORTCUTS.map(({ href, label, desc, Icon }) => (
                <Link
                  key={href}
                  href={href}
                  className="group flex items-center gap-3 rounded-xl border border-amber-900/8 bg-[#FAF6F0]/70 p-3 transition hover:border-[color:var(--lux-gold)]/50 hover:bg-white dark:border-amber-200/8 dark:bg-white/[0.03] dark:hover:bg-white/[0.06]"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[color:var(--lux-gold)]/15 text-[color:var(--lux-gold-deep)] dark:text-[color:var(--lux-gold-bright)]">
                    <Icon className="h-4 w-4" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold text-amber-950 dark:text-amber-50">{label}</p>
                    <p className="truncate text-xs text-muted-foreground">{desc}</p>
                  </div>
                  <ArrowRight className="h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5" />
                </Link>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </RequireAuth>
  )
}
