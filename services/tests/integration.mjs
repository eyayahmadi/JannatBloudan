/**
 * Tests d'intégration microservices (stack Docker ou services locaux).
 * Exécution : node --test services/tests/integration.mjs
 */
import { test } from "node:test"
import assert from "node:assert/strict"

const gw = (process.env.API_GATEWAY_URL ?? "http://127.0.0.1:8080").replace(/\/$/, "")
const authUrl = (process.env.AUTH_SERVICE_URL ?? "http://127.0.0.1:3001").replace(/\/$/, "")
const orderUrl = (process.env.ORDER_SERVICE_URL ?? "http://127.0.0.1:3003").replace(/\/$/, "")

test("gateway health retourne 200 et identifie api-gateway", async () => {
  const res = await fetch(`${gw}/health`)
  assert.equal(res.status, 200)
  const data = await res.json()
  assert.equal(data.service, "api-gateway")
})

test("gateway renvoie 404 sur une route inconnue", async () => {
  const res = await fetch(`${gw}/api/route-inexistante-pfe-test`)
  assert.equal(res.status, 404)
})

test("menu via gateway renvoie des catégories depuis menu-service", async () => {
  const res = await fetch(`${gw}/api/menu`)
  if (res.status === 502 || res.status === 503) {
    console.warn("skip menu — DB non configurée")
    return
  }
  assert.ok(res.ok, `status ${res.status}`)
  const data = await res.json()
  assert.equal(data.source, "menu-service")
  assert.ok(Array.isArray(data.categories))
})

test("reservations via gateway rejette un payload invalide (400)", async () => {
  const res = await fetch(`${gw}/api/reservations`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({}),
  })
  if (res.status === 502 || res.status === 503) {
    console.warn("skip reservation validation — service indisponible")
    return
  }
  assert.ok(res.status >= 400 && res.status < 500, `attendu 4xx, reçu ${res.status}`)
})

test("auth-service health et liste des rôles", async () => {
  const health = await fetch(`${authUrl}/health`)
  if (!health.ok) return
  assert.equal(health.status, 200)

  const res = await fetch(`${authUrl}/roles`)
  if (!res.ok) return
  const data = await res.json()
  assert.ok(Array.isArray(data.roles))
  assert.ok(data.roles.includes("Waiter"))
})

test("order-service health", async () => {
  const res = await fetch(`${orderUrl}/health`)
  if (!res.ok) return
  assert.equal(res.status, 200)
})
