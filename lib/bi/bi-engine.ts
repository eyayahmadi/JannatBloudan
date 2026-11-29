/**
 * Moteur BI & Aide à la Décision Temps Réel — Jannat Bloudan ERP
 * --------------------------------------------------------------
 * Transforme les données collectées au quotidien dans l'ERP (commandes, lignes,
 * produits, catégories, stocks, paiements, dépenses, tables, réservations) en :
 *  - KPIs exécutifs comparés période sur période
 *  - Agrégats multi-dimensions (Temps, Heure, Jour semaine, Catégorie, Produit, Canal, Station, Paiement)
 *  - Matrice Menu Engineering (Volume × Revenu) & Heatmap d'affluence (Jour × Tranche horaire)
 *  - Moteur de recommandation de visualisation selon (Métrique × Dimension)
 *  - Décisions opérationnelles priorisées et actionnables en temps réel
 */

export type BiPeriod = "today" | "7d" | "30d" | "90d"

export type BiMetricId =
  | "revenue"
  | "orders"
  | "avgBasket"
  | "quantity"
  | "estimatedMargin"

export type BiDimensionId =
  | "day"
  | "hour"
  | "weekday"
  | "category"
  | "product"
  | "channel"
  | "station"
  | "paymentMethod"

export type BiChartType =
  | "area"
  | "line"
  | "bar"
  | "horizontalBar"
  | "donut"
  | "composed"
  | "scatter"
  | "radar"
  | "heatmap"
  | "table"

export type BiMetricMeta = {
  id: BiMetricId
  label: string
  shortLabel: string
  unit: "EUR" | "count"
  description: string
  color: string
}

export type BiDimensionMeta = {
  id: BiDimensionId
  label: string
  shortLabel: string
  description: string
  category: "temporal" | "catalog" | "operations" | "finance"
}

export type BiChartMeta = {
  id: BiChartType
  label: string
  description: string
  bestFor: string
}

export const BI_METRICS: BiMetricMeta[] = [
  {
    id: "revenue",
    label: "Chiffre d'affaires (€)",
    shortLabel: "CA (€)",
    unit: "EUR",
    description: "Revenu brut généré par les ventes ERP",
    color: "#b45309",
  },
  {
    id: "orders",
    label: "Volume de commandes",
    shortLabel: "Commandes",
    unit: "count",
    description: "Nombre de commandes actives traitées",
    color: "#2563eb",
  },
  {
    id: "avgBasket",
    label: "Panier moyen (€)",
    shortLabel: "Panier moyen",
    unit: "EUR",
    description: "Valeur moyenne dépensée par commande",
    color: "#059669",
  },
  {
    id: "quantity",
    label: "Quantités vendues",
    shortLabel: "Unités",
    unit: "count",
    description: "Nombre d'articles / portions préparés",
    color: "#7c3aed",
  },
  {
    id: "estimatedMargin",
    label: "Marge estimée (€)",
    shortLabel: "Marge (€)",
    unit: "EUR",
    description: "Contribution estimée après coût matière",
    color: "#d97706",
  },
]

export const BI_DIMENSIONS: BiDimensionMeta[] = [
  {
    id: "day",
    label: "Évolution par jour",
    shortLabel: "Par jour",
    description: "Série chronologique quotidienne",
    category: "temporal",
  },
  {
    id: "hour",
    label: "Heures de pointe (0h–23h)",
    shortLabel: "Par heure",
    description: "Charge et ventes heure par heure",
    category: "temporal",
  },
  {
    id: "weekday",
    label: "Jours de la semaine",
    shortLabel: "Jour semaine",
    description: "Comparaison Lundi → Dimanche",
    category: "temporal",
  },
  {
    id: "category",
    label: "Catégories du menu",
    shortLabel: "Catégories",
    description: "Performance par famille culinaire",
    category: "catalog",
  },
  {
    id: "product",
    label: "Produits (Top & Menu Engineering)",
    shortLabel: "Produits",
    description: "Classement et matrice volume × revenu",
    category: "catalog",
  },
  {
    id: "channel",
    label: "Canaux ERP (QR / POS / Serveur / Livraison)",
    shortLabel: "Canaux ERP",
    description: "Origine opérationnelle des commandes",
    category: "operations",
  },
  {
    id: "station",
    label: "Stations (Cuisine / Bar / Chicha)",
    shortLabel: "Stations",
    description: "Charge et CA par poste de préparation",
    category: "operations",
  },
  {
    id: "paymentMethod",
    label: "Modes de paiement",
    shortLabel: "Paiements",
    description: "Ventilation caisse : espèces, carte, en ligne",
    category: "finance",
  },
]

