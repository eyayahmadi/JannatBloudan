import "server-only"

import type { MenuCategoryRow } from "@/lib/menu/menu-catalog-types"
import { apiGatewayBaseUrl, isApiGatewayEnabled } from "@/lib/microservices/gateway"

function normalizeCategory(c: Record<string, unknown>): MenuCategoryRow {
  return {
    id: String(c.id),
    name: String(c.name ?? ""),
    slug: String(c.slug ?? ""),
    section: typeof c.section === "string" ? c.section : "food",
    display_order: Number(c.display_order) || 0,
    icon_emoji: c.icon_emoji != null ? String(c.icon_emoji) : null,
    name_ar: c.name_ar != null ? String(c.name_ar) : null,
    description: c.description != null ? String(c.description) : null,
    is_active: c.is_active !== false,
    deleted_at: c.deleted_at != null ? String(c.deleted_at) : null,
    nav_group: c.nav_group != null ? String(c.nav_group) : null,
    card_gradient: c.card_gradient != null ? String(c.card_gradient) : null,
  }
}

export async function fetchCatalogFromMenuService(options?: {
  admin?: boolean
}): Promise<{
  categories: MenuCategoryRow[]
  products: Record<string, unknown>[]
  error: string | null
}> {
  if (!isApiGatewayEnabled()) {
    return { categories: [], products: [], error: "Gateway disabled" }
  }
  const path = options?.admin ? "/api/admin/catalog" : "/api/menu"
  try {
    const res = await fetch(`${apiGatewayBaseUrl()}${path}`, {
      cache: "no-store",
      signal: AbortSignal.timeout(15000),
    })
    const data = (await res.json()) as {
      categories?: Record<string, unknown>[]
      products?: Record<string, unknown>[]
      items?: Record<string, unknown>[]
      error?: string
    }
    if (!res.ok) {
      return { categories: [], products: [], error: data.error ?? `HTTP ${res.status}` }
    }
    const products = data.products ?? data.items ?? []
    return {
      categories: (data.categories ?? []).map((c) => normalizeCategory(c)),
      products,
      error: null,
    }
  } catch (e) {
    return {
      categories: [],
      products: [],
      error: e instanceof Error ? e.message : "Gateway unreachable",
    }
  }
}