import "dotenv/config"
import Fastify from "fastify"
import swagger from "@fastify/swagger"
import swaggerUi from "@fastify/swagger-ui"
import pg from "pg"
import { verifyBearer } from "./middleware/jwt.js"

const port = Number(process.env.PORT ?? 3001)
const version = process.env.SERVICE_VERSION ?? "1.0.0"
const dbUrl = process.env.DATABASE_URL ?? ""
const pool = dbUrl ? new pg.Pool({ connectionString: dbUrl, max: 5 }) : null

const app = Fastify({ logger: { level: process.env.LOG_LEVEL ?? "info" } })

await app.register(swagger, {
  openapi: {
    info: {
      title: "Jannat Auth Service",
      version,
      description: "Supabase Auth integration, JWT validation, roles.",
    },
  },
})
await app.register(swaggerUi, { routePrefix: "/docs" })

app.get("/health", async () => ({
  service: "auth-service",
  version,
  status: "ok",
  timestamp: new Date().toISOString(),
}))

app.get("/ready", async (_req, reply) => {
  if (!pool) return { ready: true, database: "skipped" }
  try {
    await pool.query("SELECT 1")
    return { ready: true, database: "ok" }
  } catch {
    return reply.code(503).send({ ready: false, database: "down" })
  }
})

const ROLES = ["Admin", "Manager", "Waiter", "Cashier", "Kitchen", "Bar", "Shisha", "Customer"] as const

app.get("/roles", async () => ({ roles: ROLES }))

app.get<{ Params: { id: string } }>("/users/:id", async (req, reply) => {
  const caller = await verifyBearer(req.headers.authorization)
  if (!caller) return reply.code(401).send({ error: "Unauthorized" })
  const callerRole = String((caller as { role?: string }).role ?? "").toLowerCase()
  const isPrivileged = callerRole === "admin" || callerRole === "manager" || callerRole === "staff"
  if (!isPrivileged && caller.sub !== req.params.id) {
    return reply.code(403).send({ error: "Forbidden" })
  }
  if (!pool) return reply.code(503).send({ error: "DATABASE_URL missing" })
  const { rows } = await pool.query(
    `SELECT id, email, role, first_name, last_name, phone, created_at FROM profiles WHERE id = $1::uuid LIMIT 1`,
    [req.params.id],
  )
  if (!rows[0]) return reply.code(404).send({ error: "Not found" })
  return { profile: rows[0] }
})

app.get("/users/me", async (req, reply) => {
  const user = await verifyBearer(req.headers.authorization)
  if (!user) return reply.code(401).send({ error: "Unauthorized" })
  return { user }
})

app.post("/auth/verify", async (req, reply) => {
  const user = await verifyBearer(req.headers.authorization)
  if (!user) return reply.code(401).send({ valid: false })
  return { valid: true, user }
})

await app.listen({ port, host: "0.0.0.0" })