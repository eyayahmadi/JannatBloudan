# Fiches API approfondies (financier, analytique, intelligent)

Analyse ligne de code sur échantillon critique — compléter les 167 via fichiers domaine.

## /api/admin/bi

**Méthodes** : GET

**Extrait source (45 premières lignes)** :

```typescript
/**
 * API BI Temps Réel — Collecte multi-tables ERP & Agrégation Multi-Dimensions
 * ---------------------------------------------------------------------------
 * GET /api/admin/bi?period=today|7d|30d|90d&channel=all|...&station=all|...
 * Protégée par requireRoles(["ADMIN", "STAFF"]).
 */
import { type NextRequest, NextResponse } from "next/server"
import { createServiceRoleClient, requireRoles } from "@/lib/auth/admin-api"
import { hasServerSupabaseEnv } from "@/lib/supabase/config"
import {
  buildDemoBiPayload,
  buildExecutiveNarrative,
  classifyMenuEngineering,
  generateBiDecisions,
  pctDelta,
  round2,
  type BiDimensionId,
  type BiHeatmapCell,
  type BiKpiSummary,
  type BiPayload,
  type BiPeriod,
  type BiRow,
  type ErpCollectionSource,
} from "@/lib/bi/bi-engine"

export const runtime = "nodejs"
export const dynamic = "force-dynamic"

function parsePeriod(raw: string | null): BiPeriod {
  if (raw === "today" || raw === "7d" || raw === "30d" || raw === "90d") return raw
  return "7d"
}

function periodBounds(period: BiPeriod): {
  start: Date
  end: Date
  prevStart: Date
  prevEnd: Date
} {
  const end = new Date()
  end.setHours(23, 59, 59, 999)
  const start = new Date()
  const days = period === "today" ? 0 : period === "7d" ? 6 : period === "30d" ? 29 : 89
  start.setDate(start.getDate() - days)
  start.setHours(0, 0, 0, 0)
```

---

## /api/admin/ops-hub

**Méthodes** : GET, POST

**Extrait source (45 premières lignes)** :

```typescript
/**
 * API DevOps · DataOps · MLOps Hub
 * --------------------------------
 * GET  /api/admin/ops-hub : collecte live qualité DataOps, Feature Store IA, Registre MLOps & santé DevOps
 * POST /api/admin/ops-hub : déclenche une exécution complète du pipeline DataOps → Feature Store → Multi-Agents → Décision
 * Protégée par requireRoles(["ADMIN", "STAFF"]).
 */
import { NextResponse } from "next/server"
import { createServiceRoleClient, requireRoles } from "@/lib/auth/admin-api"
import { hasServerSupabaseEnv } from "@/lib/supabase/config"
import { apiGatewayBaseUrl, isMicroservicesPrimary } from "@/lib/microservices/gateway"
import {
  buildAiFeatureStore,
  buildPipelineTrace,
  computeDataQualityReport,
  demoRawErpMetrics,
  DEVOPS_QUALITY_GATES,
  evaluateMlOpsModels,
  type DevOpsServiceHealth,
  type OpsHubPayload,
  type RawErpAuditMetrics,
} from "@/lib/ops/devops-dataops-mlops"
import { buildDeFiscalReadinessReport } from "@/lib/compliance/de-fiscal-readiness"
import { readLatestMlflowRunExport } from "@/lib/mlops/load-artifact"

export const runtime = "nodejs"
export const dynamic = "force-dynamic"

async function probeService(
  id: string,
  name: string,
  port: number,
  url: string,
  role: string,
): Promise<DevOpsServiceHealth> {
  const t0 = Date.now()
  try {
    const res = await fetch(`${url.replace(/\/$/, "")}/health`, {
      signal: AbortSignal.timeout(900),
      cache: "no-store",
    })
    return {
      id,
      name,
      port,
```

---

## /api/ai/forecast

**Méthodes** : GET

**Extrait source (45 premières lignes)** :

```typescript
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
```

---

## /api/caisse/payment

**Méthodes** : POST

**Extrait source (45 premières lignes)** :

```typescript
import { NextResponse } from "next/server"
import { createServiceRoleClient, requireRoles } from "@/lib/auth/admin-api"
import { hasServerSupabaseEnv } from "@/lib/supabase/config"
import { processInvoicePayment } from "@/lib/caisse/process-payment"
import { friendlyPaymentError } from "@/lib/caisse/friendly-payment-error"
import { staffPaymentCtxFromAuth } from "@/lib/caisse/resolve-staff-user-id"

const ALLOW = ["ADMIN", "CASHIER"] as const

/** Valide encaissement : espèces / carte / online / wallet / hospitality (total 0) */
export async function POST(request: Request) {
  const guard = await requireRoles(ALLOW)
  if (!guard.ok) return guard.response
  if (!hasServerSupabaseEnv()) return NextResponse.json({ error: "Supabase requis" }, { status: 503 })

  const body = await request.json().catch(() => ({}))
  const invoiceId = typeof body.invoice_id === "string" ? body.invoice_id.trim() : ""

  let parts: Array<{ method: string; amount: number; guest_session_id?: string | null }> = []
  if (Array.isArray(body.payments) && body.payments.length > 0) {
    parts = body.payments.map((p: { method?: string; amount?: unknown; guest_session_id?: string | null }) => ({
      method: String(p.method ?? "").toLowerCase(),
      amount: Number(p.amount),
      guest_session_id: typeof p.guest_session_id === "string" ? p.guest_session_id : null,
    }))
  } else if (body.method != null && body.amount != null) {
    parts = [
      {
        method: String(body.method).toLowerCase(),
        amount: Number(body.amount),
        guest_session_id: typeof body.guest_session_id === "string" ? body.guest_session_id : null,
      },
    ]
  }

  if (!invoiceId || parts.length === 0) {
    return NextResponse.json({ error: "invoice_id et payments requis" }, { status: 400 })
  }

  const supabase = createServiceRoleClient()
  const result = await processInvoicePayment(supabase, staffPaymentCtxFromAuth(guard.user, guard.role), invoiceId, parts)

  if (!result.ok) {
    return NextResponse.json({ error: friendlyPaymentError(result.error) }, { status: result.status })
  }
```

