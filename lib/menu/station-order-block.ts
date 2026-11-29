import type { DigitalMenuProduct } from "@/lib/menu/digital-menu-product"
import type { Locale } from "@/lib/i18n/config"
import { localizeStationBadge } from "@/lib/menu/menu-i18n"
import type { Station } from "@/lib/stations/config"
import {
  AVAILABILITY_META,
  type StationAvailability,
  type StationAvailabilityStatus,
} from "@/lib/stations/availability"

/** Produit commandable : dispo produit + station OPEN ou BUSY */
export function isProductOrderable(p: DigitalMenuProduct): boolean {
  return p.can_order === true
}

export function stationBadgeForProduct(
  p: DigitalMenuProduct,
  stationAvailability: StationAvailability[],
  locale: Locale = "fr",
): { label: string; tone: "ok" | "warn" | "muted" | "danger" } | null {
  const station = (p.station ?? "KITCHEN") as Station
  const avail = stationAvailability.find((a) => a.station === station)
  const status = (avail?.status ?? "OPEN") as StationAvailabilityStatus
  const meta = AVAILABILITY_META[status]

  if (status === "OPEN") {
    if (!p.can_order && p.availability === "out") {
      return { label: localizeStationBadge("sold_out", locale), tone: "muted" }
    }
    return null
  }

  if (status === "BUSY") {
    return {
      label: localizeStationBadge("busy", locale, avail?.estimated_wait_minutes),
      tone: "warn",
    }
  }

  if (status === "CLOSING_SOON") {
    return { label: localizeStationBadge("closing_soon", locale), tone: "warn" }
  }

  if (status === "PAUSED") {
    return { label: localizeStationBadge("paused", locale), tone: "muted" }
  }

  if (status === "CLOSED") {
    if (station === "BAR") return { label: localizeStationBadge("bar_closed", locale), tone: "danger" }
    if (station === "SHISHA") return { label: localizeStationBadge("shisha_closed", locale), tone: "danger" }
    return { label: localizeStationBadge("kitchen_closed", locale), tone: "danger" }
  }

  return meta ? { label: status, tone: meta.tone } : null
}

export function stationBlockMessage(station: Station, status: StationAvailabilityStatus): string {
  if (station === "BAR" && (status === "CLOSED" || status === "PAUSED")) {
    return "Die Bar ist derzeit geschlossen. Bitte wählen Sie ein anderes Produkt."
  }
  if (station === "SHISHA" && (status === "CLOSED" || status === "PAUSED")) {
    return "Shisha ist derzeit geschlossen. Bitte wählen Sie ein anderes Produkt."
  }
  if (station === "KITCHEN" && (status === "CLOSED" || status === "PAUSED")) {
    return "Die Küche ist derzeit geschlossen. Bitte wählen Sie ein anderes Produkt."
  }
  if (status === "BUSY") return "Längere Wartezeit an dieser Station."
  return "Dieses Produkt ist momentan nicht bestellbar."
}

export function staffMenuCategories(
  catalog: DigitalMenuProduct[],
  apiCategories: Array<{ name: string; slug: string; section?: string; display_order?: number }>,
): string[] {
  if (apiCategories.length > 0) {
    const sorted = [...apiCategories].sort(
      (a, b) => (a.display_order ?? 0) - (b.display_order ?? 0) || a.name.localeCompare(b.name),
    )
    return ["Tout", ...sorted.map((c) => c.name).filter(Boolean)]
  }
  const slugOrder = new Map<string, number>()
  for (const p of catalog) {
    if (!slugOrder.has(p.category)) {
      slugOrder.set(p.category, p.category_display_order ?? 0)
    }
  }
  const sections = Array.from(slugOrder.entries()).sort((a, b) => a[1] - b[1] || a[0].localeCompare(b[0]))
  return ["Tout", ...sections.map(([slug]) => {
    const match = catalog.find((p) => p.category === slug)
    return match?.categoryName || slug
  })]
}

export function filterStaffMenu(
  catalog: DigitalMenuProduct[],
  category: string,
  search: string,
): DigitalMenuProduct[] {
  const q = search.trim().toLowerCase()
  return catalog.filter((p) => {
    if (category !== "Tout" && p.categoryName !== category && p.category !== category) return false
    if (!q) return true
    const hay = [p.name, p.name_ar ?? "", p.description, p.description_ar ?? "", p.categoryName].join(" ").toLowerCase()
    return hay.includes(q)
  })
}