export const BI_CHARTS: BiChartMeta[] = [
  {
    id: "area",
    label: "Aire / Tendance",
    description: "Visualise les évolutions continues et pics d'activité",
    bestFor: "Séries temporelles (jour, heure)",
  },
  {
    id: "line",
    label: "Courbe",
    description: "Compare finement les variations dans le temps",
    bestFor: "Panier moyen & tendances",
  },
  {
    id: "bar",
    label: "Histogramme",
    description: "Compare des valeurs discrètes côte à côte",
    bestFor: "Jours semaine, heures, stations",
  },
  {
    id: "horizontalBar",
    label: "Barres classées",
    description: "Idéal pour les classements à libellés longs",
    bestFor: "Top produits & catégories",
  },
  {
    id: "donut",
    label: "Donut / Part (%)",
    description: "Met en évidence le poids relatif de chaque segment",
    bestFor: "Canaux ERP, stations, paiements",
  },
  {
    id: "composed",
    label: "Combiné (CA + Vol.)",
    description: "Superpose chiffre d'affaires (barres) et volume (courbe)",
    bestFor: "Corrélation revenu / trafic",
  },
  {
    id: "scatter",
    label: "Matrice BCG / Menu",
    description: "Croise quantité vendue × revenu pour identifier les Stars",
    bestFor: "Menu Engineering produits",
  },
  {
    id: "radar",
    label: "Radar multi-axes",
    description: "Profil équilibré sur plusieurs dimensions",
    bestFor: "Jours semaine & catégories",
  },
  {
    id: "heatmap",
    label: "Heatmap d'affluence",
    description: "Intensité Jour × Tranche horaire pour le staffing",
    bestFor: "Planification équipe & rush",
  },
  {
    id: "table",
    label: "Tableau analytique",
    description: "Valeurs exactes, parts (%) et export CSV",
    bestFor: "Audit chiffré & soutenance",
  },
]

export type BiPreset = {
  id: string
  label: string
  subtitle: string
  dimension: BiDimensionId
  metric: BiMetricId
  chart: BiChartType
}

export const BI_PRESETS: BiPreset[] = [
  {
    id: "revenue-trend",
    label: "Tendance CA & Trafic",
    subtitle: "CA + Commandes par jour",
    dimension: "day",
    metric: "revenue",
    chart: "composed",
  },
  {
    id: "channel-mix",
    label: "Mix Canaux ERP",
    subtitle: "QR vs POS vs Serveur vs Livraison",
    dimension: "channel",
    metric: "revenue",
    chart: "donut",
  },
  {
    id: "peak-heatmap",
    label: "Heatmap Affluence",
    subtitle: "Jour × Tranche horaire",
    dimension: "hour",
    metric: "orders",
    chart: "heatmap",
  },
  {
    id: "menu-matrix",
    label: "Menu Engineering",
    subtitle: "Matrice Volume × Revenu",
    dimension: "product",
    metric: "revenue",
    chart: "scatter",
  },
  {
    id: "category-rank",
    label: "Top Catégories",
    subtitle: "Classement CA & Marge",
    dimension: "category",
    metric: "revenue",
    chart: "horizontalBar",
  },
  {
    id: "station-load",
    label: "Charge Stations",
    subtitle: "Cuisine / Bar / Chicha",
    dimension: "station",
    metric: "quantity",
    chart: "bar",
  },
]

export type ChartRecommendation = {
  recommended: BiChartType
  alternatives: BiChartType[]
  reason: string
}

/**
 * Recommande automatiquement la meilleure visualisation selon le couple (Dimension × Métrique).
 */
