import { NextResponse } from "next/server"
import { createServiceRoleClient, requireRoles } from "@/lib/auth/admin-api"
import { hasServerSupabaseEnv } from "@/lib/supabase/config"
import { buildDemoBiPayload, buildExecutiveNarrative, round2 } from "@/lib/bi/bi-engine"

export const dynamic = "force-dynamic"

export async function GET() {
  const guard = await requireRoles(["ADMIN", "STAFF"])
  if (!guard.ok) return guard.response

  if (!hasServerSupabaseEnv()) {
    const demo = buildDemoBiPayload("7d", { channel: "all", station: "all" }, 1)
    return NextResponse.json({
      source: demo.source,
      kpis: [
        { id: "revenue_7d", label: "CA 7 jours", value: demo.kpis.totalRevenue, unit: "EUR", changePct: demo.kpis.revenueDeltaPct },
        { id: "orders_7d", label: "Commandes 7j", value: demo.kpis.totalOrders, unit: "", changePct: demo.kpis.ordersDeltaPct },
        { id: "aov", label: "Panier moyen", value: demo.kpis.avgBasket, unit: "EUR", changePct: demo.kpis.avgBasketDeltaPct },
        { id: "margin", label: "Marge estimée", value: demo.kpis.estimatedMarginPct, unit: "%", changePct: 1.8 },
      ],
      topProducts: demo.dimensions.product.slice(0, 6).map((p) => ({
        name: p.label,
        category: p.category ?? "Menu",
        sold: p.quantity,
        revenue: p.revenue,
        marginPct: p.revenue > 0 ? Math.round((p.estimatedMargin / p.revenue) * 100) : 65,
      })),
      narrative: demo.executiveNarrative,
      insights: demo.decisions.map((d) => ({
        type: d.priority === "high" ? "warning" : d.priority === "medium" ? "action" : "positive",
        text: `${d.title} — ${d.rationale}`,
      })),
      algorithm: "erp_bi_live_nlg_v2",
      generatedAt: demo.generatedAt,
    })
  }

  try {
    const supabase = createServiceRoleClient()
    const since = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString()
    const { data: orders, error } = await supabase
      .from("orders")
      .select("id, total, status, created_at, order_items(product_name, quantity, subtotal)")
      .gte("created_at", since)
      .limit(4000)

    if (error) throw new Error(error.message)

    const active = (orders ?? []).filter(
      (o) => !["cancelled", "refunded", "annulée"].includes(String((o as { status?: string }).status ?? "").toLowerCase()),
    )
    const totalRevenue = round2(
      active.reduce((s, o) => s + Math.max(0, Number((o as { total?: unknown }).total) || 0), 0),
    )
    const totalOrders = active.length
    const avgBasket = totalOrders > 0 ? round2(totalRevenue / totalOrders) : 0

    const byProd = new Map<string, { sold: number; revenue: number }>()
    for (const o of active) {
      const items = (o as { order_items?: Array<{ product_name?: string; quantity?: number; subtotal?: number }> }).order_items ?? []
      for (const it of items) {
        const name = String(it.product_name ?? "Article").trim() || "Article"
        const prev = byProd.get(name) ?? { sold: 0, revenue: 0 }
        prev.sold += Math.max(1, Number(it.quantity) || 1)
        prev.revenue += Math.max(0, Number(it.subtotal) || 0)
        byProd.set(name, prev)
      }
    }

    const topProducts = [...byProd.entries()]
      .sort((a, b) => b[1].revenue - a[1].revenue)
      .slice(0, 6)
      .map(([name, v]) => ({
        name,
        category: "Menu ERP",
        sold: Math.round(v.sold),
        revenue: round2(v.revenue),
        marginPct: 65,
      }))

    const narrative = buildExecutiveNarrative({
      period: "7d",
      kpis: {
        totalRevenue,
        revenueDeltaPct: 0,
        totalOrders,
        ordersDeltaPct: 0,
        avgBasket,
        avgBasketDeltaPct: 0,
        totalItemsSold: topProducts.reduce((s, p) => s + p.sold, 0),
        totalExpenses: 0,
        estimatedGrossMargin: round2(totalRevenue * 0.65),
        estimatedMarginPct: 65,
        cancelledOrders: (orders ?? []).length - active.length,
        cancellationRatePct: 0,
        activeTablesCount: 0,
        totalTablesCount: 0,
        tableOccupancyPct: 0,
        reservationsCount: 0,
        lowStockCount: 0,
        outOfStockCount: 0,
        inventoryValue: 0,
      },
      byProduct: topProducts.map((p, i) => ({
        key: String(i),
        label: p.name,
        revenue: p.revenue,
        orders: p.sold,
        avgBasket: p.sold > 0 ? round2(p.revenue / p.sold) : 0,
        quantity: p.sold,
        estimatedMargin: round2(p.revenue * 0.65),
        sharePct: 0,
      })),
      byChannel: [{ key: "erp", label: "ERP Unifié", revenue: totalRevenue, orders: totalOrders, avgBasket, quantity: totalOrders, estimatedMargin: round2(totalRevenue * 0.65), sharePct: 100 }],
      byHour: [],
    })

    return NextResponse.json({
      source: "supabase",
      kpis: [
        { id: "revenue_7d", label: "CA 7 jours", value: totalRevenue, unit: "EUR", changePct: 0 },
        { id: "orders_7d", label: "Commandes 7j", value: totalOrders, unit: "", changePct: 0 },
        { id: "aov", label: "Panier moyen", value: avgBasket, unit: "EUR", changePct: 0 },
        { id: "margin", label: "Marge estimée", value: 65, unit: "%", changePct: 0 },
      ],
      topProducts,
      narrative,
      insights: [
        { type: "positive", text: `Collecte live active : ${totalOrders} commandes agrégées sur les 7 derniers jours.` },
        ...(topProducts[0]
          ? [{ type: "action", text: `Produit leader : « ${topProducts[0].name} » (${topProducts[0].revenue.toFixed(0)} € · ${topProducts[0].sold} ventes).` }]
          : []),
      ],
      algorithm: "erp_bi_live_nlg_v2",
      generatedAt: new Date().toISOString(),
    })
  } catch {
    const demo = buildDemoBiPayload("7d", { channel: "all", station: "all" }, 1)
    return NextResponse.json({
      source: demo.source,
      kpis: [
        { id: "revenue_7d", label: "CA 7 jours", value: demo.kpis.totalRevenue, unit: "EUR", changePct: demo.kpis.revenueDeltaPct },
        { id: "orders_7d", label: "Commandes 7j", value: demo.kpis.totalOrders, unit: "", changePct: demo.kpis.ordersDeltaPct },
        { id: "aov", label: "Panier moyen", value: demo.kpis.avgBasket, unit: "EUR", changePct: demo.kpis.avgBasketDeltaPct },
        { id: "margin", label: "Marge estimée", value: demo.kpis.estimatedMarginPct, unit: "%", changePct: 1.8 },
      ],
      topProducts: demo.dimensions.product.slice(0, 6).map((p) => ({
        name: p.label,
        category: p.category ?? "Menu",
        sold: p.quantity,
        revenue: p.revenue,
        marginPct: 65,
      })),
      narrative: demo.executiveNarrative,
      insights: demo.decisions.map((d) => ({
        type: d.priority === "high" ? "warning" : d.priority === "medium" ? "action" : "positive",
        text: `${d.title} — ${d.rationale}`,
      })),
      algorithm: "erp_bi_live_nlg_v2",
      generatedAt: demo.generatedAt,
    })
  }
}
