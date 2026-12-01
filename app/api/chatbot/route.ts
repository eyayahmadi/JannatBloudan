import { type NextRequest, NextResponse } from "next/server"

import { getRestaurantOperationalContext } from "@/lib/agent-context/context"
import { vectorBackendLabel } from "@/lib/agent-memory/pinecone"
import { formatRagBlock, getClientMemory, ingestUserMessage } from "@/lib/agent-memory/store"
import { logAgentExecution } from "@/lib/ai/observability"
import {
  PROMPT_REGISTRY,
  authorizeAgentTool,
  guardAgentInput,
  sanitizeUntrustedContextData,
  validateAgentOutput,
} from "@/lib/ai/agentops"
import { requireAdmin } from "@/lib/auth/admin-api"
import { chatCompletion, isLlmConfigured } from "@/lib/llm/chat"
import { appendChatTurns, loadChatHistory } from "@/lib/redis/chat-session"
import { SITE } from "@/lib/site-config"
import { hasServerSupabaseEnv } from "@/lib/supabase/config"
import { createClient } from "@/lib/supabase/server"

type Role = "client" | "admin"
type Lang = "fr" | "en" | "de" | "ar"
type ClientIntent =
  | "salutation"
  | "faire_commande"
  | "demande_menu"
  | "recommandation_plat"
  | "reservation"
  | "livraison"
  | "evenements"
  | "allergenes_halal"
  | "infos_restaurant"

type AdminIntent =
  | "synthese_globale"
  | "ventes_ca"
  | "stock_rupture"
  | "reservations_events"
  | "anomalies_audit"

type QuickAction = {
  label: string
  href: string
}

type Sentiment = {
  label: "POSITIVE" | "NEGATIVE" | "NEUTRAL"
  score: number
}

type LiveProduct = {
  name: string
  price: number
  is_popular?: boolean | null
}

type AdminLiveSnapshot = {
  ordersToday: number
  revenueToday: number
  orders7d: number
  revenue7d: number
  lowStockItems: Array<{ name: string; stock: number; threshold: number }>
  upcomingReservations: number
  upcomingEvents: number
  recentAudits: number
  source: "supabase" | "fallback"
}

const ARABIC_RANGE = /[\u0600-\u06FF]/

function detectLang(text: string): Lang {
  const t = text.toLowerCase()
  if (ARABIC_RANGE.test(text)) return "ar"

  if (
    [
      "ich",
      "bestellen",
      "essen",
      "kann",
      "mochte",
      "möchte",
      "bitte",
      "hallo",
      "guten",
      "wo ",
      "wann",
      "uhr",
      "speisekarte",
      "empfehlen",
      "reservieren",
      "lieferung",
      "öffnungszeiten",
    ].some((w) => t.includes(w))
  ) {
    return "de"
  }

  if (
    [
      "can ",
      "order",
      "open",
      "where",
      "menu",
      "please",
      "hello",
      "hi ",
      "recommend",
      "book ",
      "table",
      "delivery",
      "halal",
      "hours",
    ].some((w) => t.includes(w))
  ) {
    return "en"
  }

  return "fr"
}

function detectClientIntent(text: string): ClientIntent {
  const t = text.toLowerCase()

  if (["reserv", "réserv", "tisch", "table", "حجز", "طاولة"].some((w) => t.includes(w))) {
    return "reservation"
  }
  if (["livr", "deliver", "liefer", "توصيل", "دليفري"].some((w) => t.includes(w))) {
    return "livraison"
  }
  if (["event", "événem", "evenem", "soirée", "soiree", "fête", "privat", "حفل", "مناسبة"].some((w) => t.includes(w))) {
    return "evenements"
  }
  if (["halal", "allerg", "vegan", "végét", "veget", "gluten", "حلال", "نباتي", "حساسية"].some((w) => t.includes(w))) {
    return "allergenes_halal"
  }
  if (["recommend", "recommande", "empfehlen", "suggest", "populaire", "meilleur", "spécialité", "specialite", "تقترح", "تنصح", "الأكثر"].some((w) => t.includes(w))) {
    return "recommandation_plat"
  }
  if (["commande", "comande", "order", "bestellen", "panier", "اطلب", "أطلب", "طلب"].some((w) => t.includes(w))) {
    return "faire_commande"
  }
  if (["menu", "carte", "plat", "plats", "essen", "speisekarte", "prix", "price", "منيو", "قائمة", "أكل"].some((w) => t.includes(w))) {
    return "demande_menu"
  }
  if (["hour", "hours", "open", "horaire", "ouvert", "adresse", "address", "tel", "phone", "whatsapp", "wo", "wann", "où", "وين", "عنوان", "ساعات"].some((w) => t.includes(w))) {
    return "infos_restaurant"
  }
  return "salutation"
}