export function recommendChartType(
  dimension: BiDimensionId,
  metric: BiMetricId,
): ChartRecommendation {
  if (dimension === "day") {
    if (metric === "avgBasket") {
      return {
        recommended: "line",
        alternatives: ["area", "bar", "table"],
        reason: "Une courbe met clairement en relief les variations du panier moyen dans le temps.",
      }
    }
    return {
      recommended: "composed",
      alternatives: ["area", "bar", "line", "table"],
      reason: "Le graphique combiné relie l'évolution du CA et la dynamique des commandes jour par jour.",
    }
  }

  if (dimension === "hour") {
    return {
      recommended: "area",
      alternatives: ["bar", "heatmap", "line", "table"],
      reason: "L'aire horaire (ou la Heatmap) révèle immédiatement les pics de rush midi et soir.",
    }
  }

  if (dimension === "weekday") {
    return {
      recommended: "bar",
      alternatives: ["radar", "heatmap", "composed", "table"],
      reason: "L'histogramme compare instantanément chaque jour de la semaine pour ajuster le planning.",
    }
  }

  if (dimension === "product") {
    return {
      recommended: metric === "revenue" || metric === "estimatedMargin" ? "scatter" : "horizontalBar",
      alternatives: ["horizontalBar", "scatter", "bar", "table"],
      reason: "La matrice Menu Engineering croise volume et revenu pour classer vos plats (Stars vs Poids morts).",
    }
  }

  if (dimension === "category") {
    return {
      recommended: "horizontalBar",
      alternatives: ["donut", "radar", "composed", "table"],
      reason: "Les barres horizontales classées offrent une lecture immédiate des familles de plats porteuses.",
    }
  }

  if (dimension === "channel" || dimension === "paymentMethod") {
    return {
      recommended: "donut",
      alternatives: ["bar", "horizontalBar", "composed", "table"],
      reason: "Le Donut met en valeur la part (%) de chaque canal ERP ou mode d'encaissement.",
    }
  }

  // station
  return {
    recommended: "bar",
    alternatives: ["donut", "composed", "radar", "table"],
    reason: "L'histogramme compare directement la charge de production entre Cuisine, Bar et Chicha.",
  }
}

export type BiRow = {
  key: string
  label: string
  revenue: number
  orders: number
  avgBasket: number
  quantity: number
  estimatedMargin: number
  sharePct: number
  category?: string
  quadrant?: "star" | "plowhorse" | "puzzle" | "dog"
}

export type BiHeatmapCell = {
  weekdayIndex: number // 0 = Lun .. 6 = Dim
  weekdayLabel: string
  slotIndex: number // 0..5 tranches de 4h
  slotLabel: string
  orders: number
  revenue: number
}

export type ErpCollectionSource = {
  id: string
  label: string
  module: string
  table: string
  recordsCollected: number
  status: "live" | "empty" | "fallback"
  purpose: string
}

export type BiDecision = {
  id: string
  priority: "high" | "medium" | "info"
  domain: "stock" | "menu" | "operations" | "finance" | "peak"
  title: string
  rationale: string
  impactLabel: string
  actionLabel: string
  actionHref: string
}

export type BiKpiSummary = {
  totalRevenue: number
  revenueDeltaPct: number
  totalOrders: number
  ordersDeltaPct: number
  avgBasket: number
  avgBasketDeltaPct: number
  totalItemsSold: number
  totalExpenses: number
  estimatedGrossMargin: number
  estimatedMarginPct: number
  cancelledOrders: number
  cancellationRatePct: number
  activeTablesCount: number
  totalTablesCount: number
  tableOccupancyPct: number
  reservationsCount: number
  lowStockCount: number
  outOfStockCount: number
  inventoryValue: number
}

export type BiPayload = {
  ok: boolean
  source: "supabase" | "demo-fallback"
  period: BiPeriod
  generatedAt: string
  queryLatencyMs: number
  filters: {
    channel: string
    station: string
  }
  kpis: BiKpiSummary
  collectionSources: ErpCollectionSource[]
  totalRecordsCollected: number
  dimensions: Record<BiDimensionId, BiRow[]>
  heatmap: BiHeatmapCell[]
  decisions: BiDecision[]
  executiveNarrative: string
}

export function round2(n: number): number {
  return Math.round(n * 100) / 100
}

export function pctDelta(current: number, previous: number): number {
  if (previous <= 0) return current > 0 ? 100 : 0
  return Math.round(((current - previous) / previous) * 1000) / 10
}

