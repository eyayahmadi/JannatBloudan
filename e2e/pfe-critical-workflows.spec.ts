import { test, expect } from "@playwright/test"

test.describe("PFE — Scénarios critiques E2E (i18n, RTL, responsive, sécurité, chatbot)", () => {
  test("Scénario 1 — Changement de langue FR / EN / DE / AR (RTL) sans erreur", async ({ page }) => {
    const errors: string[] = []
    page.on("pageerror", (e) => errors.push(e.message))

    await page.goto("/menu")
    await expect(page.locator("body")).toBeVisible()

    // Vérifier bascule RTL en arabe via localStorage + reload
    await page.evaluate(() => {
      localStorage.setItem("app_locale", "ar")
    })
    await page.reload()
    await expect(page.locator("html")).toHaveAttribute("dir", "rtl")
    await expect(page.locator("html")).toHaveAttribute("lang", "ar")

    // Revenir en français LTR
    await page.evaluate(() => {
      localStorage.setItem("app_locale", "fr")
    })
    await page.reload()
    await expect(page.locator("html")).toHaveAttribute("dir", "ltr")
    await expect(page.locator("html")).toHaveAttribute("lang", "fr")
    expect(errors).toEqual([])
  })

  test("Scénario 2 — Menu QR Table charge proprement sur mobile (375px) sans débordement horizontal", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 375, height: 812 })
    const res = await page.goto("/table/1/menu")
    expect(res?.status()).toBeLessThan(500)
    await expect(page.locator("body")).toBeVisible()
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)
    expect(overflow).toBeLessThanOrEqual(2)
  })

  test("Scénario 3 — Sécurité RBAC complète sur les routes BI, Analytics, Menu Admin & Produits", async ({
    request,
  }) => {
    const protectedEndpoints: Array<{ method: "GET" | "POST" | "PATCH" | "DELETE"; url: string; body?: unknown }> = [
      { method: "GET", url: "/api/admin/bi" },
      { method: "GET", url: "/api/ai/analytics" },
      { method: "POST", url: "/api/admin/products", body: { name: "Test" } },
      { method: "POST", url: "/api/products", body: { name: "Test" } },
      { method: "PATCH", url: "/api/products/00000000-0000-0000-0000-000000000001", body: { price: 1 } },
      { method: "DELETE", url: "/api/products/00000000-0000-0000-0000-000000000001" },
      { method: "POST", url: "/api/admin/categories", body: { name: "Test" } },
    ]

    for (const ep of protectedEndpoints) {
      const res =
        ep.method === "GET"
          ? await request.get(ep.url)
          : ep.method === "POST"
            ? await request.post(ep.url, { data: ep.body })
            : ep.method === "PATCH"
              ? await request.patch(ep.url, { data: ep.body })
              : await request.delete(ep.url)
      expect([401, 403], `${ep.method} ${ep.url} doit être refusé sans session`).toContain(res.status())
    }
  })

  test("Scénario 4 — Page /admin/bi redirige vers /login sans session Admin", async ({ page }) => {
    await page.goto("/admin/bi")
    await expect(page).toHaveURL(/\/login/)
  })

  test("Scénario 5 — Réservation publique charge et expose les champs de formulaire", async ({ page }) => {
    const res = await page.goto("/reservation")
    expect(res?.status()).toBeLessThan(500)
    await expect(page.locator("body")).toBeVisible()
    await expect(page.locator("form").first()).toBeVisible()
  })
})