function detectAdminIntent(text: string): AdminIntent {
  const t = text.toLowerCase()
  if (["stock", "rupture", "ingrédient", "ingredient", "fournisseur", "achat", "inventaire"].some((w) => t.includes(w))) {
    return "stock_rupture"
  }
  if (["ca ", "chiffre", "vente", "revenu", "caisse", "finance", "facture", "tva", "paiement"].some((w) => t.includes(w))) {
    return "ventes_ca"
  }
  if (["réserv", "reserv", "événement", "evenement", "table", "event"].some((w) => t.includes(w))) {
    return "reservations_events"
  }
  if (["anomal", "audit", "risque", "alerte", "sécurité", "securite", "erreur", "fraude"].some((w) => t.includes(w))) {
    return "anomalies_audit"
  }
  return "synthese_globale"
}

function analyzeSentiment(text: string): Sentiment {
  const t = text.toLowerCase()
  if (["merci", "good", "great", "excellent", "danke", "super", "parfait", "ممتاز", "شكرا", "top"].some((w) => t.includes(w))) {
    return { label: "POSITIVE", score: 0.9 }
  }
  if (["bad", "problem", "problème", "late", "retard", "schlecht", "erreur", "سيء", "غالي"].some((w) => t.includes(w))) {
    return { label: "NEGATIVE", score: 0.8 }
  }
  return { label: "NEUTRAL", score: 0.6 }
}

async function fetchLiveProducts(): Promise<LiveProduct[]> {
  if (!hasServerSupabaseEnv()) return []
  try {
    const supabase = await createClient()
    const { data } = await supabase
      .from("products")
      .select("name, price, is_popular")
      .eq("is_available", true)
      .order("is_popular", { ascending: false })
      .limit(10)
    return (data ?? []).map((p: any) => ({
      name: String(p.name ?? ""),
      price: Number(p.price ?? 0),
      is_popular: Boolean(p.is_popular),
    })).filter((p) => p.name.length > 0)
  } catch {
    return []
  }
}