/** Classe chaque produit dans la matrice Menu Engineering (Stars / Plowhorses / Puzzles / Dogs). */
export function classifyMenuEngineering(rows: BiRow[]): BiRow[] {
  if (rows.length === 0) return rows
  const avgQty = rows.reduce((s, r) => s + r.quantity, 0) / rows.length
  const avgRev = rows.reduce((s, r) => s + r.revenue, 0) / rows.length
  return rows.map((r) => {
    const highPop = r.quantity >= avgQty
    const highProfit = r.revenue >= avgRev
    const quadrant: BiRow["quadrant"] =
      highPop && highProfit
        ? "star"
        : highPop && !highProfit
          ? "plowhorse"
          : !highPop && highProfit
            ? "puzzle"
            : "dog"
    return { ...r, quadrant }
  })
}

/** Génère des décisions opérationnelles temps réel à partir des agrégats BI collectés. */
export function generateBiDecisions(input: {
  kpis: BiKpiSummary
  byProduct: BiRow[]
  byCategory: BiRow[]
  byChannel: BiRow[]
  byHour: BiRow[]
  byStation: BiRow[]
}): BiDecision[] {
  const { kpis, byProduct, byCategory, byChannel, byHour, byStation } = input
  const decisions: BiDecision[] = []

  // 1. Ruptures & stocks bas
  if (kpis.outOfStockCount > 0 || kpis.lowStockCount > 0) {
    decisions.push({
      id: "dec-stock-alert",
      priority: kpis.outOfStockCount > 0 ? "high" : "medium",
      domain: "stock",
      title:
        kpis.outOfStockCount > 0
          ? `${kpis.outOfStockCount} produit(s) en rupture & ${kpis.lowStockCount} stock(s) bas`
          : `${kpis.lowStockCount} ingrédient(s) sous le seuil d'alerte`,
      rationale:
        "Les ruptures désactivent automatiquement les plats sur les menus QR, Client, Serveur et POS.",
      impactLabel: `Stock valorisé : ${kpis.inventoryValue.toLocaleString("fr-FR")} €`,
      actionLabel: "Réapprovisionner le stock",
      actionHref: "/admin/inventory",
    })
  }

  // 2. Pic horaire / staffing
  const peakHour = [...byHour].sort((a, b) => b.orders - a.orders)[0]
  if (peakHour && peakHour.orders > 0) {
    decisions.push({
      id: "dec-peak-hour",
      priority: peakHour.sharePct >= 18 ? "high" : "medium",
      domain: "peak",
      title: `Pic d'affluence concentré sur ${peakHour.label} (${peakHour.sharePct.toFixed(0)}% du trafic)`,
      rationale: `${peakHour.orders} commande(s) et ${peakHour.revenue.toFixed(0)} € générés sur ce créneau : anticiper la mise en place cuisine et renforcer la salle.`,
      impactLabel: `CA créneau : ${peakHour.revenue.toFixed(0)} €`,
      actionLabel: "Ajuster le planning équipe",
      actionHref: "/admin/staff",
    })
  }

  // 3. Menu Engineering — Star & Dog
  const topStar = byProduct.find((p) => p.quadrant === "star") ?? byProduct[0]
  if (topStar && topStar.revenue > 0) {
    decisions.push({
      id: "dec-menu-star",
      priority: "info",
      domain: "menu",
      title: `Produit Star à mettre en avant : « ${topStar.label} »`,
      rationale: `${topStar.quantity} ventes pour ${topStar.revenue.toFixed(0)} € de CA (${topStar.sharePct.toFixed(1)}% du total). Idéal en recommandation d'accueil QR & upsell.`,
      impactLabel: `+${Math.round(topStar.estimatedMargin)} € marge estimée`,
      actionLabel: "Promouvoir sur le menu QR",
      actionHref: "/admin/menu/homepage",
    })
  }

  // 4. Catégorie sous-performante
  if (byCategory.length >= 3) {
    const weakest = [...byCategory].sort((a, b) => a.revenue - b.revenue)[0]
    if (weakest && weakest.sharePct < 8) {
      decisions.push({
        id: "dec-weak-category",
        priority: "medium",
        domain: "menu",
        title: `Catégorie à dynamiser : « ${weakest.label} » (${weakest.sharePct.toFixed(1)}% du CA)`,
        rationale:
          "Part de revenu inférieure à la moyenne du catalogue : envisagez une offre duo ou une mise en avant sur la carte digitale.",
        impactLabel: `Potentiel +12% à +18% sur la catégorie`,
        actionLabel: "Créer une offre ciblée",
        actionHref: "/admin/promotions",
      })
    }
  }

  // 5. Ratio dépenses / CA ou annulations
  if (kpis.cancellationRatePct >= 5) {
    decisions.push({
      id: "dec-cancellations",
      priority: "high",
      domain: "operations",
      title: `Taux d'annulation élevé (${kpis.cancellationRatePct.toFixed(1)}%)`,
      rationale: `${kpis.cancelledOrders} commande(s) annulée(s) sur la période : vérifier les temps d'attente en cuisine/bar et la disponibilité des produits.`,
      impactLabel: "Qualité de service critique",
      actionLabel: "Inspecter les stations KDS",
      actionHref: "/admin/ai/anomalies",
    })
  } else if (kpis.totalRevenue > 0 && kpis.totalExpenses > kpis.totalRevenue * 0.45) {
    decisions.push({
      id: "dec-expenses-ratio",
      priority: "high",
      domain: "finance",
      title: `Ratio dépenses / CA élevé (${Math.round((kpis.totalExpenses / kpis.totalRevenue) * 100)}%)`,
      rationale: `Les dépenses enregistrées (${kpis.totalExpenses.toFixed(0)} €) pèsent sur la rentabilité nette de la période.`,
      impactLabel: `Marge nette : ${kpis.estimatedMarginPct.toFixed(1)}%`,
      actionLabel: "Auditer les finances & sorties",
      actionHref: "/admin/finance",
    })
  }

  // 6. Canal leader & Station la plus sollicitée
  const topChannel = [...byChannel].sort((a, b) => b.revenue - a.revenue)[0]
  const topStation = [...byStation].sort((a, b) => b.quantity - a.quantity)[0]
  if (topChannel && topChannel.revenue > 0 && topStation && topStation.quantity > 0) {
    decisions.push({
      id: "dec-channel-station",
      priority: "info",
      domain: "operations",
      title: `Canal leader : ${topChannel.label} (${topChannel.sharePct.toFixed(0)}%) · Station : ${topStation.label}`,
      rationale: `${topStation.label} absorbe ${topStation.quantity} articles préparés (${topStation.sharePct.toFixed(0)}% de la charge).`,
      impactLabel: `${topChannel.orders} cmd sur ${topChannel.label}`,
      actionLabel: "Piloter le POS & les tables",
      actionHref: "/pos",
    })
  }

  return decisions.slice(0, 6)
}

