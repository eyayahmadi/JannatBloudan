import "dotenv/config"
import Fastify from "fastify"
import swagger from "@fastify/swagger"
import swaggerUi from "@fastify/swagger-ui"
import { assertEnv, env } from "./config/env.js"
import { healthRoutes } from "./routes/health.js"
import { orderRoutes } from "./routes/orders.js"
import { startOrderEventsConsumer } from "./events/consumer.js"

assertEnv()

const app = Fastify({ logger: { level: env.logLevel } })

app.addHook("onRequest", async (req) => {
  const incoming = req.headers["x-correlation-id"]
  if (!incoming || typeof incoming !== "string") {
    req.headers["x-correlation-id"] = crypto.randomUUID()
  }
})

await app.register(swagger, {
  openapi: {
    info: { title: "Jannat Order Service", version: env.version },
  },
})
await app.register(swaggerUi, { routePrefix: "/docs" })
await app.register(healthRoutes)
await app.register(orderRoutes)

void startOrderEventsConsumer(app.log).catch((err) => app.log.warn({ err }, "consumer start failed"))

await app.listen({ port: env.port, host: "0.0.0.0" })