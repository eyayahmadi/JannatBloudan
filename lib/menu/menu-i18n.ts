import type { Locale } from "@/lib/i18n/config"
import { fr } from "@/lib/i18n/messages/fr"
import { en } from "@/lib/i18n/messages/en"
import { de } from "@/lib/i18n/messages/de"
import { ar } from "@/lib/i18n/messages/ar"

const QR_CATEGORIES_BY_LOCALE: Record<Locale, Record<string, string>> = {
  fr: (fr.menu?.qrCategory ?? {}) as Record<string, string>,
  en: (en.menu?.qrCategory ?? {}) as Record<string, string>,
  de: (de.menu?.qrCategory ?? {}) as Record<string, string>,
  ar: (ar.menu?.qrCategory ?? {}) as Record<string, string>,
}

/** Sous-catégories et libellés courants (DE/slug → FR/EN/DE/AR) pour éviter tout retard/échec API. */
const SUBCATEGORY_TRANSLATIONS: Record<string, Record<Locale, string>> = {
  water: { fr: "Eaux", en: "Water", de: "Wasser", ar: "المياه" },
  juices: { fr: "Jus frais", en: "Juices", de: "Säfte", ar: "العصائر" },
  "soft-drinks": { fr: "Boissons gazeuses", en: "Soft Drinks", de: "Soft Drinks", ar: "المشروبات الغازية" },
  "ice-tea": { fr: "Thé glacé", en: "Ice Tea", de: "Eistee", ar: "الشاي المثلج" },
  tea: { fr: "Thés", en: "Tea", de: "Tee", ar: "الشاي" },
  "iced-coffee": { fr: "Café glacé", en: "Iced Coffee", de: "Iced Coffee", ar: "القهوة الباردة" },
  coffee: { fr: "Boissons chaudes", en: "Hot Drinks", de: "Heißgetränke", ar: "المشروبات الساخنة" },
  cocktails: { fr: "Cocktails", en: "Cocktails", de: "Cocktails", ar: "الكوكتيلات" },
  smoothies: { fr: "Smoothies", en: "Smoothies", de: "Smoothies", ar: "السموذي" },
  milkshakes: { fr: "Milkshakes", en: "Milkshakes", de: "Milkshakes", ar: "الميلك شيك" },
  "banana-milk-cocktails": {
    fr: "Cocktails banane-lait",
    en: "Banana Milk Cocktails",
    de: "Bananen-Milch Cocktails",
    ar: "كوكتيلات الموز بالحليب",
  },
  imperator: { fr: "Imperator", en: "Imperator", de: "Imperator", ar: "إمبراطور" },
  waffeln: { fr: "Gaufres", en: "Waffles", de: "Waffeln", ar: "وافل" },
  crepes: { fr: "Crêpes", en: "Crêpes", de: "Crêpes", ar: "كريب" },
  pancakes: { fr: "Pancakes", en: "Pancakes", de: "Pancakes", ar: "بان كيك" },
  "fruit-salads": { fr: "Salades de fruits", en: "Fruit Salads", de: "Fruit Salads", ar: "سلطات الفواكه" },
  "ice-cream": { fr: "Glaces", en: "Ice Cream", de: "Ice Cream", ar: "آيس كريم" },
  cheesecakes: { fr: "Cheesecakes", en: "Cheesecakes", de: "Cheesecakes", ar: "تشيز كيك" },
  cakes: { fr: "Gâteaux", en: "Cakes", de: "Cakes", ar: "كيك" },
  snacks: { fr: "Snacks", en: "Snacks", de: "Snacks", ar: "سناكات" },
  beilagen: { fr: "Accompagnements", en: "Side Dishes", de: "Beilagen", ar: "أطباق جانبية" },
  saucen: { fr: "Sauces", en: "Sauces", de: "Soßen", ar: "الصلصات" },
  suppen: { fr: "Soupes", en: "Soups", de: "Suppen", ar: "الشوربات" },
  shawarma: { fr: "Shawarma", en: "Shawarma", de: "Shawarma", ar: "شاورما" },
  other: { fr: "Autres", en: "Other", de: "Weitere", ar: "أخرى" },
}

const GERMAN_CATEGORY_LABEL_TO_SLUG: Record<string, string> = {
  vorspeisen: "entrees",
  salate: "salades",
  tellergerichte: "plats",
  grillgerichte: "grillades",
  hauptgerichte: "hauptgerichte",
  "heißgetränke": "hot-drinks",
  "kalte getränke": "cold-drinks",
  wasser: "water",
  "säfte": "juices",
  eistee: "ice-tea",
  tee: "tea",
  waffeln: "waffeln",
  beilagen: "beilagen",
  "soßen": "saucen",
  suppen: "suppen",
  weitere: "other",
}

