"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { useI18n } from "@/lib/i18n/context"
import type { Locale } from "@/lib/i18n/config"

const TABS: Array<{ href: string; icon: string; labels: Record<Locale, string> }> = [
  { href: "/admin/menu/products", icon: "🍽️", labels: { fr: "Produits", en: "Products", de: "Produkte", ar: "المنتجات" } },
  { href: "/admin/menu/categories", icon: "📂", labels: { fr: "Catégories", en: "Categories", de: "Kategorien", ar: "الفئات" } },
  { href: "/admin/menu/homepage", icon: "🏠", labels: { fr: "Accueil QR", en: "QR Home", de: "Startseite", ar: "واجهة QR" } },
  { href: "/admin/menu/extras", icon: "✨", labels: { fr: "Extras", en: "Extras", de: "Extras", ar: "الإضافات" } },
  { href: "/admin/menu/variants", icon: "📐", labels: { fr: "Variantes", en: "Variants", de: "Varianten", ar: "الأحجام" } },
  { href: "/admin/menu/recommendations", icon: "💡", labels: { fr: "Recommandations", en: "Recommendations", de: "Empfehlungen", ar: "التوصيات" } },
]

const SHELL_COPY: Record<Locale, { eyebrow: string; subtitle: string; defaultTitle: string }> = {
  fr: {
    eyebrow: "Gestion du Menu",
    defaultTitle: "Menu Jannat Bloudan",
    subtitle: "Carte, prix, images, variantes et recommandations — synchronisés en direct sur tous les canaux.",
  },
  en: {
    eyebrow: "Menu Management",
    defaultTitle: "Jannat Bloudan Menu",
    subtitle: "Menu items, prices, images, variants and recommendations — live across QR, Web, POS and Waiter.",
  },
  de: {
    eyebrow: "Menüverwaltung",
    defaultTitle: "Jannat Bloudan Menü",
    subtitle: "Speisekarte, Preise, Bilder, Varianten und Empfehlungen — live auf allen Kanälen.",
  },
  ar: {
    eyebrow: "إدارة القائمة",
    defaultTitle: "قائمة جنة بلودان",
    subtitle: "الأصناف، الأسعار، الصور، الأحجام والتوصيات — متزامنة لحظياً في قائمة QR والموقع والكاشير.",
  },
}

export function MenuAdminShell({ children, title }: { children: React.ReactNode; title?: string }) {
  const pathname = usePathname()
  const { locale } = useI18n()
  const copy = SHELL_COPY[locale] ?? SHELL_COPY.fr

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-semibold uppercase tracking-widest text-amber-700/70">{copy.eyebrow}</p>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">{title ?? copy.defaultTitle}</h1>
        <p className="mt-1 text-sm text-slate-500">{copy.subtitle}</p>
      </div>

      <nav className="flex gap-2 overflow-x-auto pb-1">
        {TABS.map((tab) => {
          const active = pathname === tab.href || pathname.startsWith(tab.href + "/")
          return (
            <Link
              key={tab.href}
              href={tab.href}
              className={cn(
                "flex shrink-0 items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition",
                active
                  ? "bg-amber-600 text-white shadow-md"
                  : "border border-slate-200 bg-white text-slate-700 hover:border-amber-300 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200",
              )}
            >
              <span>{tab.icon}</span>
              {tab.labels[locale] ?? tab.labels.fr}
            </Link>
          )
        })}
      </nav>

      {children}
    </div>
  )
}
