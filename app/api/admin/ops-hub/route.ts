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
      url,
      status: res.ok ? "up" : "down",
      latencyMs: Date.now() - t0,
      role,
    }
  } catch {
    return {
      id,
      name,
      port,
      url,
      status: "standby",
      latencyMs: null,
      role,
    }
  }
}

async function probeDevOpsServices(): Promise<DevOpsServiceHealth[]> {
  const gwUrl = apiGatewayBaseUrl()
  const authUrl = process.env.AUTH_SERVICE_URL ?? "http://127.0.0.1:3001"
  const menuUrl = process.env.MENU_SERVICE_URL ?? "http://127.0.0.1:3002"
  const orderUrl = process.env.ORDER_SERVICE_URL ?? "http://127.0.0.1:3003"
  const resUrl = process.env.RESERVATION_SERVICE_URL ?? "http://127.0.0.1:3004"

  return Promise.all([
    probeService("api-gateway", "API Gateway (Fastify)", 8080, gwUrl, "Point d'entrée unique · CORS · Rate-Limit · Correlation-ID"),
    probeService("auth-service", "Auth Service", 3001, authUrl, "Validation JWT · Profils · Rôles RBAC"),
    probeService("menu-service", "Menu Service", 3002, menuUrl, "Catalogue canonique · Validation prix interne"),
    probeService("order-service", "Order Service", 3003, orderUrl, "Commandes QR · Transactions SQL · RabbitMQ"),
    probeService("reservation-service", "Reservation Service", 3004, resUrl, "Réservations · Contrôle anti-conflits"),
  ])
}

async function collectRawErpMetrics(): Promise<{ source: "supabase" | "demo-fallback"; raw: RawErpAuditMetrics }> {
  if (!hasServerSupabaseEnv()) {
    return { source: "demo-fallback", raw: demoRawErpMetrics() }
  }

  try {
    const supabase = createServiceRoleClient()
    const now = new Date()
    const start30d = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000)
    const start60d = new Date(now.getTime() - 60 * 24 * 60 * 60 * 1000)
    const start24h = new Date(now.getTime() - 24 * 60 * 60 * 1000)

    const [ordersRes, prevOrdersRes, productsRes, categoriesRes, ingredientsRes, paymentsRes, expensesRes, reservationsRes] =
      await Promise.all([
        supabase
          .from("orders")
          .select("id, total, status, order_type, table_number, created_at, order_items(quantity, station)")
          .gte("created_at", start30d.toISOString())
          .order("created_at", { ascending: false })
          .limit(5000),
        supabase
          .from("orders")
          .select("total, status")
          .gte("created_at", start60d.toISOString())
          .lt("created_at", start30d.toISOString())
          .limit(5000),
        supabase
          .from("products")
          .select("id, image_url, name_ar, description, stock_quantity, is_available, is_archived")
          .eq("is_archived", false)
          .limit(3000),
        supabase.from("categories").select("id", { count: "exact", head: true }),
        supabase.from("ingredients").select("id, stock_quantity, threshold_low").limit(2000),
        supabase.from("payments").select("id", { count: "exact", head: true }).gte("created_at", start30d.toISOString()),
        supabase.from("expenses").select("amount").gte("expense_date", start30d.toISOString().slice(0, 10)).limit(3000),
        supabase.from("reservations").select("id", { count: "exact", head: true }).gte("reservation_date", start30d.toISOString().slice(0, 10)),
      ])

    if (ordersRes.error) {
      return { source: "demo-fallback", raw: demoRawErpMetrics() }
    }

    const orders = (ordersRes.data ?? []) as Array<{
      id: string
      total?: number | string | null
      status?: string | null
      order_type?: string | null
      table_number?: string | number | null
      created_at?: string | null
      order_items?: Array<{ quantity?: number | string | null; station?: string | null }> | null
    }>

    let ordersCancelled = 0
    let ordersRecent24h = 0
    let revenueTotal = 0
    let qrOrdersCount = 0
    let orderItemsTotal = 0
    let kitchenItemsCount = 0
    let barItemsCount = 0
    let shishaItemsCount = 0

    for (const o of orders) {
      const st = String(o.status ?? "").toLowerCase()
      const isCancelled = st === "cancelled" || st === "refunded" || st === "annulée"
      if (isCancelled) {
        ordersCancelled++
        continue
      }
      if (o.created_at && new Date(o.created_at) >= start24h) ordersRecent24h++
      revenueTotal += Math.max(0, Number(o.total) || 0)
      const ot = String(o.order_type ?? "").toLowerCase()
      if (ot === "qr" || ot === "qr_self_service" || (ot === "" && o.table_number != null)) {
        qrOrdersCount++
      }
      const items = Array.isArray(o.order_items) ? o.order_items : []
      orderItemsTotal += items.length
      for (const it of items) {
        const qty = Math.max(1, Number(it.quantity) || 1)
        const station = String(it.station ?? "KITCHEN").toUpperCase()
        if (station === "BAR") barItemsCount += qty
        else if (station === "SHISHA") shishaItemsCount += qty
        else kitchenItemsCount += qty
      }
    }

    const revenuePrevPeriod = ((prevOrdersRes.data ?? []) as Array<{ total?: number | string; status?: string }>)
      .filter((o) => !["cancelled", "refunded", "annulée"].includes(String(o.status ?? "").toLowerCase()))
      .reduce((s, o) => s + Math.max(0, Number(o.total) || 0), 0)

    const prods = (productsRes.data ?? []) as Array<{
      image_url?: string | null
      name_ar?: string | null
      description?: string | null
      stock_quantity?: number | string | null
      is_available?: boolean | null
    }>

    let productsMissingImage = 0
    let productsMissingArabic = 0
    let productsMissingDescription = 0
    let productsZeroStockAvailable = 0

    for (const p of prods) {
      if (!p.image_url || String(p.image_url).includes("placeholder")) productsMissingImage++
      if (!p.name_ar || !String(p.name_ar).trim()) productsMissingArabic++
      if (!p.description || !String(p.description).trim()) productsMissingDescription++
      if (p.is_available !== false && (Number(p.stock_quantity) || 0) <= 0) productsZeroStockAvailable++
    }

    const ings = (ingredientsRes.data ?? []) as Array<{
      stock_quantity?: number | string | null
      threshold_low?: number | string | null
    }>
    const ingredientsLowStock = ings.filter((i) => {
      const qty = Number(i.stock_quantity) || 0
      const th = i.threshold_low != null ? Number(i.threshold_low) : 5
      return qty <= th
    }).length

    const expensesAmount = ((expensesRes.data ?? []) as Array<{ amount?: number | string | null }>).reduce(
      (s, e) => s + Math.max(0, Number(e.amount) || 0),
      0,
    )

    return {
      source: "supabase",
      raw: {
        ordersTotal: orders.length,
        ordersRecent24h,
        ordersCancelled,
        revenueTotal,
        revenuePrevPeriod,
        orderItemsTotal,
        productsTotal: prods.length,
        productsMissingImage,
        productsMissingArabic,
        productsMissingDescription,
        productsZeroStockAvailable,
        categoriesTotal: categoriesRes.count ?? 0,
        ingredientsTotal: ings.length,
        ingredientsLowStock,
        paymentsTotal: paymentsRes.count ?? 0,
        expensesTotal: (expensesRes.data ?? []).length,
        expensesAmount,
        reservationsTotal: reservationsRes.count ?? 0,
        qrOrdersCount,
        kitchenItemsCount,
        barItemsCount,
        shishaItemsCount,
        lastOrderTimestamp: orders[0]?.created_at ?? null,
      },
    }
  } catch {
    return { source: "demo-fallback", raw: demoRawErpMetrics() }
  }
}

