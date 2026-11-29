import Fastify from "fastify"
import swagger from "@fastify/swagger"
import swaggerUi from "@fastify/swagger-ui"
import { assertEnv, env } from "./config/env.js"
import { getPool } from "./db/pool.js"
import { healthRoutes } from "./routes/health.js"
import { menuRoutes } from "./routes/menu.js"

assertEnv()
if (process.env.NODE_ENV === "production" && !env.internalToken) {
  console.warn("[menu-service] WARNING: INTERNAL_SERVICE_TOKEN not set — /internal/* is open")
}

const app = Fastify({
  logger: { level: env.logLevel },
})

app.addHook("onRequest", async (req, _reply) => {
  const incoming = req.headers["x-correlation-id"]
  const correlationId =
    typeof incoming === "string" && incoming.trim()
      ? incoming.trim()
      : crypto.randomUUID()
  req.headers["x-correlation-id"] = correlationId
})

await app.register(swagger, {
  openapi: {
    info: {
      title: "Jannat Menu Service",
      version: env.version,
      description: "Canonical restaurant catalog (categories, products, live menu).",
    },
  },
})
await app.register(swaggerUi, { routePrefix: "/docs" })
await app.register(healthRoutes)
await app.register(menuRoutes)

try {
  await getPool().query("SELECT 1")
} catch (err) {
  app.log.warn({ err }, "Database not reachable at startup — /ready will fail until DB is up")
}

await app.listen({ port: env.port, host: "0.0.0.0" })
app.log.info(`menu-service listening on ${env.port}`)