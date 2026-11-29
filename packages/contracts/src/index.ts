/** Shared API contracts between microservices (no database access). */

export const SERVICE_NAMES = {
  gateway: "api-gateway",
  auth: "auth-service",
  menu: "menu-service",
  order: "order-service",
  reservation: "reservation-service",
} as const

export type HealthResponse = {
  service: string
  version: string
  status: "ok" | "degraded" | "down"
  database?: "connected" | "disconnected"
  timestamp: string
}

export type CorrelationHeaders = {
  "x-correlation-id": string
}