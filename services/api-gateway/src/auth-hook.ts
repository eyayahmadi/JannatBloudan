import type { FastifyReply, FastifyRequest } from "fastify"

const authUrl = () => (process.env.AUTH_SERVICE_URL ?? "http://127.0.0.1:3001").replace(/\/$/, "")

/** Routes réservées au staff (catalogue admin, profil). */
const PROTECTED_PREFIXES = ["/api/admin", "/api/users"]

function trustBff(req: import("fastify").FastifyRequest): boolean {
  const expected = process.env.BFF_SERVICE_TOKEN ?? process.env.INTERNAL_SERVICE_TOKEN
  if (!expected) return false
  const got = req.headers["x-bff-token"]
  return typeof got === "string" && got === expected
}

export async function requireAuthIfNeeded(req: FastifyRequest, reply: FastifyReply) {
  const url = req.url.split("?")[0]
  const needsAuth = PROTECTED_PREFIXES.some((p) => url === p || url.startsWith(`${p}/`))
  if (!needsAuth) return
  if (trustBff(req)) return

  const authorization = req.headers.authorization
  if (!authorization) {
    return reply.code(401).send({ error: "Authorization required" })
  }

  let res: Response
  try {
    res = await fetch(`${authUrl()}/auth/verify`, {
      method: "POST",
      headers: { authorization, "content-type": "application/json" },
      signal: AbortSignal.timeout(5000),
    })
  } catch {
    return reply.code(503).send({ error: "Auth service unavailable" })
  }
  if (!res.ok) return reply.code(401).send({ error: "Invalid token" })
  const data = (await res.json()) as { user?: { sub?: string; role?: string } }
  req.headers["x-user-id"] = data.user?.sub ?? ""
  req.headers["x-user-role"] = data.user?.role ?? ""
}