async function fetchAdminLiveSnapshot(): Promise<AdminLiveSnapshot> {
  if (!hasServerSupabaseEnv()) {
    return {
      ordersToday: 0,
      revenueToday: 0,
      orders7d: 0,
      revenue7d: 0,
      lowStockItems: [],
      upcomingReservations: 0,
      upcomingEvents: 0,
      recentAudits: 0,
      source: "fallback",
    }
  }

  try {
    const supabase = await createClient()
    const now = new Date()
    const startToday = new Date(now)
    startToday.setHours(0, 0, 0, 0)
    const start7d = new Date(now.getTime() - 7 * 86400000)
    const todayDate = now.toISOString().slice(0, 10)

    const [ordersRes, lowStockRes, resvRes, eventsRes, auditRes] = await Promise.all([
      supabase
        .from("orders")
        .select("total, created_at, status")
        .gte("created_at", start7d.toISOString())
        .limit(500),
      supabase
        .from("ingredients")
        .select("name, stock_quantity, min_stock_level")
        .limit(200),
      supabase
        .from("table_reservations")
        .select("id", { count: "exact", head: true })
        .gte("reservation_date", todayDate),
      supabase
        .from("events")
        .select("id", { count: "exact", head: true })
        .gte("event_date", todayDate),
      supabase
        .from("audit_logs")
        .select("id", { count: "exact", head: true })
        .gte("created_at", start7d.toISOString()),
    ])

    const rows = ordersRes.data ?? []
    let ordersToday = 0
    let revenueToday = 0
    let orders7d = 0
    let revenue7d = 0

    for (const o of rows as Array<{ total?: number | string; created_at?: string; status?: string }>) {
      if (o.status === "cancelled") continue
      const amount = Number(o.total ?? 0)
      orders7d += 1
      revenue7d += Number.isFinite(amount) ? amount : 0
      if (o.created_at && new Date(o.created_at) >= startToday) {
        ordersToday += 1
        revenueToday += Number.isFinite(amount) ? amount : 0
      }
    }

    const lowStockItems = (lowStockRes.data ?? [])
      .map((i: any) => ({
        name: String(i.name ?? ""),
        stock: Number(i.stock_quantity ?? 0),
        threshold: Number(i.min_stock_level ?? 5),
      }))
      .filter((i) => i.name && i.stock <= i.threshold)
      .sort((a, b) => a.stock - b.stock)
      .slice(0, 6)

    return {
      ordersToday,
      revenueToday: Math.round(revenueToday * 100) / 100,
      orders7d,
      revenue7d: Math.round(revenue7d * 100) / 100,
      lowStockItems,
      upcomingReservations: resvRes.count ?? 0,
      upcomingEvents: eventsRes.count ?? 0,
      recentAudits: auditRes.count ?? 0,
      source: "supabase",
    }
  } catch {
    return {
      ordersToday: 0,
      revenueToday: 0,
      orders7d: 0,
      revenue7d: 0,
      lowStockItems: [],
      upcomingReservations: 0,
      upcomingEvents: 0,
      recentAudits: 0,
      source: "fallback",
    }
  }
}

function clientQuickActions(intent: ClientIntent, lang: Lang): QuickAction[] {
  const labels = {
    menu: { fr: "Voir la carte", en: "View menu", de: "Speisekarte", ar: "عرض القائمة" }[lang],
    reserve: { fr: "Réserver une table", en: "Book a table", de: "Tisch reservieren", ar: "احجز طاولة" }[lang],
    delivery: { fr: "Commander en livraison", en: "Order delivery", de: "Lieferung bestellen", ar: "اطلب توصيل" }[lang],
    events: { fr: "Voir les événements", en: "View events", de: "Events ansehen", ar: "عرض الفعاليات" }[lang],
  }

  switch (intent) {
    case "reservation":
      return [
        { label: labels.reserve, href: "/reservation" },
        { label: labels.menu, href: "/menu" },
      ]
    case "livraison":
    case "faire_commande":
      return [
        { label: labels.delivery, href: "/delivery" },
        { label: labels.menu, href: "/menu" },
      ]
    case "evenements":
      return [
        { label: labels.events, href: "/events" },
        { label: labels.reserve, href: "/reservation" },
      ]
    default:
      return [
        { label: labels.menu, href: "/menu" },
        { label: labels.reserve, href: "/reservation" },
        { label: labels.delivery, href: "/delivery" },
      ]
  }
}

