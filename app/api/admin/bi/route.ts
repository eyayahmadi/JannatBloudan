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

  const spanMs = Math.max(24 * 60 * 60 * 1000, end.getTime() - start.getTime())
  const prevEnd = new Date(start.getTime() - 1)
  const prevStart = new Date(prevEnd.getTime() - spanMs)
  return { start, end, prevStart, prevEnd }
}

function isCancelledStatus(status: unknown): boolean {
  const s = String(status ?? "").toLowerCase()
  return s === "cancelled" || s === "refunded" || s === "annulée" || s === "annulee"
}

function normalizeChannel(orderType: unknown, tableNumber: unknown): { key: string; label: string } {
  const raw = String(orderType ?? "").toLowerCase().trim()
  if (raw === "qr" || raw === "qr_table" || raw === "table_qr") return { key: "qr", label: "Menu QR Table" }
  if (raw === "pos" || raw === "caisse" || raw === "walk_in" || raw === "walk-in" || raw === "takeaway") {
    return { key: "pos", label: "Caisse / POS" }
  }
  if (raw === "server" || raw === "waiter" || raw === "dine_in" || raw === "dine-in") {
    return { key: "server", label: "Prise Serveur" }
  }
  if (raw === "delivery" || raw === "livraison" || raw === "online" || raw === "web") {
    return { key: "delivery", label: "Livraison & Web" }
  }
  if (tableNumber != null && String(tableNumber).trim() !== "") {
    return { key: "qr", label: "Menu QR Table" }
  }
  return { key: "pos", label: "Caisse / POS" }
}

function normalizeStation(raw: unknown): { key: string; label: string; marginRate: number } {
  const s = String(raw ?? "KITCHEN").toUpperCase().trim()
  if (s === "BAR") return { key: "BAR", label: "Bar & Boissons", marginRate: 0.76 }
  if (s === "SHISHA") return { key: "SHISHA", label: "Lounge Chicha", marginRate: 0.8 }
  return { key: "KITCHEN", label: "Cuisine (KDS)", marginRate: 0.62 }
}

function normalizePaymentMethod(raw: unknown): { key: string; label: string } {
  const s = String(raw ?? "unknown").toLowerCase().trim()
  if (s === "cash" || s === "espèces" || s === "especes") return { key: "cash", label: "Espèces" }
  if (s === "card" || s === "carte" || s === "tpe" || s === "cb") return { key: "card", label: "Carte bancaire" }
  if (s === "stripe" || s === "online" || s === "wallet") return { key: "online", label: "En ligne / Stripe" }
  if (s === "mixed" || s === "mixte") return { key: "mixed", label: "Paiement mixte" }
  return { key: s || "other", label: s ? s.charAt(0).toUpperCase() + s.slice(1) : "Autre" }
}

const WEEKDAY_LABELS = ["Lun", "Mar", "Mer", "Jeu", "Ven", "Sam", "Dim"]
const SLOT_LABELS = ["00h–11h", "11h–13h", "13h–15h", "15h–18h", "18h–21h", "21h–00h"]

function slotIndexFromHour(hour: number): number {
  if (hour < 11) return 0
  if (hour < 13) return 1
  if (hour < 15) return 2
  if (hour < 18) return 3
  if (hour < 21) return 4
  return 5
}

function finalizeRows(
  entries: Array<{
    key: string
    label: string
    revenue: number
    orders: number
    quantity: number
    estimatedMargin: number
    category?: string
  }>,
  sortMode: "revenue" | "key" = "revenue",
): BiRow[] {
  const totalRev = entries.reduce((s, r) => s + r.revenue, 0)
  const totalOrd = entries.reduce((s, r) => s + r.orders, 0)
  const mapped: BiRow[] = entries.map((e) => ({
    key: e.key,
    label: e.label,
    revenue: round2(e.revenue),
    orders: e.orders,
    avgBasket: e.orders > 0 ? round2(e.revenue / e.orders) : 0,
    quantity: Math.round(e.quantity),
    estimatedMargin: round2(e.estimatedMargin),
    sharePct:
      totalRev > 0
        ? round2((e.revenue / totalRev) * 100)
        : totalOrd > 0
          ? round2((e.orders / totalOrd) * 100)
          : 0,
    ...(e.category ? { category: e.category } : {}),
  }))
  if (sortMode === "revenue") {
    mapped.sort((a, b) => b.revenue - a.revenue || b.orders - a.orders)
  }
  return mapped
}

