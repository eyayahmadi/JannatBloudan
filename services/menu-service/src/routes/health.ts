import type { FastifyPluginAsync } from "fastify"
import { env } from "../config/env.js"
import { checkDb } from "../db/pool.js"

export const healthRoutes: FastifyPluginAsync = async (app) => {
  app.get("/health", async () => {
    const dbOk = await checkDb()
    const body = {
      service: "menu-service",
      version: env.version,
      status: dbOk ? "ok" : "degraded",
      database: dbOk ? "connected" : "disconnected",
      timestamp: new Date().toISOString(),
    }
    return body
  })

  app.get("/ready", async (_req, reply) => {
    const dbOk = await checkDb()
    if (!dbOk) return reply.code(503).send({ ready: false })
    return { ready: true }
  })
}