function buildClientFallbackReply(
  intent: ClientIntent,
  lang: Lang,
  products: LiveProduct[],
): string {
  const topList =
    products.length > 0
      ? products
          .slice(0, 4)
          .map((p) => (p.price > 0 ? `${p.name} (${p.price.toFixed(2)} €)` : p.name))
          .join(", ")
      : "Shawarma, Mezzés orientaux, Grillades au feu de bois, Manakish, Baklava"

  switch (intent) {
    case "demande_menu":
      return {
        fr: `Voici quelques spécialités de ${SITE.name} : ${topList}. Vous pouvez parcourir toute notre carte interactive avec photos et options sur la page Menu.`,
        en: `Here are some specialties at ${SITE.name}: ${topList}. Explore the full interactive menu with photos and options on our Menu page.`,
        de: `Hier sind einige Spezialitäten von ${SITE.name}: ${topList}. Entdecken Sie die komplette Speisekarte mit Fotos auf unserer Menüseite.`,
        ar: `إليك بعض أطباق ${SITE.name} المميزة: ${topList}. يمكنك تصفح القائمة الكاملة مع الصور والأسعار في صفحة القائمة.`,
      }[lang]
    case "recommandation_plat":
      return {
        fr: `Le chef vous recommande nos incontournables : ${topList}. Dites-moi si vous préférez grillades, végétarien, épicé ou desserts orientaux pour affiner !`,
        en: `Our chef recommends: ${topList}. Tell me if you prefer grilled dishes, vegetarian, spicy, or Syrian desserts and I'll tailor it!`,
        de: `Unser Küchenchef empfiehlt: ${topList}. Sagen Sie mir gern, ob Sie Grillgerichte, vegetarisch, scharf oder Desserts bevorzugen!`,
        ar: `ينصحك الشيف بأطباقنا الأكثر طلباً: ${topList}. أخبرني إن كنت تفضل المشاوي أو الأطباق النباتية أو الحلويات الشامية لأقترح لك الأنسب!`,
      }[lang]
    case "reservation":
      return {
        fr: `Vous pouvez réserver votre table en quelques secondes en ligne (salle, terrasse ou espace VIP) ou nous appeler au ${SITE.contact.phoneDisplay}.`,
        en: `You can book your table online in seconds (main room, terrace, or VIP) or call us at ${SITE.contact.phoneDisplay}.`,
        de: `Sie können Ihren Tisch in Sekunden online reservieren oder uns unter ${SITE.contact.phoneDisplay} anrufen.`,
        ar: `يمكنك حجز طاولتك عبر الإنترنت خلال ثوانٍ أو الاتصال بنا على ${SITE.contact.phoneDisplay}.`,
      }[lang]
    case "livraison":
    case "faire_commande":
      return {
        fr: `Pour commander à emporter ou en livraison, choisissez vos plats depuis la page Livraison avec suivi en temps réel. Sur place, scannez simplement le QR code de votre table !`,
        en: `For delivery or takeaway, pick your dishes on our Delivery page with live tracking. Dining in? Just scan your table QR code!`,
        de: `Für Lieferung oder Abholung bestellen Sie einfach auf unserer Lieferseite mit Live-Tracking. Im Restaurant scannen Sie einfach den Tisch-QR-Code!`,
        ar: `للطلب والتوصيل المباشر مع التتبع الفوري، انتقل إلى صفحة التوصيل. وإذا كنت في المطعم، امسح رمز QR على طاولتك!`,
      }[lang]
    case "evenements":
      return {
        fr: `${SITE.name} organise des soirées orientales et accueille vos événements privés (anniversaires, dîners de groupe). Consultez notre calendrier d'événements pour réserver vos places.`,
        en: `${SITE.name} hosts oriental evenings and private events (birthdays, group dinners). Check our Events page to reserve seats.`,
        de: `${SITE.name} veranstaltet orientalische Abende und private Feiern. Schauen Sie in unseren Event-Kalender.`,
        ar: `يستضيف مطعم ${SITE.name} سهرات شرقية ومناسبات خاصة. تصفح صفحة الفعاليات لحجز تذاكرك.`,
      }[lang]
    case "allergenes_halal":
      return {
        fr: `Toute notre cuisine syrienne est préparée avec des ingrédients halal soigneusement sélectionnés, avec de nombreuses options végétariennes (houmous, falafel, moutabbal, fattoush). Signalez toute allergie lors de votre commande.`,
        en: `Our Syrian cuisine uses carefully selected halal ingredients, with plenty of vegetarian options (hummus, falafel, moutabbal, fattoush). Let us know any allergies when ordering.`,
        de: `Unsere syrische Küche verwendet sorgfältig ausgewählte Halal-Zutaten sowie viele vegetarische Spezialitäten (Hummus, Falafel, Fattoush). Bitte teilen Sie uns Allergien bei der Bestellung mit.`,
        ar: `جميع أطباقنا الشامية محضّرة بمكونات حلال مختارة بعناية، مع خيارات نباتية متنوعة (حمص، فلافل، متبل، فتوش). يرجى ذكر أي حساسية عند الطلب.`,
      }[lang]
    case "infos_restaurant":
      return {
        fr: `${SITE.name} vous accueille au ${SITE.address.full}.\nHoraires : Lun–Jeu & Dim 10h00–00h00 · Ven & Sam 10h00–02h00.\nTéléphone : ${SITE.contact.phoneDisplay}.`,
        en: `${SITE.name} is located at ${SITE.address.full}.\nHours: Mon–Thu & Sun 10:00–24:00 · Fri & Sat 10:00–02:00.\nPhone: ${SITE.contact.phoneDisplay}.`,
        de: `${SITE.name} finden Sie in der ${SITE.address.full}.\nÖffnungszeiten: Mo–Do & So 10:00–24:00 Uhr · Fr & Sa 10:00–02:00 Uhr.\nTelefon: ${SITE.contact.phoneDisplay}.`,
        ar: `نرحب بكم في ${SITE.name} — العنوان: ${SITE.address.full}.\nأوقات العمل: الإثنين–الخميس والأحد 10:00–00:00 · الجمعة والسبت 10:00–02:00.\nالهاتف: ${SITE.contact.phoneDisplay}.`,
      }[lang]
    default:
      return {
        fr: `Bonjour et bienvenue chez ${SITE.name} ! Je peux vous présenter notre carte, vous recommander un plat, réserver une table ou lancer une livraison. Comment puis-je vous aider ?`,
        en: `Hello and welcome to ${SITE.name}! I can show you our menu, recommend a dish, help book a table, or guide your delivery order. How can I help?`,
        de: `Hallo und willkommen bei ${SITE.name}! Ich helfe Ihnen gern bei der Speisekarte, Empfehlungen, Tischreservierung oder Lieferung. Wie kann ich helfen?`,
        ar: `مرحباً بكم في مطعم ${SITE.name}! يمكنني مساعدتكم في تصفح القائمة، اقتراح أطباق مميزة، حجز طاولة أو طلب توصيل. كيف أساعدك اليوم؟`,
      }[lang]
  }
}

