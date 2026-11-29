"use client"

import { Plus, Search } from "lucide-react"
import { useMemo, useState } from "react"
import type { DigitalMenuProduct } from "@/lib/menu/digital-menu-product"
import { ProductCustomizationModal } from "@/components/menu/ProductCustomizationModal"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"
import { formatMenuPriceLabel } from "@/lib/menu/menu-display"
import {
  filterStaffMenu,
  isProductOrderable,
  stationBadgeForProduct,
} from "@/lib/menu/station-order-block"
import type { StationAvailability } from "@/lib/stations/availability"
import type { StaffMenuAddPayload } from "@/lib/menu/staff-cart"
import { useI18n } from "@/lib/i18n/context"

type StaffMenuPickerProps = {
  catalog: DigitalMenuProduct[]
  categories: Array<{ name: string; name_ar?: string | null; slug: string; section?: string; display_order?: number }>
  stationAvailability?: StationAvailability[]
  loading?: boolean
  onAdd: (payload: StaffMenuAddPayload) => void
  className?: string
}

export function StaffMenuPicker({
  catalog,
  categories,
  stationAvailability = [],
  loading,
  onAdd,
  className,
}: StaffMenuPickerProps) {
  const { locale, t } = useI18n()
  const [search, setSearch] = useState("")
  const [categorySlug, setCategorySlug] = useState("all")
  const [customizeProduct, setCustomizeProduct] = useState<DigitalMenuProduct | null>(null)

  const allLabel =
    locale === "de" ? "Alle" : locale === "en" ? "All" : locale === "ar" ? "الكل" : "Tout"
  const loadingLabel =
    locale === "de"
      ? "Menü wird geladen…"
      : locale === "en"
        ? "Loading menu…"
        : locale === "ar"
          ? "جارٍ تحميل القائمة…"
          : "Chargement du menu…"
  const searchPlaceholder =
    locale === "de"
      ? "Suchen…"
      : locale === "en"
        ? "Search…"
        : locale === "ar"
          ? "بحث…"
          : "Rechercher…"
  const addLabel =
    locale === "de"
      ? "Hinzufügen"
      : locale === "en"
        ? "Add"
        : locale === "ar"
          ? "إضافة"
          : t("menu.add", "Ajouter")

  const catOptions = useMemo(() => {
    const base = [{ slug: "all", label: allLabel }]
    if (categories.length > 0) {
      const sorted = [...categories].sort(
        (a, b) => (a.display_order ?? 0) - (b.display_order ?? 0) || a.name.localeCompare(b.name),
      )
      return [
        ...base,
        ...sorted.map((c) => ({
          slug: c.slug,
          label: locale === "ar" && c.name_ar?.trim() ? c.name_ar.trim() : c.name,
        })),
      ]
    }
    const slugOrder = new Map<string, { order: number; label: string }>()
    for (const p of catalog) {
      if (!slugOrder.has(p.category)) {
        slugOrder.set(p.category, {
          order: p.category_display_order ?? 0,
          label: p.categoryName || p.category,
        })
      }
    }
    return [
      ...base,
      ...Array.from(slugOrder.entries())
        .sort((a, b) => a[1].order - b[1].order || a[1].label.localeCompare(b[1].label))
        .map(([slug, meta]) => ({ slug, label: meta.label })),
    ]
  }, [catalog, categories, allLabel, locale])

  const filtered = useMemo(
    () => filterStaffMenu(catalog, categorySlug === "all" ? "Tout" : categorySlug, search),
    [catalog, categorySlug, search],
  )

  const handlePick = (product: DigitalMenuProduct) => {
    if (product.has_variants || product.modifiers.length > 0) {
      setCustomizeProduct(product)
      return
    }
    onAdd({
      product,
      quantity: 1,
      unitPrice: product.price,
      variant: null,
      extras: [],
    })
  }

  if (loading && catalog.length === 0) {
    return <p className="text-sm text-slate-500">{loadingLabel}</p>
  }

  return (
    <div className={cn("space-y-3", className)}>
      <div className="relative">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
        <Input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder={searchPlaceholder}
          className="pl-9"
        />
      </div>

      <div className="flex gap-1 overflow-x-auto pb-1">
        {catOptions.map((c) => (
          <button
            key={c.slug}
            type="button"
            onClick={() => setCategorySlug(c.slug)}
            className={cn(
              "shrink-0 rounded-full px-3 py-1 text-xs font-medium transition",
              categorySlug === c.slug
                ? "bg-amber-600 text-white"
                : "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200",
            )}
          >
            {c.label}
          </button>
        ))}
      </div>

      <div className="grid max-h-[50vh] gap-2 overflow-y-auto sm:grid-cols-2">
        {filtered.map((p) => {
          const orderable = isProductOrderable(p)
          const badge = stationBadgeForProduct(p, stationAvailability, locale)
          const priceLabel = formatMenuPriceLabel({
            price: p.price,
            hasVariants: p.has_variants,
            variants: p.variants,
            isCustomizable: p.is_customizable && !p.has_variants,
            currency: " €",
          })
          return (
            <div
              key={p.id}
              className={cn(
                "flex items-center justify-between gap-2 rounded-xl border bg-white p-3 dark:bg-slate-900",
                !orderable && "opacity-60",
              )}
            >
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold">{p.name}</p>
                {p.name_ar ? (
                  <p className="truncate text-xs text-slate-500" dir="rtl">
                    {p.name_ar}
                  </p>
                ) : null}
                {p.description ? (
                  <p className="line-clamp-2 text-xs text-slate-500">{p.description}</p>
                ) : null}
                {p.description_ar ? (
                  <p className="line-clamp-2 text-[11px] text-slate-400" dir="rtl">
                    {p.description_ar}
                  </p>
                ) : null}
                <p className="text-sm font-bold text-amber-700">{priceLabel}</p>
                {badge ? (
                  <p
                    className={cn(
                      "mt-0.5 text-[10px] font-medium",
                      badge.tone === "danger" && "text-red-600",
                      badge.tone === "warn" && "text-amber-600",
                      badge.tone === "muted" && "text-slate-500",
                    )}
                  >
                    {badge.label}
                  </p>
                ) : null}
              </div>
              <Button
                type="button"
                size="sm"
                disabled={!orderable}
                onClick={() => handlePick(p)}
                className="shrink-0"
              >
                <Plus className="h-4 w-4" />
              </Button>
            </div>
          )
        })}
      </div>

      <ProductCustomizationModal
        open={!!customizeProduct}
        product={
          customizeProduct
            ? {
                id: customizeProduct.id,
                name: customizeProduct.name,
                name_ar: customizeProduct.name_ar,
                price: customizeProduct.price,
                modifiers: customizeProduct.modifiers,
                variants: customizeProduct.variants,
              }
            : null
        }
        onClose={() => setCustomizeProduct(null)}
        addLabel={addLabel}
        onConfirm={(payload) => {
          if (!customizeProduct) return
          onAdd({
            product: customizeProduct,
            quantity: payload.quantity,
            unitPrice: payload.unitPrice,
            variant: payload.variant,
            extras: payload.extras,
          })
          setCustomizeProduct(null)
        }}
      />
    </div>
  )
}
