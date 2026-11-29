import type { FastifyReply, FastifyRequest } from "fastify"
import { request as undiciRequest } from "undici"

/** Map public `/api/...` paths to upstream service paths. */
export function toUpstreamPath(publicPrefix: string, upstreamRoot: string, rawUrl: string): string {
  const qIndex = rawUrl.indexOf("?")
  const pathname = qIndex === -1 ? rawUrl : rawUrl.slice(0, qIndex)
  const query = qIndex === -1 ? "" : rawUrl.slice(qIndex)
  const suffix = pathname === publicPrefix ? "" : pathname.slice(publicPrefix.length)
  return `${upstreamRoot}${suffix}${query}`
}

export async function forwardRequest(req: FastifyRequest, reply: FastifyReply, upstreamBase: string, upstreamPath: string) {
  const url = `${upstreamBase.replace(/\/$/, "")}${upstreamPath}`
  const headers: Record<string, string> = {}
  for (const [k, v] of Object.entries(req.headers)) {
    if (v == null || k === "host" || k === "content-length") continue
    headers[k] = Array.isArray(v) ? v.join(", ") : String(v)
  }
  if (!headers["x-correlation-id"]) {
    headers["x-correlation-id"] = crypto.randomUUID()
  }

  const hasBody = req.method !== "GET" && req.method !== "HEAD"
  try {
    const res = await undiciRequest(url, {
      method: req.method,
      headers: {
        ...headers,
        ...(hasBody ? { "content-type": "application/json" } : {}),
      },
      body: hasBody ? JSON.stringify(req.body ?? {}) : undefined,
      headersTimeout: 15000,
      bodyTimeout: 30000,
    })

    const text = await res.body.text()
    reply.code(res.statusCode)
    const ct = res.headers["content-type"]
    if (ct) reply.header("content-type", ct)
    reply.header("x-correlation-id", headers["x-correlation-id"])
    try {
      return JSON.parse(text)
    } catch {
      return text
    }
  } catch (err) {
    req.log.error({ err, upstreamBase, upstreamPath }, "Upstream microservice unreachable")
    reply.code(503)
    reply.header("x-correlation-id", headers["x-correlation-id"])
    return {
      error: "Upstream service unavailable",
      code: "UPSTREAM_UNAVAILABLE",
      correlationId: headers["x-correlation-id"],
    }
  }
}