function buildAdminFallbackReply(
  intent: AdminIntent,
  snapshot: AdminLiveSnapshot,
  rushLevel: string,
): { reply: string; agentUsed: string; quickActions: QuickAction[] } {
  const eur = (v: number) => `${v.toFixed(2)} €`
  const stockSummary =
    snapshot.lowStockItems.length > 0
      ? snapshot.lowStockItems
          .map((i) => `• ${i.name} : ${i.stock} restants (seuil ${i.threshold})`)
          .join("\n")
      : "• Aucune alerte critique détectée en base."

  switch (intent) {
    case "stock_rupture":
      return {
        agentUsed: "agent_stock",
        reply: `Analyse Agent Stock (${snapshot.source === "supabase" ? "données live Supabase" : "mode hors-ligne"}) :\n\nAlertes détectées (${snapshot.lowStockItems.length}) :\n${stockSummary}\n\nAction recommandée : vérifier les achats à prévoir et valider les factures fournisseurs en attente.`,
        quickActions: [
          { label: "Ouvrir Inventaire", href: "/admin/inventory" },
          { label: "Achats à prévoir", href: "/admin/purchases" },
          { label: "Factures fournisseurs", href: "/admin/supplier-invoices" },
        ],
      }
    case "ventes_ca":
      return {
        agentUsed: "agent_analytics",
        reply: `Synthèse Finance & Ventes (${snapshot.source === "supabase" ? "données live Supabase" : "mode hors-ligne"}) :\n\n• Aujourd'hui : ${snapshot.ordersToday} commande(s) — ${eur(snapshot.revenueToday)}\n• Sur 7 jours : ${snapshot.orders7d} commande(s) — ${eur(snapshot.revenue7d)}\n• Charge opérationnelle estimée : ${rushLevel}\n\nPour la ventilation Cash / Carte / Lieferando / Wolt et la clôture TVA, consultez Caisse & Rapports.`,
        quickActions: [
          { label: "Ouvrir la Caisse", href: "/caisse" },
          { label: "Rapports détaillés", href: "/admin/reports" },
          { label: "Finance & TVA", href: "/admin/finance" },
        ],
      }
    case "reservations_events":
      return {
        agentUsed: "agent_reservation",
        reply: `État Réservations & Événements (live) :\n\n• Réservations à venir : ${snapshot.upcomingReservations}\n• Événements programmés : ${snapshot.upcomingEvents}\n• Niveau de charge actuel : ${rushLevel}\n\nPensez à anticiper les mises en place cuisine/bar si le taux de remplissage dépasse 75 %.`,
        quickActions: [
          { label: "Réservations IA", href: "/admin/ai/reservation" },
          { label: "Calendrier événements", href: "/admin/events/calendar" },
          { label: "Plan de salle", href: "/server/tables" },
        ],
      }
    case "anomalies_audit":
      return {
        agentUsed: "agent_anomaly",
        reply: `Contrôle Audit & Anomalies (7 derniers jours) :\n\n• Événements tracés dans audit_logs : ${snapshot.recentAudits}\n• Alertes stock actives : ${snapshot.lowStockItems.length}\n\nToutes les annulations, remises et mouvements caisse sont journalisés de façon immuable.`,
        quickActions: [
          { label: "Journal d'audit", href: "/admin/audit-log" },
          { label: "Détection anomalies", href: "/admin/ai/anomalies" },
          { label: "Coordinateur IA", href: "/admin/ai/coordinator" },
        ],
      }
    default:
      return {
        agentUsed: "agent_coordinator",
        reply: `Synthèse Exécutive Jannat Bloudan (${snapshot.source === "supabase" ? "Live Supabase" : "Hors-ligne"}) :\n\n• Commandes aujourd'hui : ${snapshot.ordersToday} (${eur(snapshot.revenueToday)})\n• Activité 7 jours : ${snapshot.orders7d} commandes (${eur(snapshot.revenue7d)})\n• Alertes stock : ${snapshot.lowStockItems.length}\n• Réservations à venir : ${snapshot.upcomingReservations} · Événements : ${snapshot.upcomingEvents}\n• Traces d'audit (7j) : ${snapshot.recentAudits}\n• Charge créneau actuel : ${rushLevel}`,
        quickActions: [
          { label: "Coordinateur Multi-Agents", href: "/admin/ai/coordinator" },
          { label: "Rapports live", href: "/admin/reports" },
          { label: "Inventaire", href: "/admin/inventory" },
          { label: "Caisse", href: "/caisse" },
        ],
      }
  }
}

