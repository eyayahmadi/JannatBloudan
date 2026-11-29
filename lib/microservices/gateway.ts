import { isApiGatewayEnabled as isApiGatewayEnabledFromPrimary } from "@/lib/microservices/primary-mode"

export { isMicroservicesPrimary, allowMonolithFallback } from "@/lib/microservices/primary-mode"

/** Gateway actif si USE_API_GATEWAY=1 ou mode MICROSERVICES_PRIMARY. */
export function isApiGatewayEnabled(): boolean {
  return isApiGatewayEnabledFromPrimary()
}

export function apiGatewayBaseUrl(): string {
  const url =
    process.env.API_GATEWAY_URL ??
    process.env.NEXT_PUBLIC_API_GATEWAY_URL ??
    "http://127.0.0.1:8080"
  return url.replace(/\/$/, "")
}

export async function fetchFromGateway(path: string, init?: RequestInit): Promise<Response> {
  const base = apiGatewayBaseUrl()
  const target = `${base}${path.startsWith("/") ? path : `/${path}`}`
  return fetch(target, {
    ...init,
    headers: {
      ...(init?.headers ?? {}),
      "x-correlation-id": crypto.randomUUID(),
    },
    cache: "no-store",
  })
}