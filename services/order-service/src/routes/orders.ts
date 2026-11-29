import type { FastifyPluginAsync } from "fastify"
import { getPool } from "../db/pool.js"
import { validateOrderItems } from "../clients/menu-client.js"
import { publishOrderEvent } from "../events/rabbitmq.js"
import { createQrTableOrder, type QrOrderInput } from "../services/create-qr-order.js"

export const orderRoutes: FastifyPluginAsync = async (app) => {
  app.get("/orders", async (req) => {
    const limit = Math.min(Number((req.query as { limit?: string }).limit ?? 50), 200)
    const { rows } = await getPool().query(
      `SELECT id, order_number, status, total, table_number, source, created_at
       FROM orders
       ORDER BY created_at DESC NULLS LAST
       LIMIT $1`,
      [limit],
    )
    return { orders: rows }
  })

  app.get<{ Params: { id: string } }>("/orders/:id", async (req, reply) => {
    const { rows } = await getPool().query(`SELECT * FROM orders WHERE id = $1::uuid`, [req.params.id])
    if (!rows[0]) return reply.code(404).send({ error: "Order not found" })
    const { rows: items } = await getPool().query(
      `SELECT * FROM order_items WHERE order_id = $1::uuid ORDER BY created_at`,
      [req.params.id],
    )
    return { order: rows[0], items }
  })

  app.post<{ Body: QrOrderInput }>("/orders/qr", async (req, reply) => {
    try {
      const result = await createQrTableOrder(getPool(), req.body ?? {})
      return reply.code(201).send({
        order: {
          id: result.orderId,
          order_number: result.orderNumber,
          table_number: result.tableNumber,
          order_type: "qr_self_service",
          status: result.status,
          items: result.items,
          total: result.total,
          session_id: result.sessionId,
          source: "order-service",
        },
      })
    } catch (e) {
      const msg = e instanceof Error ? e.message : "Erreur commande"
      const code = msg.includes("indisponible") || msg.includes("Unknown") ? 400 : 500
      return reply.code(code).send({ error: msg })
    }
  })

  app.get<{ Params: { station: string } }>("/stations/:station/orders", async (req) => {
    const station = req.params.station
    const { rows } = await getPool().query(
      `SELECT o.id, o.order_number, o.status, o.table_number, o.created_at,
        COALESCE(
          json_agg(
            json_build_object(
              'id', oi.id, 'product_name', oi.product_name, 'quantity', oi.quantity,
              'station', oi.station, 'station_status', oi.station_status
            )
          ) FILTER (WHERE oi.id IS NOT NULL),
          '[]'::json
        ) AS items
       FROM orders o
       LEFT JOIN order_items oi ON oi.order_id = o.id
       WHERE o.status NOT IN ('completed', 'cancelled')
         AND EXISTS (
           SELECT 1 FROM order_items x
           WHERE x.order_id = o.id AND lower(COALESCE(x.station, 'kitchen')) = lower($1)
         )
       GROUP BY o.id
       ORDER BY o.created_at DESC
       LIMIT 100`,
      [station],
    )
    return { station, orders: rows }
  })

  const VALID_ORDER_STATUSES = new Set([
    "pending",
    "received",
    "preparing",
    "ready",
    "delivering",
    "completed",
    "cancelled",
  ])

  app.patch<{ Params: { id: string }; Body: { status?: string } }>("/orders/:id/status", async (req, reply) => {
    const status = req.body?.status?.trim().toLowerCase()
    if (!status || !VALID_ORDER_STATUSES.has(status)) {
      return reply.code(400).send({ error: "Invalid or missing status" })
    }
    const { rows } = await getPool().query(
      `UPDATE orders SET status = $2, updated_at = now() WHERE id = $1::uuid RETURNING *`,
      [req.params.id, status],
    )
    if (!rows[0]) return reply.code(404).send({ error: "Not found" })
    await publishOrderEvent("order.status_changed", { orderId: req.params.id, status })
    return { order: rows[0] }
  })

  app.get("/tables", async () => {
    const { rows } = await getPool().query(
      `SELECT id, table_number, zone, capacity, status FROM restaurant_tables ORDER BY table_number`,
    )
    return { tables: rows }
  })

  app.post<{
    Body: {
      items: Array<{ productId: string; quantity: number; notes?: string }>
      tableId?: string
      tableNumber?: string
      source?: string
      customerName?: string
    }
  }>("/orders", async (req, reply) => {
    const body = req.body ?? {}
    const lines = body.items ?? []
    if (!lines.length) return reply.code(400).send({ error: "items required" })

    let validated
    try {
      validated = await validateOrderItems(lines.map((l) => ({ productId: l.productId, quantity: l.quantity })))
    } catch (e) {
      return reply.code(400).send({ error: e instanceof Error ? e.message : "validation failed" })
    }

    const total = lines.reduce((sum, line, i) => {
      const v = validated[i]
      return sum + (v?.price ?? 0) * line.quantity
    }, 0)

    const orderNumber = `MS-${Date.now().toString(36).toUpperCase()}`
    const pool = getPool()
    const client = await pool.connect()
    try {
      await client.query("BEGIN")
      const { rows: orderRows } = await client.query(
        `INSERT INTO orders (
          order_number, customer_name, order_type, source, table_id, table_number,
          subtotal, total, status
        ) VALUES ($1, $2, $3, $4, $5, $6, $7, $7, 'pending')
        RETURNING id, order_number, status, total`,
        [
          orderNumber,
          body.customerName ?? "Guest",
          body.source ?? "microservice",
          body.source ?? "microservice",
          body.tableId ?? null,
          body.tableNumber ?? null,
          String(total),
        ],
      )
      const order = orderRows[0] as { id: string; order_number: string; status: string; total: string }

      for (let i = 0; i < lines.length; i++) {
        const line = lines[i]
        const v = validated[i]
        const subtotal = v.price * line.quantity
        await client.query(
          `INSERT INTO order_items (
            order_id, product_id, product_name, quantity, unit_price, subtotal, special_instructions
          ) VALUES ($1::uuid, $2::uuid, $3, $4, $5, $6, $7)`,
          [order.id, v.productId, v.name, line.quantity, v.price, subtotal, line.notes ?? null],
        )
      }
      await client.query("COMMIT")

      await publishOrderEvent("order.created", {
        orderId: order.id,
        orderNumber: order.order_number,
        total: order.total,
        source: body.source ?? "microservice",
      })

      return reply.code(201).send({ order, items: validated })
    } catch (e) {
      await client.query("ROLLBACK")
      app.log.error(e)
      return reply.code(500).send({ error: e instanceof Error ? e.message : "insert failed" })
    } finally {
      client.release()
    }
  })
}