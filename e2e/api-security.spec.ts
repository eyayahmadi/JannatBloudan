import { test, expect } from "@playwright/test"

/**
 * Tests E2E de sécurité API :
 * Sans session authentifiée, les endpoints sensibles doivent rejeter la requête (401).
 */
const PROTECTED_GET_ENDPOINTS = [
  "/api/admin/staff",
  "/api/expenses",
  "/api/expenses/summary",
  "/api/stock/alerts",
  "/api/settings",
  "/api/pos/daily-summary",
  "/api/agents/stats",
  "/api/ai/coordinator",
]

for (const endpoint of PROTECTED_GET_ENDPOINTS) {
  test(`sécurité API : GET ${endpoint} sans session → 401`, async ({ request }) => {
    const res = await request.get(endpoint)
    expect(res.status(), endpoint).toBe(401)
  })
}

test("sécurité API : POST /api/stock/adjust sans session → 401", async ({ request }) => {
  const res = await request.post("/api/stock/adjust", {
    data: { ingredientId: "test", adjustment: 10 },
  })
  expect(res.status()).toBe(401)
})

test("sécurité API : PATCH /api/settings sans session → 401", async ({ request }) => {
  const res = await request.patch("/api/settings", {
    data: { key: "restaurant.tva_rate", value: 0 },
  })
  expect(res.status()).toBe(401)
})

test("sécurité API : DELETE /api/invoices/fake-id sans session → 401", async ({ request }) => {
  const res = await request.delete("/api/invoices/fake-id")
  expect(res.status()).toBe(401)
})

test("sécurité API : POST /api/chatbot role=admin sans session → 401", async ({ request }) => {
  const res = await request.post("/api/chatbot", {
    data: { message: "Synthèse CA", role: "admin" },
  })
  expect(res.status()).toBe(401)
})

test("fonctionnel IA : POST /api/chatbot role=client répond avec quickActions", async ({ request }) => {
  const res = await request.post("/api/chatbot", {
    data: { message: "Quels sont vos horaires et votre adresse ?", role: "client" },
  })
  expect(res.status()).toBe(200)
  const json = await res.json()
  expect(typeof json.reply).toBe("string")
  expect(json.reply.length).toBeGreaterThan(10)
  expect(Array.isArray(json.quickActions)).toBe(true)
})

test("sécurité HTTP : en-têtes défensifs présents sur la page d'accueil", async ({ request }) => {
  const res = await request.get("/")
  expect(res.status()).toBeLessThan(500)
  const headers = res.headers()
  expect(headers["x-frame-options"]).toBe("SAMEORIGIN")
  expect(headers["x-content-type-options"]).toBe("nosniff")
  expect(headers["referrer-policy"]).toBe("strict-origin-when-cross-origin")
})
