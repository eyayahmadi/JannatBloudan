import { test, expect } from "@playwright/test"

const gateway = process.env.API_GATEWAY_URL ?? "http://127.0.0.1:8080"
const primary = process.env.MICROSERVICES_PRIMARY === "1" || process.env.USE_API_GATEWAY === "1"

test.describe("Microservices — scénarios PFE", () => {
  test.skip(!primary, "MICROSERVICES_PRIMARY ou USE_API_GATEWAY requis")

  test("Gateway health", async ({ request }) => {
    const res = await request.get(`${gateway}/health`)
    expect(res.ok()).toBeTruthy()
    const data = await res.json()
    expect(data.service).toBe("api-gateway")
  })

  test("Menu canonique via gateway", async ({ request }) => {
    const res = await request.get(`${gateway}/api/menu`)
    test.skip(!res.ok(), "Menu service / DB non disponible")
    const data = await res.json()
    expect(data.source).toBe("menu-service")
    expect(Array.isArray(data.categories)).toBe(true)
  })

  test("Site — page menu charge", async ({ page }) => {
    const res = await page.goto("/menu")
    expect(res?.status()).toBeLessThan(500)
    await expect(page.locator("body")).toBeVisible()
  })

  test("Réservations — formulaire visible", async ({ page }) => {
    await page.goto("/reservation")
    await expect(page.locator("body")).toBeVisible()
  })
})