const ADMIN_COPILOT_SYSTEM = PROMPT_REGISTRY.admin_copilot.systemPrompt

const CLIENT_ASSISTANT_SYSTEM = `${PROMPT_REGISTRY.client_assistant.systemPrompt}
Adresse : ${SITE.address.full}, tél. ${SITE.contact.phoneDisplay}, ouvert Lun-Jeu & Dim 10h-00h, Ven-Sam 10h-02h.`

export async function POST(request: NextRequest) {
  const startedAt = Date.now()
  try {
    const body = (await request.json()) as { message?: string; role?: Role; sessionId?: string }
    const message = (body.message ?? "").trim()
    const role: Role = body.role === "admin" ? "admin" : "client"
    const sessionId = typeof body.sessionId === "string" ? body.sessionId.trim() : ""
    const clientKey = sessionId || "anonymous"

    if (!message) {
      return NextResponse.json({ error: "Le message est requis." }, { status: 400 })
    }

    // Security: admin copilot accesses live operational KPIs -> strictly require ADMIN role
    let adminUserId: string | null = null
    if (role === "admin") {
      const guard = await requireAdmin()
      if (!guard.ok) return guard.response
      adminUserId = guard.user.id
    }

    // AgentOps input guardrail (prompt injection, secret/SQL exfiltration, unauthorized mutations)
    const inputGuard = guardAgentInput(message, role)
    if (!inputGuard.allowed) {
      void logAgentExecution({
        agentName: role === "admin" ? "agent_coordinator" : "agent_chatbot",
        input: { role, blockedCategory: inputGuard.category, riskLevel: inputGuard.riskLevel, len: message.length },
        output: { blocked: true, reason: inputGuard.reason },
        latencyMs: Date.now() - startedAt,
        status: "blocked",
        userId: adminUserId,
      })
      return NextResponse.json({
        reply: inputGuard.safeRefusalReply,
        intent: "guardrail_blocked",
        lang: detectLang(message),
        sentiment: { label: "neutral", score: 0 },
        source: "guardrail",
        agentUsed: "agentops_guardrail",
        promptVersion: role === "admin" ? PROMPT_REGISTRY.admin_copilot.version : PROMPT_REGISTRY.client_assistant.version,
        guardrail: {
          blocked: true,
          category: inputGuard.category,
          riskLevel: inputGuard.riskLevel,
        },
        quickActions: [],
      })
    }

    const lang = detectLang(message)
    const sentiment = analyzeSentiment(message)
    const opCtx = getRestaurantOperationalContext()

    if (role === "admin") {
      const toolAuth = authorizeAgentTool("read_admin_kpi_snapshot", "ADMIN")
      if (!toolAuth.authorized) {
        return NextResponse.json({ error: toolAuth.reason }, { status: 403 })
      }
      const adminIntent = detectAdminIntent(message)
      const snapshot = await fetchAdminLiveSnapshot()
      const fallback = buildAdminFallbackReply(adminIntent, snapshot, opCtx.rushLevel)
      let reply = fallback.reply
      let source: "llm" | "rules" = "rules"

      if (isLlmConfigured()) {
        const liveContext = JSON.stringify({
          ordersToday: snapshot.ordersToday,
          revenueTodayEur: snapshot.revenueToday,
          orders7d: snapshot.orders7d,
          revenue7dEur: snapshot.revenue7d,
          lowStockItems: snapshot.lowStockItems,
          upcomingReservations: snapshot.upcomingReservations,
          upcomingEvents: snapshot.upcomingEvents,
          recentAudits7d: snapshot.recentAudits,
          rushLevel: opCtx.rushLevel,
          timeSlot: opCtx.timeSlot,
        })
        const llmText = await chatCompletion(
          [
            {
              role: "system",
              content: `${ADMIN_COPILOT_SYSTEM}\n\n--- Données live Supabase ---\n${liveContext}`,
            },
            { role: "user", content: message },
          ],
          { agentName: fallback.agentUsed, userId: adminUserId },
        )
        if (llmText) {
          reply = llmText
          source = "llm"
        }
      }

      const outCheck = validateAgentOutput(reply, {
        maxOutputChars: PROMPT_REGISTRY.admin_copilot.maxOutputChars,
      })
      reply = outCheck.sanitizedReply

      if (source === "rules") {
        void logAgentExecution({
          agentName: fallback.agentUsed,
          input: { role: "admin", intent: adminIntent, len: message.length, promptVersion: PROMPT_REGISTRY.admin_copilot.version },
          output: { source: "rules", liveData: snapshot.source === "supabase", outputSafe: outCheck.safe },
          latencyMs: Date.now() - startedAt,
          status: "success",
          userId: adminUserId,
        })
      }

      return NextResponse.json({
        reply,
        intent: adminIntent,
        lang,
        sentiment,
        source,
        agentUsed: fallback.agentUsed,
        promptVersion: PROMPT_REGISTRY.admin_copilot.version,
        quickActions: fallback.quickActions,
        liveSnapshot: snapshot,
        operationalContext: {
          rushLevel: opCtx.rushLevel,
          loadIndex: opCtx.loadIndex,
          timeSlot: opCtx.timeSlot,
        },
      })
    }

    // Client flow
    const intent = detectClientIntent(message)
    const agentUsed =
      intent === "recommandation_plat"
        ? "agent_recommendation"
        : intent === "reservation"
          ? "agent_reservation"
          : "agent_chatbot"

    const [products, memBefore] = await Promise.all([
      fetchLiveProducts(),
      clientKey !== "anonymous" ? getClientMemory(clientKey) : Promise.resolve(null),
    ])

    let reply = buildClientFallbackReply(intent, lang, products)
    let source: "llm" | "rules" = "rules"

    if (isLlmConfigured()) {
      const history = await loadChatHistory(sessionId)
      const catalogBlock =
        products.length > 0
          ? `\n--- Plats disponibles (base live) ---\n${products
              .map((p) => `- ${p.name}${p.price > 0 ? ` (${p.price.toFixed(2)} €)` : ""}`)
              .join("\n")}`
          : ""
      const contextBlock = `\n--- Contexte opérationnel ---\nCharge: ${opCtx.rushLevel} (${opCtx.loadIndex}/100), créneau: ${opCtx.timeSlot}. ${opCtx.hints.join(" ")}`
      const ragBlock =
        memBefore && clientKey !== "anonymous"
          ? `\n--- Mémoire client (RAG / ${vectorBackendLabel()}) ---\n${sanitizeUntrustedContextData(formatRagBlock(memBefore, message)).sanitized}`
          : ""

      const llmText = await chatCompletion(
        [
          { role: "system", content: `${CLIENT_ASSISTANT_SYSTEM}${catalogBlock}${contextBlock}${ragBlock}` },
          ...history.map((h) => ({ role: h.role as "user" | "assistant", content: h.content })),
          { role: "user", content: message },
        ],
        { agentName: agentUsed },
      )
      if (llmText) {
        reply = llmText
        source = "llm"
      }
    }

    const clientOutCheck = validateAgentOutput(reply, {
      maxOutputChars: PROMPT_REGISTRY.client_assistant.maxOutputChars,
    })
    reply = clientOutCheck.sanitizedReply

    if (source === "rules") {
      void logAgentExecution({
        agentName: agentUsed,
        input: { role: "client", intent, lang, len: message.length, promptVersion: PROMPT_REGISTRY.client_assistant.version },
        output: { source: "rules", catalogCount: products.length, outputSafe: clientOutCheck.safe },
        latencyMs: Date.now() - startedAt,
        status: "success",
      })
    }

    if (clientKey !== "anonymous") {
      await ingestUserMessage(clientKey, message, sentiment.label)
    }
    if (sessionId) {
      await appendChatTurns(sessionId, message, reply)
    }

    const memAfter = clientKey !== "anonymous" ? await getClientMemory(clientKey) : null

    return NextResponse.json({
      reply,
      intent,
      lang,
      sentiment,
      source,
      agentUsed,
      promptVersion: PROMPT_REGISTRY.client_assistant.version,
      quickActions: clientQuickActions(intent, lang),
      operationalContext: {
        rushLevel: opCtx.rushLevel,
        loadIndex: opCtx.loadIndex,
        timeSlot: opCtx.timeSlot,
      },
      memory: memAfter
        ? {
            tags: Object.keys(memAfter.tasteVector),
            chunksCount: memAfter.chunks.length,
            learningScore: memAfter.learningScore,
            vectorBackend: vectorBackendLabel(),
          }
        : undefined,
    })
  } catch (err) {
    console.error("[api/chatbot] error:", err)
    return NextResponse.json(
      { error: "Impossible de traiter votre demande pour le moment." },
      { status: 500 },
    )
  }
}
