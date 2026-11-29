import type { FastifyPluginAsync } from "fastify"
import { env } from "../config/env.js"
import { checkDb } from "../db/pool.js"

export const healthRoutes: FastifyPluginAsync = async (app) => {
  app.get("/health", async () => ({
    service: "order-service",
    version: env.version,
    status: "ok",
    timestamp: new Date().toISOString(),
  }))

  app.get("/ready", async (_req, reply) => {
    const db = await checkDb()
    if (!db) return reply.code(503).send({ ready: false, database: "down" })
    return { ready: true, database: "ok" }
  })
}