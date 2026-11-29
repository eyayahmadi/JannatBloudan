import "server-only"

import { apiGatewayBaseUrl, isApiGatewayEnabled } from "@/lib/microservices/gateway"

export async function postQrOrderViaGateway(body: unknown): Promise<{ response: Response; data: unknown }> {
  const res = await fetch(`${apiGatewayBaseUrl()}/api/orders/qr`, {
    method: "POST",
    headers: {
      "content-type": "application/json",
      "x-correlation-id": crypto.randomUUID(),
    },
    body: JSON.stringify(body),
    cache: "no-store",
  })
  const data = await res.json().catch(() => ({}))
  return { response: res, data }
}

export function shouldUseOrderGateway(): boolean {
  return isApiGatewayEnabled()
}