---

## /api/chatbot

**Méthodes** : POST

**Extrait source (45 premières lignes)** :

```typescript
﻿import { type NextRequest, NextResponse } from "next/server"

import { getRestaurantOperationalContext } from "@/lib/agent-context/context"
import { vectorBackendLabel } from "@/lib/agent-memory/pinecone"
import { formatRagBlock, getClientMemory, ingestUserMessage } from "@/lib/agent-memory/store"
import { logAgentExecution } from "@/lib/ai/observability"
import {
  PROMPT_REGISTRY,
  authorizeAgentTool,
  guardAgentInput,
  sanitizeUntrustedContextData,
  validateAgentOutput,
} from "@/lib/ai/agentops"
import { requireAdmin } from "@/lib/auth/admin-api"
import { chatCompletion, isLlmConfigured } from "@/lib/llm/chat"
import { appendChatTurns, loadChatHistory } from "@/lib/redis/chat-session"
import { SITE } from "@/lib/site-config"
import { hasServerSupabaseEnv } from "@/lib/supabase/config"
import { createClient } from "@/lib/supabase/server"

type Role = "client" | "admin"
type Lang = "fr" | "en" | "de" | "ar"
type ClientIntent =
  | "salutation"
  | "faire_commande"
  | "demande_menu"
  | "recommandation_plat"
  | "reservation"
  | "livraison"
  | "evenements"
  | "allergenes_halal"
  | "infos_restaurant"

type AdminIntent =
  | "synthese_globale"
  | "ventes_ca"
  | "stock_rupture"
  | "reservations_events"
  | "anomalies_audit"

type QuickAction = {
  label: string
  href: string
}

```

---

## /api/orders/qr

**Méthodes** : POST

**Extrait source (45 premières lignes)** :

```typescript
import { NextResponse } from "next/server"
import { createServiceRoleClient } from "@/lib/auth/admin-api"
import { hasServerSupabaseEnv } from "@/lib/supabase/config"
import { resolveRestaurantTableFromRef } from "@/lib/restaurant/resolve-table"
import { createTableOrder } from "@/lib/orders/create-table-order"
import { tableGuestCustomerName } from "@/lib/orders/customer-display"
import { postQrOrderViaGateway, shouldUseOrderGateway } from "@/lib/microservices/order-gateway"

type QrOrderInput = {
  id?: string
  orderNumber?: string
  tableId?: number
  tableRef?: string
  items: Array<{
    productId?: string
    slug?: string
    name: string
    quantity: number
    unitPrice?: number
    notes?: string
    variantId?: string | null
  }>
  total?: number
  customerName?: string
  notes?: string
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as QrOrderInput
    const items = Array.isArray(body.items) ? body.items : []

    const ref =
      typeof body.tableRef === "string" && body.tableRef.trim()
        ? body.tableRef.trim()
        : body.tableId != null && Number.isFinite(Number(body.tableId))
          ? String(body.tableId)
          : ""

    if (!ref || items.length === 0) {
      return NextResponse.json({ error: "tableRef (ou tableId) et items requis" }, { status: 400 })
    }

    console.log("[orders/qr] checkout request", {
      tableRef: ref,
```

---

## /api/payments/stripe

**Méthodes** : POST

**Extrait source (45 premières lignes)** :

```typescript
import { NextResponse } from "next/server"
import { stripe } from "@/lib/stripe"
import { checkSlidingWindowRateLimit } from "@/lib/security/hardening"

type CreatePaymentBody = {
  amount: number
  currency?: string
  description?: string
  idempotencyKey?: string
}

const MIN_AMOUNT_CENTS = 50 // 0,50 EUR minimum Stripe
const MAX_AMOUNT_CENTS = 500_000 // 5 000,00 EUR plafond sécurité commande en ligne
const ALLOWED_CURRENCIES = new Set(["eur"])

export async function POST(request: Request) {
  try {
    if (!process.env.STRIPE_SECRET_KEY || !stripe) {
      return NextResponse.json({ error: "Stripe n'est pas configuré côté serveur." }, { status: 500 })
    }

    const clientIp =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      request.headers.get("x-real-ip") ||
      "local"
    const rate = checkSlidingWindowRateLimit(`stripe_pi:${clientIp}`, 15, 60_000)
    if (!rate.allowed) {
      return NextResponse.json(
        { error: "Trop de tentatives de paiement. Merci de patienter une minute." },
        { status: 429, headers: { "Retry-After": String(Math.ceil(rate.resetInMs / 1000)) } },
      )
    }

    const body = (await request.json()) as CreatePaymentBody
    const amount = Math.round(Number(body.amount || 0))
    const currency = String(body.currency || "eur").toLowerCase().trim()

    if (!ALLOWED_CURRENCIES.has(currency)) {
      return NextResponse.json({ error: "Devise non supportée (EUR uniquement)." }, { status: 400 })
    }

    if (!Number.isFinite(amount) || amount < MIN_AMOUNT_CENTS || amount > MAX_AMOUNT_CENTS) {
      return NextResponse.json(
        { error: "Montant invalide pour le paiement (entre 0,50 € et 5 000,00 €)." },
        { status: 400 },
```

---