/** Description de repli localisée lorsque la fiche produit n'a pas de description saisie en DB. */
export function defaultMenuDescription(
  name: string,
  nameAr: string | null | undefined,
  locale: Locale,
): string {
  const cleanName = name.trim() || "Jannat Bloudan"
  if (locale === "de") {
    return `Entdecken Sie unser ${cleanName} — frisch vor Ort aus ausgewählten Zutaten zubereitet.`
  }
  if (locale === "en") {
    return `Discover our ${cleanName} — freshly prepared in-house with selected ingredients.`
  }
  if (locale === "ar") {
    const arName = nameAr?.trim() || cleanName
    return `اكتشفوا ${arName} — محضّر طازجاً لدينا بمكونات مختارة بعناية.`
  }
  return `Découvrez notre ${cleanName} — préparé sur place avec des ingrédients sélectionnés.`
}

/**
 * Résout le libellé d'une catégorie pour la locale active.
 * Retourne `{ label, resolved }` où `resolved === true` signifie qu'aucune traduction API n'est nécessaire.
 */
export function resolveKnownMenuCategoryName(
  cat: { slug?: string | null; name?: string | null; name_ar?: string | null },
  locale: Locale,
): { label: string; resolved: boolean } {
  const rawName = (cat.name ?? "").trim()
  const rawAr = (cat.name_ar ?? "").trim()
  const slug = (cat.slug ?? "").trim().toLowerCase()

  if (locale === "de") {
    return { label: rawName || QR_CATEGORIES_BY_LOCALE.de[slug] || slug, resolved: true }
  }

  if (locale === "ar") {
    if (rawAr) return { label: rawAr, resolved: true }
    const fromPack = QR_CATEGORIES_BY_LOCALE.ar[slug]
    if (fromPack) return { label: fromPack, resolved: true }
    const fromSub = SUBCATEGORY_TRANSLATIONS[slug]?.ar
    if (fromSub) return { label: fromSub, resolved: true }
    const mappedSlug = GERMAN_CATEGORY_LABEL_TO_SLUG[rawName.toLowerCase()]
    if (mappedSlug) {
      const mapped = QR_CATEGORIES_BY_LOCALE.ar[mappedSlug] ?? SUBCATEGORY_TRANSLATIONS[mappedSlug]?.ar
      if (mapped) return { label: mapped, resolved: true }
    }
    return { label: rawName || slug, resolved: false }
  }

  const fromPack = QR_CATEGORIES_BY_LOCALE[locale][slug]
  if (fromPack) return { label: fromPack, resolved: true }

  const fromSub = SUBCATEGORY_TRANSLATIONS[slug]?.[locale]
  if (fromSub) return { label: fromSub, resolved: true }

  const mappedSlug = GERMAN_CATEGORY_LABEL_TO_SLUG[rawName.toLowerCase()]
  if (mappedSlug) {
    const mapped =
      QR_CATEGORIES_BY_LOCALE[locale][mappedSlug] ?? SUBCATEGORY_TRANSLATIONS[mappedSlug]?.[locale]
    if (mapped) return { label: mapped, resolved: true }
  }

  return { label: rawName || slug, resolved: false }
}

export type StationBadgeCode =
  | "sold_out"
  | "busy"
  | "closing_soon"
  | "paused"
  | "bar_closed"
  | "shisha_closed"
  | "kitchen_closed"

export function localizeStationBadge(
  code: StationBadgeCode,
  locale: Locale,
  waitMinutes?: number | null,
): string {
  switch (code) {
    case "sold_out":
      if (locale === "fr") return "Épuisé"
      if (locale === "en") return "Sold out"
      if (locale === "ar") return "نفذت الكمية"
      return "Ausverkauft"
    case "busy":
      if (locale === "fr") return waitMinutes ? `Attente élevée · ~${waitMinutes} min` : "Attente élevée"
      if (locale === "en") return waitMinutes ? `High wait · ~${waitMinutes} min` : "High wait time"
      if (locale === "ar") return waitMinutes ? `انتظار أطول · ~${waitMinutes} د` : "انتظار أطول"
      return waitMinutes ? `Hohe Wartezeit · ~${waitMinutes} Min` : "Hohe Wartezeit"
    case "closing_soon":
      if (locale === "fr") return "Ferme bientôt"
      if (locale === "en") return "Closing soon"
      if (locale === "ar") return "يغلق قريباً"
      return "Schließt bald"
    case "paused":
      if (locale === "fr") return "Commandes en pause"
      if (locale === "en") return "Orders paused"
      if (locale === "ar") return "الطلبات متوقفة مؤقتاً"
      return "Bestellung pausiert"
    case "bar_closed":
      if (locale === "fr") return "Bar fermé"
      if (locale === "en") return "Bar closed"
      if (locale === "ar") return "البار مغلق"
      return "Bar geschlossen"
    case "shisha_closed":
      if (locale === "fr") return "Chicha fermée"
      if (locale === "en") return "Shisha closed"
      if (locale === "ar") return "الشيشة مغلقة"
      return "Shisha geschlossen"
    case "kitchen_closed":
      if (locale === "fr") return "Cuisine fermée"
      if (locale === "en") return "Kitchen closed"
      if (locale === "ar") return "المطبخ مغلق"
      return "Küche geschlossen"
  }
}
