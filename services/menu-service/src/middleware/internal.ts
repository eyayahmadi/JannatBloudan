import type { FastifyReply, FastifyRequest } from "fastify"
import { env } from "../config/env.js"

export function assertInternal(req: FastifyRequest, reply: FastifyReply): boolean {
  if (!env.internalToken) return true
  const header = req.headers["x-internal-token"]
  if (header === env.internalToken) return true
  reply.code(403).send({ error: "Forbidden" })
  return false
}