import "dotenv/config"
import Fastify from "fastify"
import cors from "@fastify/cors"
import rateLimit from "@fastify/rate-limit"
import swagger from "@fastify/swagger"
import swaggerUi from "@fastify/swagger-ui"
import { forwardRequest, toUpstreamPath } from "./proxy.js"
import { requireAuthIfNeeded } from "./auth-hook.js"

const port = Number(process.env.PORT ?? 8080)
const version = process.env.SERVICE_VERSION ?? "1.0.0"

const authUrl = process.env.AUTH_SERVICE_URL ?? "http://127.0.0.1:3001"
const menuUrl = process.env.MENU_SERVICE_URL ?? "http://127.0.0.1:3002"
const orderUrl = process.env.ORDER_SERVICE_URL ?? "http://127.0.0.1:3003"
const reservationUrl = process.env.RESERVATION_SERVICE_URL ?? "http://127.0.0.1:3004"

const app = Fastify({ logger: { level: process.env.LOG_LEVEL ?? "info" } })

await app.register(cors, {
  origin: process.env.CORS_ORIGIN?.split(",").map((s) => s.trim()) ?? true,
})
await app.register(rateLimit, { max: 300, timeWindow: "1 minute" })
await app.register(swagger, {
  openapi: {
    info: { title: "Jannat API Gateway", version, description: "Routes publiques vers les microservices." },
  },
})
await app.register(swaggerUi, { routePrefix: "/docs" })

app.addHook("preHandler", async (req, reply) => {
  await requireAuthIfNeeded(req, reply)
})

app.addContentTypeParser("application/json", { parseAs: "string" }, (_req, body, done) => {
  try {
    done(null, body ? JSON.parse(body as string) : {})
  } catch (e) {
    done(e as Error, undefined)
  }
})

app.get("/health", async () => ({
  service: "api-gateway",
  version,
  status: "ok",
  upstream: { authUrl, menuUrl, orderUrl, reservationUrl },
  timestamp: new Date().toISOString(),
}))

async function probeUpstream(url: string): Promise<"up" | "down"> {
  try {
    const res = await fetch(`${url.replace(/\/$/, "")}/health`, {
      signal: AbortSignal.timeout(1500),
    })
    return res.ok ? "up" : "down"
  } catch {
    return "down"
  }
}

app.get("/ready", async (_req, reply) => {
  const [auth, menu, order, reservation] = await Promise.all([
    probeUpstream(authUrl),
    probeUpstream(menuUrl),
    probeUpstream(orderUrl),
    probeUpstream(reservationUrl),
  ])
  const services = { auth, menu, order, reservation }
  const upCount = Object.values(services).filter((s) => s === "up").length
  const ready = upCount > 0
  reply.code(ready ? 200 : 503)
  return {
    ready,
    degraded: upCount > 0 && upCount < 4,
    services,
    timestamp: new Date().toISOString(),
  }
})

function proxyMenu(publicPrefix: string, upstreamRoot: string) {
  const handler = async (req: Parameters<typeof forwardRequest>[0], reply: Parameters<typeof forwardRequest>[1]) => {
    const path = toUpstreamPath(publicPrefix, upstreamRoot, req.url)
    return forwardRequest(req, reply, menuUrl, path)
  }
  app.all(publicPrefix, handler)
  app.all(`${publicPrefix}/*`, handler)
}

proxyMenu("/api/menu", "/menu")
proxyMenu("/api/categories", "/categories")
proxyMenu("/api/products", "/products")

app.all("/api/admin/catalog", async (req, reply) => {
  return forwardRequest(req, reply, menuUrl, "/admin/catalog")
})
app.all("/api/admin/catalog/*", async (req, reply) => {
  const path = toUpstreamPath("/api/admin/catalog", "/admin/catalog", req.url)
  return forwardRequest(req, reply, menuUrl, path)
})

function proxyOrder(publicPrefix: string, upstreamRoot: string) {
  const handler = async (req: Parameters<typeof forwardRequest>[0], reply: Parameters<typeof forwardRequest>[1]) => {
    const path = toUpstreamPath(publicPrefix, upstreamRoot, req.url)
    return forwardRequest(req, reply, orderUrl, path)
  }
  app.all(publicPrefix, handler)
  app.all(`${publicPrefix}/*`, handler)
}

proxyOrder("/api/orders", "/orders")
proxyOrder("/api/tables", "/tables")
proxyOrder("/api/stations", "/stations")

function proxyReservation() {
  const handler = async (req: Parameters<typeof forwardRequest>[0], reply: Parameters<typeof forwardRequest>[1]) => {
    const path = toUpstreamPath("/api/reservations", "/reservations", req.url)
    return forwardRequest(req, reply, reservationUrl, path)
  }
  app.all("/api/reservations", handler)
  app.all("/api/reservations/*", handler)
}

proxyReservation()

function proxyAuth(publicPrefix: string, upstreamRoot: string) {
  const handler = async (req: Parameters<typeof forwardRequest>[0], reply: Parameters<typeof forwardRequest>[1]) => {
    const path = toUpstreamPath(publicPrefix, upstreamRoot, req.url)
    return forwardRequest(req, reply, authUrl, path)
  }
  app.all(publicPrefix, handler)
  app.all(`${publicPrefix}/*`, handler)
}

proxyAuth("/api/auth", "/auth")
proxyAuth("/api/users", "/users")

await app.listen({ port, host: "0.0.0.0" })