/** Construit un résumé narratif (NLG) clair pour la direction et la soutenance. */
export function buildExecutiveNarrative(input: {
  period: BiPeriod
  kpis: BiKpiSummary
  byProduct: BiRow[]
  byChannel: BiRow[]
  byHour: BiRow[]
}): string {
  const { period, kpis, byProduct, byChannel, byHour } = input
  const periodLabel =
    period === "today"
      ? "Aujourd'hui"
      : period === "7d"
        ? "Sur les 7 derniers jours"
        : period === "30d"
          ? "Sur les 30 derniers jours"
          : "Sur les 90 derniers jours"

  const dir = kpis.revenueDeltaPct >= 0 ? "en hausse" : "en baisse"
  const topProd = byProduct[0]?.label ?? "—"
  const topChannel = byChannel[0]?.label ?? "—"
  const peakHour = [...byHour].sort((a, b) => b.orders - a.orders)[0]?.label ?? "19h–21h"

  return `${periodLabel}, l'ERP a collecté ${kpis.totalOrders} commandes actives pour un chiffre d'affaires de ${kpis.totalRevenue.toLocaleString("fr-FR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} € (${dir} de ${Math.abs(kpis.revenueDeltaPct).toFixed(1)}% vs période précédente) et un panier moyen de ${kpis.avgBasket.toFixed(2)} €. Le produit phare est « ${topProd} », le canal principal est « ${topChannel} », avec un pic opérationnel autour de ${peakHour}. La marge brute estimée atteint ${kpis.estimatedMarginPct.toFixed(1)}%.`
}

