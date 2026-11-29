import test from "node:test"
import assert from "node:assert/strict"
import fs from "node:fs"
import path from "node:path"

const ROOT = path.resolve(process.cwd())

function read(relPath) {
  return fs.readFileSync(path.join(ROOT, relPath), "utf8")
}

test("Cross-tab realtime bus propagates menu refreshes via BroadcastChannel and storage events", () => {
  const bus = read("lib/realtime/bus.ts")
  assert.match(bus, /BroadcastChannel/, "bus.ts must broadcast across browser tabs")
  assert.match(bus, /addEventListener\("storage"/, "bus.ts must include localStorage storage fallback")
  assert.match(bus, /TAB_ID/, "bus.ts must avoid double-firing in emitting tab")
})

test("All Admin menu mutation pages & panels call invalidateMenuCacheClient()", () => {
  const adminClientFiles = [
    "app/admin/menu/products/page.tsx",
    "app/admin/menu/categories/page.tsx",
    "app/admin/menu/extras/page.tsx",
    "app/admin/menu/variants/page.tsx",
    "app/admin/menu/homepage/page.tsx",
    "app/admin/menu/recommendations/page.tsx",
    "components/admin/menu/ProductFormExtrasPanel.tsx",
    "components/admin/menu/ProductFormVariantsPanel.tsx",
    "components/admin/menu/ProductFormRecipePanel.tsx",
    "app/admin/inventory/page.tsx",
  ]
  for (const file of adminClientFiles) {
    const src = read(file)
    assert.match(src, /invalidateMenuCacheClient\(/, `${file} must call invalidateMenuCacheClient()`)
  }
})

test("All Admin & product mutation API routes call invalidateMenuCache()", () => {
  const apiFiles = [
    "app/api/admin/products/route.ts",
    "app/api/admin/products/[id]/route.ts",
    "app/api/admin/products/reorder/route.ts",
    "app/api/admin/products/[id]/duplicate/route.ts",
    "app/api/admin/categories/route.ts",
    "app/api/admin/categories/[id]/route.ts",
    "app/api/admin/categories/reorder/route.ts",
    "app/api/admin/modifiers/route.ts",
    "app/api/admin/modifiers/[id]/route.ts",
    "app/api/admin/variants/route.ts",
    "app/api/admin/variants/[id]/route.ts",
    "app/api/admin/menu-homepage/route.ts",
    "app/api/admin/product-recommendations/[productId]/route.ts",
    "app/api/admin/product-ingredients/[productId]/route.ts",
    "app/api/products/route.ts",
    "app/api/products/[id]/route.ts",
    "app/api/stock/adjust/route.ts",
  ]
  for (const file of apiFiles) {
    const src = read(file)
    assert.match(src, /invalidateMenuCache\(/, `${file} must call invalidateMenuCache()`)
  }
})

test("New available products do not default to stock_quantity = 0 (out of stock)", () => {
  const prodPage = read("app/admin/menu/products/page.tsx")
  assert.doesNotMatch(prodPage, /stock_quantity:\s*"0"/, "EMPTY_FORM must not default stock_quantity to 0")
  const prodApi = read("app/api/admin/products/route.ts")
  assert.match(prodApi, /isAvailable\s*\?\s*100\s*:\s*0/, "POST /api/admin/products must default available product stock > 0")
  const prodModal = read("components/admin/menu/ProductFormModal.tsx")
  assert.match(prodModal, /stock_quantity/, "ProductFormModal must expose stock_quantity field")
})

test("GET /api/menu localizes FR/EN/DE/AR without skipping French or injecting hardcoded FR fallback", () => {
  const menuRoute = read("app/api/menu/route.ts")
  assert.doesNotMatch(
    menuRoute,
    /locale === "fr" \? enrichedRows/,
    "/api/menu must not skip localization when locale === 'fr'",
  )
  assert.match(menuRoute, /defaultMenuDescription\(/, "/api/menu must use localized fallback descriptions")
  assert.match(menuRoute, /localizeProductsAndCategories\(/, "/api/menu must localize both products and categories")
  assert.match(menuRoute, /name_de:\s*c\.name/, "/api/menu must preserve name_de while localizing category name")
})

test("All menu consumers (Client, QR, Server, POS, Delivery) pass active locale and cache-busting", () => {
  const qrProvider = read("components/menu/qr/QrTableMenuProvider.tsx")
  assert.match(qrProvider, /fetchLiveMenuCatalog\(true,\s*locale\)/, "QR menu must pass active locale")
  assert.match(qrProvider, /visibilitychange/, "QR menu must refresh when tab becomes visible")

  const staffProvider = read("components/menu/staff/StaffTableMenuProvider.tsx")
  assert.match(staffProvider, /useMenuCatalog\(\{\s*locale/, "Server table menu must pass active locale")

  const posPage = read("app/pos/page.tsx")
  assert.match(posPage, /useMenuCatalog\(\{\s*locale/, "POS/Cashier menu must pass active locale")

  const walkIn = read("app/server/walk-in/page.tsx")
  assert.match(walkIn, /useMenuCatalog\(\{\s*locale/, "Server walk-in menu must pass active locale")

  const deliveryHook = read("lib/hooks/useDeliveryMenu.ts")
  assert.match(deliveryHook, /useI18n\(\)/, "Delivery menu hook must use active locale")
  assert.match(deliveryHook, /visibilitychange/, "Delivery menu hook must refresh on tab visibility")

  const catalogHook = read("lib/hooks/useMenuCatalog.ts")
  assert.match(catalogHook, /qs\.set\("_",\s*String\(Date\.now\(\)\)\)/, "useMenuCatalog must bust HTTP caches")
  assert.match(catalogHook, /visibilitychange/, "useMenuCatalog must refresh on tab visibility")
})

test("I18nProvider prioritizes static locale packs before autoMap and prevents cache poisoning", () => {
  const ctx = read("lib/i18n/context.tsx")
  const directIdx = ctx.indexOf("resolveMessagePath(messages, path)")
  const autoIdx = ctx.indexOf("autoMap[path]")
  assert.ok(directIdx > -1 && autoIdx > -1 && directIdx < autoIdx, "Static MESSAGES[locale] must resolve BEFORE autoMap")

  const dom = read("lib/i18n/auto-translate-dom.tsx")
  assert.match(dom, /out\.trim\(\) !== src\.trim\(\)/, "AutoTranslateDom must not cache unchanged source strings")

  const mt = read("lib/i18n/machine-translate.tsx")
  assert.match(mt, /out\.trim\(\) !== src\.trim\(\)/, "MachineTranslateProvider must not cache unchanged source strings")

  const api = read("app/api/i18n/translate/route.ts")
  assert.match(api, /val !== values\[i\]/, "/api/i18n/translate must not return unchanged French strings as translated")
})
