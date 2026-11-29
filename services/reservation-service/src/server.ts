import "dotenv/config"
import Fastify from "fastify"
import swagger from "@fastify/swagger"
import swaggerUi from "@fastify/swagger-ui"
import pg from "pg"

const port = Number(process.env.PORT ?? 3004)
const version = process.env.SERVICE_VERSION ?? "1.0.0"
const databaseUrl = process.env.DATABASE_URL ?? ""
const pool = databaseUrl ? new pg.Pool({ connectionString: databaseUrl, max: 5 }) : null

const VALID_RESERVATION_STATUSES = new Set([
  "pending",
  "confirmed",
  "seated",
  "completed",
  "cancelled",
  "rejected",
])

const app = Fastify({ logger: { level: process.env.LOG_LEVEL ?? "info" } })

app.addHook("onRequest", async (req) => {
  const incoming = req.headers["x-correlation-id"]
  if (!incoming || typeof incoming !== "string") {
    req.headers["x-correlation-id"] = crypto.randomUUID()
  }
})

await app.register(swagger, {
  openapi: { info: { title: "Jannat Reservation Service", version } },
})
await app.register(swaggerUi, { routePrefix: "/docs" })

app.get("/health", async () => ({
  service: "reservation-service",
  version,
  status: "ok",
  timestamp: new Date().toISOString(),
}))

app.get("/ready", async (_req, reply) => {
  if (!pool) return reply.code(503).send({ ready: false, database: "unconfigured" })
  try {
    await pool.query("SELECT 1")
    return { ready: true, database: "ok" }
  } catch {
    return reply.code(503).send({ ready: false, database: "down" })
  }
})

app.get("/reservations", async (_req, reply) => {
  if (!pool) return reply.code(503).send({ error: "DATABASE_URL missing" })
  const { rows } = await pool.query(
    `SELECT id, reservation_date, reservation_time, number_of_guests, guest_name, guest_email, guest_phone, special_requests, status
     FROM table_reservations
     ORDER BY reservation_date DESC, reservation_time DESC
     LIMIT 200`,
  )
  return { reservations: rows }
})

app.get<{ Params: { id: string } }>("/reservations/:id", async (req, reply) => {
  if (!pool) return reply.code(503).send({ error: "DATABASE_URL missing" })
  const { rows } = await pool.query(`SELECT * FROM table_reservations WHERE id = $1::uuid`, [req.params.id])
  if (!rows[0]) return reply.code(404).send({ error: "Not found" })
  return { reservation: rows[0] }
})

app.get("/reservations/availability", async (req, reply) => {
  const date = (req.query as { date?: string }).date
  if (!date) return { date: null, slots: [] }
  if (!pool) return reply.code(503).send({ error: "DATABASE_URL missing" })
  const { rows } = await pool.query(
    `SELECT reservation_time, SUM(number_of_guests)::int AS guests
     FROM table_reservations
     WHERE reservation_date = $1::date AND status NOT IN ('cancelled', 'rejected')
     GROUP BY reservation_time
     ORDER BY reservation_time`,
    [date],
  )
  return { date, slots: rows }
})

app.post<{
  Body: {
    date: string
    time: string
    guests: number
    name: string
    email: string
    phone: string
    specialRequest?: string
  }
}>("/reservations", async (req, reply) => {
  const p = req.body ?? {}
  for (const f of ["date", "time", "guests", "name", "email", "phone"] as const) {
    if (p[f] == null || p[f] === "") return reply.code(400).send({ error: `Missing ${f}` })
  }
  const guestsNum = Number(p.guests)
  if (!Number.isFinite(guestsNum) || guestsNum < 1 || guestsNum > 50) {
    return reply.code(400).send({ error: "guests must be between 1 and 50" })
  }
  if (!pool) return reply.code(503).send({ error: "DATABASE_URL missing" })

  const conflict = await pool.query(
    `SELECT id FROM table_reservations
     WHERE reservation_date = $1::date AND reservation_time = $2::time
       AND status NOT IN ('cancelled', 'rejected')
     LIMIT 1`,
    [p.date, p.time],
  )
  if (conflict.rows.length > 0) {
    return reply.code(409).send({ error: "Slot conflict" })
  }

  const { rows } = await pool.query(
    `INSERT INTO table_reservations (
      reservation_date, reservation_time, number_of_guests,
      guest_name, guest_email, guest_phone, special_requests, status
    ) VALUES ($1::date, $2::time, $3, $4, $5, $6, $7, 'pending')
    RETURNING *`,
    [p.date, p.time, guestsNum, p.name, p.email, p.phone, p.specialRequest ?? null],
  )
  return reply.code(201).send({ reservation: rows[0] })
})

app.patch<{ Params: { id: string }; Body: { status?: string } }>("/reservations/:id", async (req, reply) => {
  const status = req.body?.status?.trim().toLowerCase()
  if (!status || !VALID_RESERVATION_STATUSES.has(status)) {
    return reply.code(400).send({ error: "Invalid or missing status" })
  }
  if (!pool) return reply.code(503).send({ error: "DATABASE_URL missing" })
  const { rows } = await pool.query(
    `UPDATE table_reservations SET status = $2 WHERE id = $1::uuid RETURNING *`,
    [req.params.id, status],
  )
  if (!rows[0]) return reply.code(404).send({ error: "Not found" })
  return { reservation: rows[0] }
})

await app.listen({ port, host: "0.0.0.0" })