/** Jeu de données réaliste de repli uniquement si Supabase n'est pas joignable (ex. mode démo hors-ligne). */
export function buildDemoBiPayload(
  period: BiPeriod,
  filters: { channel: string; station: string },
  queryLatencyMs: number,
): BiPayload {
  const mult = period === "today" ? 0.16 : period === "7d" ? 1 : period === "30d" ? 4.1 : 11.8
  const scale = (n: number) => round2(n * mult)
  const scaleInt = (n: number) => Math.max(1, Math.round(n * mult))

  const today = new Date()
  const dayCount = period === "today" ? 1 : period === "7d" ? 7 : period === "30d" ? 14 : 21
  const dayWeights = [0.85, 0.92, 0.96, 1.08, 1.32, 1.48, 1.18]
  const byDayRaw: BiRow[] = Array.from({ length: dayCount }, (_, i) => {
    const d = new Date(today)
    d.setDate(today.getDate() - (dayCount - 1 - i))
    const w = dayWeights[d.getDay()] ?? 1
    const orders = Math.max(4, Math.round(28 * w * (period === "90d" ? 2.4 : period === "30d" ? 1.5 : 1)))
    const rev = round2(orders * (38.5 + (i % 4) * 2.1))
    const qty = Math.round(orders * 3.1)
    return {
      key: d.toISOString().slice(0, 10),
      label: d.toLocaleDateString("fr-FR", { day: "2-digit", month: "2-digit" }),
      revenue: rev,
      orders,
      avgBasket: round2(rev / orders),
      quantity: qty,
      estimatedMargin: round2(rev * 0.64),
      sharePct: 0,
    }
  })
  const totalDayRev = byDayRaw.reduce((s, r) => s + r.revenue, 0) || 1
  const byDay = byDayRaw.map((r) => ({ ...r, sharePct: round2((r.revenue / totalDayRev) * 100) }))

  const hoursSpec = [
    ["11h", 0.04], ["12h", 0.11], ["13h", 0.13], ["14h", 0.08],
    ["15h", 0.04], ["16h", 0.03], ["17h", 0.05], ["18h", 0.1],
    ["19h", 0.16], ["20h", 0.14], ["21h", 0.08], ["22h", 0.04],
  ] as const
  const totalOrders = byDay.reduce((s, r) => s + r.orders, 0)
  const totalRevenue = round2(byDay.reduce((s, r) => s + r.revenue, 0))
  const totalItemsSold = byDay.reduce((s, r) => s + r.quantity, 0)

  const byHour: BiRow[] = hoursSpec.map(([h, share]) => {
    const orders = Math.max(1, Math.round(totalOrders * share))
    const revenue = round2(totalRevenue * share)
    const quantity = Math.max(1, Math.round(totalItemsSold * share))
    return {
      key: h,
      label: h,
      revenue,
      orders,
      avgBasket: round2(revenue / orders),
      quantity,
      estimatedMargin: round2(revenue * 0.64),
      sharePct: round2(share * 100),
    }
  })

  const weekdayLabels = ["Lun", "Mar", "Mer", "Jeu", "Ven", "Sam", "Dim"]
  const weekdayShares = [0.1, 0.11, 0.12, 0.14, 0.19, 0.21, 0.13]
  const byWeekday: BiRow[] = weekdayLabels.map((lbl, idx) => {
    const s = weekdayShares[idx]!
    const orders = Math.max(1, Math.round(totalOrders * s))
    const revenue = round2(totalRevenue * s)
    return {
      key: String(idx),
      label: lbl,
      revenue,
      orders,
      avgBasket: round2(revenue / orders),
      quantity: Math.round(totalItemsSold * s),
      estimatedMargin: round2(revenue * 0.64),
      sharePct: round2(s * 100),
    }
  })

  const catSpec = [
    ["grillades", "Grillades", 0.28, 0.62],
    ["entrees", "Entrées & Mezzés", 0.19, 0.72],
    ["plats", "Plats Syriens", 0.18, 0.64],
    ["cold-drinks", "Boissons & Cocktails", 0.14, 0.78],
    ["desserts", "Desserts & Gaufres", 0.11, 0.7],
    ["shisha", "Chicha Lounge", 0.1, 0.8],
  ] as const
  const byCategory: BiRow[] = catSpec.map(([slug, label, s, marginRatio]) => {
    const revenue = round2(totalRevenue * s)
    const orders = Math.max(1, Math.round(totalOrders * s))
    const quantity = Math.max(1, Math.round(totalItemsSold * s))
    return {
      key: slug,
      label,
      revenue,
      orders,
      avgBasket: round2(revenue / orders),
      quantity,
      estimatedMargin: round2(revenue * marginRatio),
      sharePct: round2(s * 100),
    }
  })

  const prodSpec = [
    ["Grill Mix Jannat", "Grillades", 0.14, 18.9, 0.62],
    ["Shawarma Poulet", "Plats Syriens", 0.12, 11.5, 0.66],
    ["Assiette Mezzé Royal", "Entrées & Mezzés", 0.11, 14.5, 0.72],
    ["Kebab Halabi", "Grillades", 0.1, 16.5, 0.63],
    ["Houmous Maison", "Entrées & Mezzés", 0.08, 6.5, 0.76],
    ["Waffle Pistache Dubaï", "Desserts & Gaufres", 0.08, 9.9, 0.71],
    ["Limonade Menthe Citron", "Boissons & Cocktails", 0.07, 4.9, 0.82],
    ["Chicha Double Pomme", "Chicha Lounge", 0.07, 15.0, 0.82],
    ["Manakish Zaatar", "Entrées & Mezzés", 0.06, 7.5, 0.74],
    ["Tajine Agneau", "Plats Syriens", 0.05, 19.5, 0.58],
  ] as const
  const byProduct = classifyMenuEngineering(
    prodSpec.map(([name, cat, s, unitPrice, marginRatio], idx) => {
      const revenue = round2(totalRevenue * s)
      const quantity = Math.max(1, Math.round(revenue / unitPrice))
      const orders = Math.max(1, Math.round(quantity * 0.78))
      return {
        key: `demo-p-${idx}`,
        label: name,
        category: cat,
        revenue,
        orders,
        avgBasket: round2(revenue / orders),
        quantity,
        estimatedMargin: round2(revenue * marginRatio),
        sharePct: round2(s * 100),
      }
    }),
  )

  const channelSpec = [
    ["qr", "Menu QR Table", 0.41],
    ["server", "Prise Serveur", 0.27],
    ["pos", "Caisse / POS", 0.2],
    ["delivery", "Livraison & Web", 0.12],
  ] as const
  const byChannel: BiRow[] = channelSpec.map(([key, label, s]) => {
    const revenue = round2(totalRevenue * s)
    const orders = Math.max(1, Math.round(totalOrders * s))
    return {
      key,
      label,
      revenue,
      orders,
      avgBasket: round2(revenue / orders),
      quantity: Math.round(totalItemsSold * s),
      estimatedMargin: round2(revenue * 0.65),
      sharePct: round2(s * 100),
    }
  })

  const stationSpec = [
    ["KITCHEN", "Cuisine (KDS)", 0.62, 0.62],
    ["BAR", "Bar & Boissons", 0.24, 0.76],
    ["SHISHA", "Lounge Chicha", 0.14, 0.81],
  ] as const
  const byStation: BiRow[] = stationSpec.map(([key, label, s, mr]) => {
    const revenue = round2(totalRevenue * s)
    const orders = Math.max(1, Math.round(totalOrders * s))
    return {
      key,
      label,
      revenue,
      orders,
      avgBasket: round2(revenue / orders),
      quantity: Math.round(totalItemsSold * s),
      estimatedMargin: round2(revenue * mr),
      sharePct: round2(s * 100),
    }
  })

  const paySpec = [
    ["card", "Carte bancaire", 0.54],
    ["cash", "Espèces", 0.31],
    ["online", "Paiement en ligne / Stripe", 0.15],
  ] as const
  const byPaymentMethod: BiRow[] = paySpec.map(([key, label, s]) => {
    const revenue = round2(totalRevenue * s)
    const orders = Math.max(1, Math.round(totalOrders * s))
    return {
      key,
      label,
      revenue,
      orders,
      avgBasket: round2(revenue / orders),
      quantity: orders,
      estimatedMargin: round2(revenue * 0.65),
      sharePct: round2(s * 100),
    }
  })

  const slotLabels = ["11h–13h", "13h–15h", "15h–17h", "17h–19h", "19h–21h", "21h–23h"]
  const slotFactors = [0.65, 0.85, 0.3, 0.75, 1.35, 0.6]
  const heatmap: BiHeatmapCell[] = []
  for (let wd = 0; wd < 7; wd++) {
    for (let sl = 0; sl < 6; sl++) {
      const f = (weekdayShares[wd]! / 0.14) * slotFactors[sl]!
      const orders = Math.max(1, Math.round((totalOrders / 42) * f))
      heatmap.push({
        weekdayIndex: wd,
        weekdayLabel: weekdayLabels[wd]!,
        slotIndex: sl,
        slotLabel: slotLabels[sl]!,
        orders,
        revenue: round2(orders * 41.2),
      })
    }
  }

  const totalExpenses = scale(2150)
  const estimatedGrossMargin = round2(totalRevenue * 0.66 - totalExpenses * 0.25)
  const kpis: BiKpiSummary = {
    totalRevenue,
    revenueDeltaPct: 8.4,
    totalOrders,
    ordersDeltaPct: 6.2,
    avgBasket: totalOrders > 0 ? round2(totalRevenue / totalOrders) : 0,
    avgBasketDeltaPct: 2.1,
    totalItemsSold,
    totalExpenses,
    estimatedGrossMargin: Math.max(0, estimatedGrossMargin),
    estimatedMarginPct: totalRevenue > 0 ? round2((Math.max(0, estimatedGrossMargin) / totalRevenue) * 100) : 0,
    cancelledOrders: scaleInt(4),
    cancellationRatePct: round2((scaleInt(4) / Math.max(1, totalOrders)) * 100),
    activeTablesCount: 11,
    totalTablesCount: 18,
    tableOccupancyPct: 61.1,
    reservationsCount: scaleInt(24),
    lowStockCount: 3,
    outOfStockCount: 1,
    inventoryValue: 6840,
  }

  const collectionSources: ErpCollectionSource[] = [
    { id: "orders", label: "Commandes ERP", module: "POS / QR / Serveur", table: "orders", recordsCollected: totalOrders, status: "fallback", purpose: "CA, trafic, canaux, horaires" },
    { id: "order_items", label: "Lignes vendues", module: "Production KDS", table: "order_items", recordsCollected: totalItemsSold, status: "fallback", purpose: "Menu Engineering & stations" },
    { id: "products", label: "Catalogue produits", module: "Menu Admin", table: "products", recordsCollected: 68, status: "fallback", purpose: "Catégories, prix & stocks" },
    { id: "payments", label: "Encaissements", module: "Caisse & Stripe", table: "payments", recordsCollected: Math.round(totalOrders * 0.94), status: "fallback", purpose: "Modes de paiement & trésorerie" },
    { id: "expenses", label: "Dépenses & sorties", module: "Finance", table: "expenses", recordsCollected: scaleInt(14), status: "fallback", purpose: "Calcul marge nette & alertes" },
    { id: "ingredients", label: "Stocks & ingrédients", module: "Inventaire", table: "ingredients", recordsCollected: 42, status: "fallback", purpose: "Ruptures & réapprovisionnement" },
    { id: "tables", label: "Tables & sessions", module: "Plan de salle", table: "restaurant_tables", recordsCollected: 18, status: "fallback", purpose: "Taux d'occupation en direct" },
    { id: "reservations", label: "Réservations", module: "Accueil & CRM", table: "reservations", recordsCollected: kpis.reservationsCount, status: "fallback", purpose: "Prévision de charge" },
  ]

  const dimensions: Record<BiDimensionId, BiRow[]> = {
    day: byDay,
    hour: byHour,
    weekday: byWeekday,
    category: byCategory,
    product: byProduct,
    channel: byChannel,
    station: byStation,
    paymentMethod: byPaymentMethod,
  }

  return {
    ok: true,
    source: "demo-fallback",
    period,
    generatedAt: new Date().toISOString(),
    queryLatencyMs,
    filters,
    kpis,
    collectionSources,
    totalRecordsCollected: collectionSources.reduce((s, c) => s + c.recordsCollected, 0),
    dimensions,
    heatmap,
    decisions: generateBiDecisions({
      kpis,
      byProduct,
      byCategory,
      byChannel,
      byHour,
      byStation,
    }),
    executiveNarrative: buildExecutiveNarrative({
      period,
      kpis,
      byProduct,
      byChannel,
      byHour,
    }),
  }
}