export async function GET(req: NextRequest) {
  const guard = await requireRoles(["ADMIN", "STAFF"])
  if (!guard.ok) return guard.response

  const startedAt = Date.now()
  const { searchParams } = new URL(req.url)
  const period = parsePeriod(searchParams.get("period"))
  const channelFilter = (searchParams.get("channel") ?? "all").toLowerCase().trim()
  const stationFilter = (searchParams.get("station") ?? "all").toUpperCase().trim()

  if (!hasServerSupabaseEnv()) {
    return NextResponse.json(
      buildDemoBiPayload(period, { channel: channelFilter, station: stationFilter }, Date.now() - startedAt),
      { headers: { "Cache-Control": "no-store" } },
    )
  }

  const { start, end, prevStart, prevEnd } = periodBounds(period)
  const supabase = createServiceRoleClient()

  try {
    const [
      ordersRes,
      prevOrdersRes,
      productsRes,
      ingredientsRes,
      paymentsRes,
      expensesRes,
      tablesRes,
      reservationsRes,
    ] = await Promise.all([
      supabase
        .from("orders")
        .select(
          "id, total, created_at, status, order_type, table_number, order_items(product_id, product_name, quantity, subtotal, station)",
        )
        .gte("created_at", start.toISOString())
        .lte("created_at", end.toISOString())
        .order("created_at", { ascending: true })
        .limit(8000),
      supabase
        .from("orders")
        .select("id, total, status")
        .gte("created_at", prevStart.toISOString())
        .lte("created_at", prevEnd.toISOString())
        .limit(8000),
      supabase
        .from("products")
        .select("id, name, price, stock_quantity, is_available, station, categories(name, slug)")
        .limit(5000),
      supabase.from("ingredients").select("id, stock_quantity, threshold_low").limit(2000),
      supabase
        .from("payments")
        .select("method, amount, status, created_at")
        .gte("created_at", start.toISOString())
        .lte("created_at", end.toISOString())
        .limit(10000),
      supabase
        .from("expenses")
        .select("amount, expense_date")
        .gte("expense_date", start.toISOString().slice(0, 10))
        .lte("expense_date", end.toISOString().slice(0, 10))
        .limit(5000),
      supabase.from("restaurant_tables").select("id, status, is_active").limit(500),
      supabase
        .from("reservations")
        .select("id, status, reservation_date")
        .gte("reservation_date", start.toISOString().slice(0, 10))
        .lte("reservation_date", end.toISOString().slice(0, 10))
        .limit(3000),
    ])

    if (ordersRes.error) {
      console.warn("[api/admin/bi] orders fallback:", ordersRes.error.message)
      return NextResponse.json(
        buildDemoBiPayload(period, { channel: channelFilter, station: stationFilter }, Date.now() - startedAt),
        { headers: { "Cache-Control": "no-store" } },
      )
    }

    type ProductRef = {
      id: string
      name: string
      price: number
      stock_quantity: number
      is_available: boolean
      station: string
      categoryName: string
      categorySlug: string
    }
    const productById = new Map<string, ProductRef>()
    const productByName = new Map<string, ProductRef>()
    let inventoryValue = 0
    let outOfStockCount = 0

    for (const raw of (productsRes.data ?? []) as Array<Record<string, unknown>>) {
      const cat = raw.categories as { name?: string; slug?: string } | null
      const ref: ProductRef = {
        id: String(raw.id ?? ""),
        name: String(raw.name ?? ""),
        price: Math.max(0, Number(raw.price) || 0),
        stock_quantity: Math.max(0, Number(raw.stock_quantity) || 0),
        is_available: raw.is_available !== false,
        station: String(raw.station ?? "KITCHEN").toUpperCase(),
        categoryName: String(cat?.name ?? "Autres"),
        categorySlug: String(cat?.slug ?? "other"),
      }
      if (ref.id) productById.set(ref.id, ref)
      if (ref.name) productByName.set(ref.name.toLowerCase(), ref)
      inventoryValue += ref.price * ref.stock_quantity
      if (ref.stock_quantity === 0 && ref.is_available) outOfStockCount++
    }

    let lowStockCount = 0
    for (const ing of (ingredientsRes.data ?? []) as Array<{
      stock_quantity?: number | string | null
      threshold_low?: number | string | null
    }>) {
      const qty = Number(ing.stock_quantity) || 0
      const th = ing.threshold_low != null ? Number(ing.threshold_low) : 5
      if (qty <= th) lowStockCount++
    }

    type OrderRow = {
      id: string
      total: number | string
      created_at: string
      status?: string | null
      order_type?: string | null
      table_number?: string | number | null
      order_items?: Array<{
        product_id?: string | null
        product_name?: string | null
        quantity?: number | string | null
        subtotal?: number | string | null
        station?: string | null
      }> | null
    }

    const allOrders = (ordersRes.data ?? []) as OrderRow[]
    let cancelledOrders = 0
    let totalOrderItems = 0

    type Bucket = {
      key: string
      label: string
      revenue: number
      orders: number
      quantity: number
      estimatedMargin: number
      category?: string
    }

    const dayMap = new Map<string, Bucket>()
    const hourMap = new Map<number, Bucket>()
    const weekdayMap = new Map<number, Bucket>()
    const categoryMap = new Map<string, Bucket>()
    const productMap = new Map<string, Bucket>()
    const channelMap = new Map<string, Bucket>()
    const stationMap = new Map<string, Bucket>()
    const heatMap = new Map<string, BiHeatmapCell>()

    for (let h = 0; h < 24; h++) {
      hourMap.set(h, {
        key: String(h).padStart(2, "0"),
        label: `${String(h).padStart(2, "0")}h`,
        revenue: 0,
        orders: 0,
        quantity: 0,
        estimatedMargin: 0,
      })
    }
    for (let wd = 0; wd < 7; wd++) {
      weekdayMap.set(wd, {
        key: String(wd),
        label: WEEKDAY_LABELS[wd]!,
        revenue: 0,
        orders: 0,
        quantity: 0,
        estimatedMargin: 0,
      })
      for (let sl = 0; sl < 6; sl++) {
        heatMap.set(`${wd}-${sl}`, {
          weekdayIndex: wd,
          weekdayLabel: WEEKDAY_LABELS[wd]!,
          slotIndex: sl,
          slotLabel: SLOT_LABELS[sl]!,
          orders: 0,
          revenue: 0,
        })
      }
    }

    let totalRevenue = 0
    let totalOrders = 0
    let totalItemsSold = 0
    let totalEstimatedMargin = 0

    for (const o of allOrders) {
      if (isCancelledStatus(o.status)) {
        cancelledOrders++
        continue
      }

      const chan = normalizeChannel(o.order_type, o.table_number)
      if (channelFilter !== "all" && chan.key !== channelFilter) continue

      const items = Array.isArray(o.order_items) ? o.order_items : []
      totalOrderItems += items.length

      // Filtrage optionnel par station au niveau des lignes
      const matchingItems =
        stationFilter === "ALL"
          ? items
          : items.filter((it) => {
              const pRef =
                (it.product_id ? productById.get(String(it.product_id)) : undefined) ??
                (it.product_name ? productByName.get(String(it.product_name).toLowerCase()) : undefined)
              const st = normalizeStation(it.station ?? pRef?.station)
              return st.key === stationFilter
            })

      if (stationFilter !== "ALL" && matchingItems.length === 0) continue

      const orderRevenue =
        stationFilter === "ALL"
          ? Math.max(0, Number(o.total) || 0)
          : matchingItems.reduce((s, it) => s + Math.max(0, Number(it.subtotal) || 0), 0)
      const orderQty = matchingItems.reduce((s, it) => s + Math.max(0, Number(it.quantity) || 1), 0)
      const orderMargin = orderRevenue * 0.65

      totalRevenue += orderRevenue
      totalOrders += 1
      totalItemsSold += orderQty
      totalEstimatedMargin += orderMargin

      const dt = new Date(o.created_at)
      if (!Number.isNaN(dt.getTime())) {
        const dayKey = dt.toISOString().slice(0, 10)
        const daySlot = dayMap.get(dayKey) ?? {
          key: dayKey,
          label: dt.toLocaleDateString("fr-FR", { day: "2-digit", month: "2-digit" }),
          revenue: 0,
          orders: 0,
          quantity: 0,
          estimatedMargin: 0,
        }
        daySlot.revenue += orderRevenue
        daySlot.orders += 1
        daySlot.quantity += orderQty
        daySlot.estimatedMargin += orderMargin
        dayMap.set(dayKey, daySlot)

        const hour = dt.getHours()
        const hSlot = hourMap.get(hour)!
        hSlot.revenue += orderRevenue
        hSlot.orders += 1
        hSlot.quantity += orderQty
        hSlot.estimatedMargin += orderMargin

        const jsDay = dt.getDay()
        const wd = jsDay === 0 ? 6 : jsDay - 1 // Lun=0 .. Dim=6
        const wSlot = weekdayMap.get(wd)!
        wSlot.revenue += orderRevenue
        wSlot.orders += 1
        wSlot.quantity += orderQty
        wSlot.estimatedMargin += orderMargin

        const sl = slotIndexFromHour(hour)
        const hm = heatMap.get(`${wd}-${sl}`)!
        hm.orders += 1
        hm.revenue = round2(hm.revenue + orderRevenue)
      }

      const chSlot = channelMap.get(chan.key) ?? {
        key: chan.key,
        label: chan.label,
        revenue: 0,
        orders: 0,
        quantity: 0,
        estimatedMargin: 0,
      }
      chSlot.revenue += orderRevenue
      chSlot.orders += 1
      chSlot.quantity += orderQty
      chSlot.estimatedMargin += orderMargin
      channelMap.set(chan.key, chSlot)

      const seenStations = new Set<string>()
      const seenCategories = new Set<string>()

      for (const it of matchingItems) {
        const name = String(it.product_name ?? "Article").trim() || "Article"
        const qty = Math.max(1, Number(it.quantity) || 1)
        const pRef =
          (it.product_id ? productById.get(String(it.product_id)) : undefined) ??
          productByName.get(name.toLowerCase())
        const lineRev = Math.max(0, Number(it.subtotal) || (pRef ? pRef.price * qty : 0))
        const st = normalizeStation(it.station ?? pRef?.station)
        const lineMargin = lineRev * st.marginRate

        const stSlot = stationMap.get(st.key) ?? {
          key: st.key,
          label: st.label,
          revenue: 0,
          orders: 0,
          quantity: 0,
          estimatedMargin: 0,
        }
        stSlot.revenue += lineRev
        stSlot.quantity += qty
        stSlot.estimatedMargin += lineMargin
        if (!seenStations.has(st.key)) {
          stSlot.orders += 1
          seenStations.add(st.key)
        }
        stationMap.set(st.key, stSlot)

        const catSlug = pRef?.categorySlug ?? "other"
        const catLabel = pRef?.categoryName ?? "Autres"
        const catSlot = categoryMap.get(catSlug) ?? {
          key: catSlug,
          label: catLabel,
          revenue: 0,
          orders: 0,
          quantity: 0,
          estimatedMargin: 0,
        }
        catSlot.revenue += lineRev
        catSlot.quantity += qty
        catSlot.estimatedMargin += lineMargin
        if (!seenCategories.has(catSlug)) {
          catSlot.orders += 1
          seenCategories.add(catSlug)
        }
        categoryMap.set(catSlug, catSlot)

        const pKey = pRef?.id ?? name.toLowerCase()
        const pSlot = productMap.get(pKey) ?? {
          key: pKey,
          label: pRef?.name ?? name,
          category: catLabel,
          revenue: 0,
          orders: 0,
          quantity: 0,
          estimatedMargin: 0,
        }
        pSlot.revenue += lineRev
        pSlot.quantity += qty
        pSlot.orders += 1
        pSlot.estimatedMargin += lineMargin
        productMap.set(pKey, pSlot)
      }
    }

    // Paiements
    const paymentMap = new Map<string, Bucket>()
    for (const p of (paymentsRes.data ?? []) as Array<{
      method?: string | null
      amount?: number | string | null
      status?: string | null
    }>) {
      if (String(p.status ?? "").toLowerCase() !== "succeeded") continue
      const pm = normalizePaymentMethod(p.method)
      const amt = Math.max(0, Number(p.amount) || 0)
      const slot = paymentMap.get(pm.key) ?? {
        key: pm.key,
        label: pm.label,
        revenue: 0,
        orders: 0,
        quantity: 0,
        estimatedMargin: 0,
      }
      slot.revenue += amt
      slot.orders += 1
      slot.quantity += 1
      slot.estimatedMargin += amt * 0.65
      paymentMap.set(pm.key, slot)
    }

    // Dépenses
    const totalExpenses = round2(
      ((expensesRes.data ?? []) as Array<{ amount?: number | string | null }>).reduce(
        (s, e) => s + Math.max(0, Number(e.amount) || 0),
        0,
      ),
    )

    // Tables
    const activeTablesList = ((tablesRes.data ?? []) as Array<{
      status?: string | null
      is_active?: boolean | null
    }>).filter((t) => t.is_active !== false)
    const totalTablesCount = activeTablesList.length
    const activeTablesCount = activeTablesList.filter((t) => {
      const s = String(t.status ?? "").toLowerCase()
      return s === "occupied" || s === "busy" || s === "occupée" || s === "reserved"
    }).length

    // Comparatif période précédente
    const prevActive = ((prevOrdersRes.data ?? []) as Array<{ total?: number | string; status?: string }>).filter(
      (o) => !isCancelledStatus(o.status),
    )
    const prevRevenue = prevActive.reduce((s, o) => s + Math.max(0, Number(o.total) || 0), 0)
    const prevOrders = prevActive.length
    const prevAvgBasket = prevOrders > 0 ? prevRevenue / prevOrders : 0
    const avgBasket = totalOrders > 0 ? round2(totalRevenue / totalOrders) : 0
    const netMargin = Math.max(0, round2(totalEstimatedMargin - totalExpenses * 0.25))

    const kpis: BiKpiSummary = {
      totalRevenue: round2(totalRevenue),
      revenueDeltaPct: pctDelta(totalRevenue, prevRevenue),
      totalOrders,
      ordersDeltaPct: pctDelta(totalOrders, prevOrders),
      avgBasket,
      avgBasketDeltaPct: pctDelta(avgBasket, prevAvgBasket),
      totalItemsSold: Math.round(totalItemsSold),
      totalExpenses,
      estimatedGrossMargin: netMargin,
      estimatedMarginPct: totalRevenue > 0 ? round2((netMargin / totalRevenue) * 100) : 0,
      cancelledOrders,
      cancellationRatePct:
        totalOrders + cancelledOrders > 0
          ? round2((cancelledOrders / (totalOrders + cancelledOrders)) * 100)
          : 0,
      activeTablesCount,
      totalTablesCount,
      tableOccupancyPct:
        totalTablesCount > 0 ? round2((activeTablesCount / totalTablesCount) * 100) : 0,
      reservationsCount: (reservationsRes.data ?? []).length,
      lowStockCount,
      outOfStockCount,
      inventoryValue: round2(inventoryValue),
    }

    const byDay = finalizeRows(
      [...dayMap.values()].sort((a, b) => a.key.localeCompare(b.key)),
      "key",
    )
    const activeHours = [...hourMap.values()].filter((h) => h.orders > 0)
    const byHour = finalizeRows(
      activeHours.length > 0
        ? [...hourMap.values()].filter((h) => Number(h.key) >= 10 && Number(h.key) <= 23)
        : [...hourMap.values()].filter((h) => Number(h.key) >= 11 && Number(h.key) <= 22),
      "key",
    )
    const byWeekday = finalizeRows([...weekdayMap.values()], "key")
    const byCategory = finalizeRows([...categoryMap.values()], "revenue")
    const byProduct = classifyMenuEngineering(
      finalizeRows([...productMap.values()], "revenue").slice(0, 20),
    )
    const byChannel = finalizeRows([...channelMap.values()], "revenue")
    const byStation = finalizeRows([...stationMap.values()], "revenue")
    const byPaymentMethod = finalizeRows([...paymentMap.values()], "revenue")

    const collectionSources: ErpCollectionSource[] = [
      {
        id: "orders",
        label: "Commandes ERP",
        module: "POS / QR / Serveur",
        table: "orders",
        recordsCollected: allOrders.length,
        status: allOrders.length > 0 ? "live" : "empty",
        purpose: "CA, trafic, canaux, horaires",
      },
      {
        id: "order_items",
        label: "Lignes vendues",
        module: "Production KDS",
        table: "order_items",
        recordsCollected: totalOrderItems,
        status: totalOrderItems > 0 ? "live" : "empty",
        purpose: "Menu Engineering & stations",
      },
      {
        id: "products",
        label: "Catalogue produits",
        module: "Menu Admin",
        table: "products",
        recordsCollected: productById.size,
        status: productById.size > 0 ? "live" : "empty",
        purpose: "Catégories, prix & stocks",
      },
      {
        id: "payments",
        label: "Encaissements",
        module: "Caisse & Stripe",
        table: "payments",
        recordsCollected: (paymentsRes.data ?? []).length,
        status: (paymentsRes.data ?? []).length > 0 ? "live" : "empty",
        purpose: "Modes de paiement & trésorerie",
      },
      {
        id: "expenses",
        label: "Dépenses & sorties",
        module: "Finance",
        table: "expenses",
        recordsCollected: (expensesRes.data ?? []).length,
        status: (expensesRes.data ?? []).length > 0 ? "live" : "empty",
        purpose: "Marge nette & contrôle coûts",
      },
      {
        id: "ingredients",
        label: "Stocks & ingrédients",
        module: "Inventaire",
        table: "ingredients",
        recordsCollected: (ingredientsRes.data ?? []).length,
        status: (ingredientsRes.data ?? []).length > 0 ? "live" : "empty",
        purpose: "Ruptures & réapprovisionnement",
      },
      {
        id: "tables",
        label: "Tables & sessions",
        module: "Plan de salle",
        table: "restaurant_tables",
        recordsCollected: totalTablesCount,
        status: totalTablesCount > 0 ? "live" : "empty",
        purpose: "Taux d'occupation en direct",
      },
      {
        id: "reservations",
        label: "Réservations",
        module: "Accueil & CRM",
        table: "reservations",
        recordsCollected: kpis.reservationsCount,
        status: kpis.reservationsCount > 0 ? "live" : "empty",
        purpose: "Anticipation de charge",
      },
    ]

    const dimensions: Record<BiDimensionId, BiRow[]> = {
      day: byDay,
      hour: byHour,
      weekday: byWeekday,
      category: byCategory,
      product: byProduct,
      channel: byChannel,
      station: byStation,
      paymentMethod: byPaymentMethod,
    }

    const payload: BiPayload = {
      ok: true,
      source: "supabase",
      period,
      generatedAt: new Date().toISOString(),
      queryLatencyMs: Date.now() - startedAt,
      filters: { channel: channelFilter, station: stationFilter },
      kpis,
      collectionSources,
      totalRecordsCollected: collectionSources.reduce((s, c) => s + c.recordsCollected, 0),
      dimensions,
      heatmap: [...heatMap.values()],
      decisions: generateBiDecisions({
        kpis,
        byProduct,
        byCategory,
        byChannel,
        byHour,
        byStation,
      }),
      executiveNarrative: buildExecutiveNarrative({
        period,
        kpis,
        byProduct,
        byChannel,
        byHour,
      }),
    }

    return NextResponse.json(payload, {
      headers: { "Cache-Control": "no-store, no-cache, must-revalidate" },
    })
  } catch (err) {
    console.warn("[api/admin/bi] fallback after error:", err instanceof Error ? err.message : err)
    return NextResponse.json(
      buildDemoBiPayload(period, { channel: channelFilter, station: stationFilter }, Date.now() - startedAt),
      { headers: { "Cache-Control": "no-store" } },
    )
  }
}