async function buildPayload(): Promise<OpsHubPayload> {
  const t0 = Date.now()
  const [{ source, raw }, services] = await Promise.all([
    collectRawErpMetrics(),
    probeDevOpsServices(),
  ])

  const quality = computeDataQualityReport(raw)
  const featureStore = buildAiFeatureStore(raw)
  const mlops = evaluateMlOpsModels(quality, featureStore)
  const queryLatencyMs = Date.now() - t0
  const lastPipelineTrace = buildPipelineTrace(
    quality,
    featureStore,
    mlops.models,
    mlops.consensusDecisions,
    queryLatencyMs,
  )

  return {
    ok: true,
    source,
    generatedAt: new Date().toISOString(),
    queryLatencyMs,
    devops: {
      environment: process.env.VERCEL_ENV ?? process.env.NODE_ENV ?? "development",
      nodeVersion: process.version,
      deployCommit: process.env.VERCEL_GIT_COMMIT_SHA?.slice(0, 8) ?? null,
      ciWorkflowPath: ".github/workflows/ci-cd.yml",
      microservicesMode: isMicroservicesPrimary() ? "primary" : "hybrid-bff",
      services,
      qualityGates: DEVOPS_QUALITY_GATES,
    },
    dataops: {
      quality,
      featureStore,
    },
    mlops,
    lastPipelineTrace,
    mlflowRunExport: readLatestMlflowRunExport(),
    fiscalDe: buildDeFiscalReadinessReport(),
  }
}

export async function GET() {
  const guard = await requireRoles(["ADMIN", "STAFF"])
  if (!guard.ok) return guard.response

  const payload = await buildPayload()
  return NextResponse.json(payload, {
    headers: { "Cache-Control": "no-store, no-cache, must-revalidate" },
  })
}

export async function POST() {
  const guard = await requireRoles(["ADMIN", "STAFF"])
  if (!guard.ok) return guard.response

  const payload = await buildPayload()
  return NextResponse.json(
    {
      ...payload,
      pipelineExecuted: true,
      executedBy: guard.user.email ?? guard.user.id,
    },
    {
      headers: { "Cache-Control": "no-store, no-cache, must-revalidate" },
    },
  )
}
