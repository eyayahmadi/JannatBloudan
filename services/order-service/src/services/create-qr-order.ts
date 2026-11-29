import type { Pool } from "pg"
import { validateOrderItems, type ValidatedLine } from "../clients/menu-client.js"
import { ensureTableSession, resolveRestaurantTableFromRef } from "../repositories/tables.js"
import { publishOrderEvent } from "../events/rabbitmq.js"

const UUID_RE =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i

export type QrOrderInput = {
  tableRef?: string
  tableId?: number
  items: Array<{
    productId?: string
    slug?: string
    name?: string
    quantity: number
    notes?: string | null
  }>
  total?: number
  orderNumber?: string
  customerName?: string
  notes?: string | null
}

export async function createQrTableOrder(pool: Pool, input: QrOrderInput) {
  const items = input.items ?? []
  if (!items.length) throw new Error("items requis")

  const ref =
    input.tableRef?.trim() ||
    (input.tableId != null && Number.isFinite(input.tableId) ? String(input.tableId) : "")
  if (!ref) throw new Error("tableRef requis")

  const table = await resolveRestaurantTableFromRef(pool, ref)
  if (!table) throw new Error("Table inconnue")

  const validated = await validateOrderItems(
    items.map((it) => ({
      productId: it.productId,
      slug: it.slug,
      quantity: it.quantity,
    })),
  )

  const total =
    typeof input.total === "number"
      ? input.total
      : items.reduce((s, it, i) => s + (validated[i]?.price ?? 0) * it.quantity, 0)

  const orderNumber =
    input.orderNumber?.trim() ||
    `T${table.table_number}-${String(Math.floor(1000 + Math.random() * 9000))}`

  const sessionId = await ensureTableSession(pool, table.id)
  const customerName = input.customerName?.trim() || `Table ${table.table_number}`

  const orderPayload = {
    order_number: orderNumber,
    customer_name: customerName,
    order_type: "qr_self_service",
    source: "qr_self_service",
    table_id: String(table.id),
    table_number: String(table.table_number),
    session_id: sessionId,
    subtotal: String(total),
    total: String(total),
    status: "pending",
    notes: input.notes ?? null,
  }

  const itemPayload = items.map((it, i) => {
    const v = validated[i] as ValidatedLine
    return {
      product_id: v.productId && UUID_RE.test(v.productId) ? v.productId : null,
      product_name: v.name,
      product_name_ar: v.name_ar?.trim() || null,
      quantity: it.quantity,
      unit_price: v.price,
      subtotal: v.price * it.quantity,
      special_instructions: it.notes ?? null,
      options_snapshot: null,
    }
  })

  const { rows } = await pool.query<{ insert_table_order_with_items: Record<string, unknown> }>(
    `SELECT insert_table_order_with_items($1::jsonb, $2::jsonb) AS insert_table_order_with_items`,
    [JSON.stringify(orderPayload), JSON.stringify(itemPayload)],
  )

  const raw = rows[0]?.insert_table_order_with_items
  const bundle =
    raw && typeof raw === "object"
      ? (raw as { order?: Record<string, unknown>; items?: Record<string, unknown>[] })
      : null
  if (!bundle?.order?.id) throw new Error("insert_table_order_with_items failed")

  await pool.query(
    `UPDATE restaurant_tables SET status = 'ORDERING', last_activity = now() WHERE id = $1`,
    [table.id],
  )

  await publishOrderEvent("order.created", {
    orderId: bundle.order.id,
    orderNumber: bundle.order.order_number,
    source: "qr_self_service",
    tableId: table.id,
  })

  return {
    orderId: String(bundle.order.id),
    orderNumber: String(bundle.order.order_number),
    sessionId,
    tableId: table.id,
    tableNumber: table.table_number,
    total,
    status: String(bundle.order.status ?? "pending"),
    items: bundle.items ?? [],
  }
}