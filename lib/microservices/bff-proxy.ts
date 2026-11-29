import "server-only"

import { NextResponse } from "next/server"
import { apiGatewayBaseUrl, isApiGatewayEnabled } from "@/lib/microservices/gateway"

type ProxyInit = {
  method?: string
  body?: unknown
  headers?: Record<string, string>
}

/** BFF : transmet une requête API Next vers le gateway (mode microservices). */
export async function proxyBusinessApi(
  gatewayPath: string,
  init: ProxyInit = {},
): Promise<NextResponse | null> {
  if (!isApiGatewayEnabled()) return null
  const method = init.method ?? "GET"
  const url = `${apiGatewayBaseUrl()}${gatewayPath.startsWith("/") ? gatewayPath : `/${gatewayPath}`}`
  const headers: Record<string, string> = {
    ...(init.headers ?? {}),
    "x-correlation-id": crypto.randomUUID(),
  }
  if (init.body != null) headers["content-type"] = "application/json"

  const bffToken = process.env.BFF_SERVICE_TOKEN ?? process.env.INTERNAL_SERVICE_TOKEN
  if (bffToken) headers["x-bff-token"] = bffToken

  try {
    const res = await fetch(url, {
      method,
      headers,
      body: init.body != null ? JSON.stringify(init.body) : undefined,
      cache: "no-store",
      signal: AbortSignal.timeout(20000),
    })
    const text = await res.text()
    let json: unknown = text
    try {
      json = JSON.parse(text)
    } catch {
      /* raw */
    }
    return NextResponse.json(json, { status: res.status })
  } catch (e) {
    return NextResponse.json(
      { error: e instanceof Error ? e.message : "Gateway unavailable" },
      { status: 502 },
    )
  }
}