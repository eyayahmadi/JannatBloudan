import crypto from "node:crypto"

export type PiiClassification = "none" | "low" | "medium" | "high"

export interface LineageNode {
  id: string
  layer: "erp_source" | "dataops_transform" | "bi_feature_store" | "ml_agent_consumer"
  label: string
  tableOrModule: string
  pii: PiiClassification
  accessPolicy: string
  freshnessSla: string
  owner: string
}

export interface LineageEdge {
  from: string
  to: string
  transformation: string
}

export const DATAOPS_LINEAGE_GRAPH: {
  version: string
  nodes: LineageNode[]
  edges: LineageEdge[]
} = {
  version: "2.1.0",
  nodes: [
    {
      id: "src_orders",
      layer: "erp_source",
      label: "Commandes ERP (POS / QR / Livraison)",
      tableOrModule: "public.orders",
      pii: "medium",
      accessPolicy: "RLS + RBAC ADMIN/STAFF",
      freshnessSla: "Temps réel (< 5 s)",
      owner: "order-service / Next.js API",
    },
    {
      id: "src_order_items",
      layer: "erp_source",
      label: "Lignes de commandes",
      tableOrModule: "public.order_items",
      pii: "none",
      accessPolicy: "RLS + RBAC ADMIN/STAFF",
      freshnessSla: "Temps réel (< 5 s)",
      owner: "order-service / Next.js API",
    },
    {
      id: "src_payments",
      layer: "erp_source",
      label: "Encaissements Caisse & Stripe",
      tableOrModule: "public.payments",
      pii: "medium",
      accessPolicy: "RLS + RBAC ADMIN/CAISSIER",
      freshnessSla: "Temps réel (< 5 s)",
      owner: "caisse / Stripe webhook",
    },
    {
      id: "src_products",
      layer: "erp_source",
      label: "Catalogue Produits & Stocks",
      tableOrModule: "public.products",
      pii: "none",
      accessPolicy: "Lecture publique, écriture ADMIN",
      freshnessSla: "Temps réel (BroadcastChannel + no-store)",
      owner: "menu-service / Admin Menu",
    },
    {
      id: "src_categories",
      layer: "erp_source",
      label: "Catégories Menu Multilingue",
      tableOrModule: "public.categories",
      pii: "none",
      accessPolicy: "Lecture publique, écriture ADMIN",
      freshnessSla: "Temps réel",
      owner: "menu-service / Admin Menu",
    },
    {
      id: "src_reservations",
      layer: "erp_source",
      label: "Réservations de Tables",
      tableOrModule: "public.reservations",
      pii: "high",
      accessPolicy: "RLS + RBAC ADMIN/STAFF",
      freshnessSla: "Temps réel (< 30 s)",
      owner: "reservation-service",
    },
    {
      id: "src_reviews",
      layer: "erp_source",
      label: "Avis & Notes Clients",
      tableOrModule: "public.reviews",
      pii: "low",
      accessPolicy: "Lecture publique modérée, écriture AUTH",
      freshnessSla: "Quasi temps réel (< 5 min)",
      owner: "Next.js API",
    },
    {
      id: "src_audit_logs",
      layer: "erp_source",
      label: "Journal d'Audit Immuable",
      tableOrModule: "public.audit_logs",
      pii: "medium",
      accessPolicy: "Strictement ADMIN (lecture seule)",
      freshnessSla: "Temps réel",
      owner: "Security / Audit Middleware",
    },
    {
      id: "tf_quality_reconcile",
      layer: "dataops_transform",
      label: "Nettoyage, Déduplication, Intégrité & Réconciliation Financière",
      tableOrModule: "lib/dataops/lineage.ts + lib/ops/devops-dataops-mlops.ts",
      pii: "low",
      accessPolicy: "RBAC ADMIN/STAFF (lecture seule sur données ERP)",
      freshnessSla: "À la demande / CI-CD",
      owner: "DataOps Pipeline",
    },
    {
      id: "tf_rag_embeddings",
      layer: "dataops_transform",
      label: "Ingestion Vectorielle RAG (pgvector 1536d)",
      tableOrModule: "scripts/ingest-embeddings.mjs -> client_memory_embeddings",
      pii: "medium",
      accessPolicy: "Service Role uniquement",
      freshnessSla: "Quotidien (03:00 UTC) ou manuel",
      owner: "DataOps RAG Pipeline",
    },
    {
      id: "store_bi_studio",
      layer: "bi_feature_store",
      label: "Moteur BI Décisionnel & Matrice BCG Menu",
      tableOrModule: "lib/bi/bi-engine.ts -> /api/admin/bi",
      pii: "none",
      accessPolicy: "RBAC ADMIN/STAFF (données agrégées)",
      freshnessSla: "Temps réel à la requête",
      owner: "BI Studio",
    },
    {
      id: "store_feature_store",
      layer: "bi_feature_store",
      label: "Feature Store & Contrôle Qualité 4D",
      tableOrModule: "lib/ops/devops-dataops-mlops.ts -> /api/admin/ops-hub",
      pii: "none",
      accessPolicy: "RBAC ADMIN/STAFF",
      freshnessSla: "Temps réel à la requête",
      owner: "DataOps / MLOps Hub",
    },
    {
      id: "cons_ml_forecast",
      layer: "ml_agent_consumer",
      label: "Modèle ML Prévision Ventes (Seasonal OLS + Validation Glissante)",
      tableOrModule: "lib/ml/sales-forecast-model.ts -> /api/ai/forecast",
      pii: "none",
      accessPolicy: "RBAC ADMIN/STAFF",
      freshnessSla: "Ré-entraînement chronologique à la requête",
      owner: "MLOps Forecasting",
    },
    {
      id: "cons_multi_agent",
      layer: "ml_agent_consumer",
      label: "Coordinateur Multi-Agents IA & Copilote Exécutif",
      tableOrModule: "app/api/ai/coordinator/route.ts + app/api/chatbot/route.ts",
      pii: "low",
      accessPolicy: "RBAC Outils + API + RLS + Guardrails AgentOps",
      freshnessSla: "Temps réel + traces agent_executions",
      owner: "AgentOps / LLMOps",
    },
  ],
  edges: [
    { from: "src_orders", to: "tf_quality_reconcile", transformation: "Déduplication ID + filtrage montants négatifs/statuts" },
    { from: "src_order_items", to: "tf_quality_reconcile", transformation: "Contrôle intégrité référentielle produit/commande" },
    { from: "src_payments", to: "tf_quality_reconcile", transformation: "Réconciliation commandes payées vs encaissements (±0,02 € + contrôle dérive cumulée)" },
    { from: "src_products", to: "tf_quality_reconcile", transformation: "Vérification prix >= 0, stock >= 0, catégories valides" },
    { from: "src_categories", to: "store_bi_studio", transformation: "Agrégation CA par catégorie et canal" },
    { from: "src_reservations", to: "store_feature_store", transformation: "Calcul taux de remplissage et no-show" },
    { from: "src_reviews", to: "tf_rag_embeddings", transformation: "Assainissement anti-injection indirecte + vectorisation sémantique" },
    { from: "src_audit_logs", to: "cons_multi_agent", transformation: "Surveillance anomalies caisse, remises et annulations" },
    { from: "tf_quality_reconcile", to: "store_bi_studio", transformation: "Alimentation KPI financiers, BCG et décisions temps réel" },
    { from: "tf_quality_reconcile", to: "store_feature_store", transformation: "Calcul des features horaires, stocks et anomalies Z-score" },
    { from: "tf_quality_reconcile", to: "cons_ml_forecast", transformation: "Agrégation série temporelle journalière sans fuite future" },
    { from: "store_feature_store", to: "cons_multi_agent", transformation: "Contexte structuré pour agents Stock, Finance, Anomalies" },
    { from: "tf_rag_embeddings", to: "cons_multi_agent", transformation: "Mémoire client pgvector pour recommandations personnalisées" },
  ],
}

export interface RawOrderRecord {
  id: string
  total: number
  status?: string | null
  created_at?: string | null
  channel?: string | null
}

export interface RawPaymentRecord {
  id: string
  order_id: string
  amount: number
  status?: string | null
}

export interface RawOrderItemRecord {
  id: string
  order_id: string
  product_id?: string | null
  quantity?: number | null
  unit_price?: number | null
}

export interface RawProductRecord {
  id: string
  price?: number | null
  category_id?: string | null
}

export interface DeduplicationResult<T> {
  uniqueRows: T[]
  inputCount: number
  duplicateCount: number
}

export function deduplicateById<T extends { id?: string | null }>(rows: T[]): DeduplicationResult<T> {
  const seen = new Set<string>()
  const uniqueRows: T[] = []
  let duplicateCount = 0

  for (const row of rows) {
    const key = String(row.id ?? "").trim()
    if (!key) {
      uniqueRows.push(row)
      continue
    }
    if (seen.has(key)) {
      duplicateCount++
      continue
    }
    seen.add(key)
    uniqueRows.push(row)
  }

  return {
    uniqueRows,
    inputCount: rows.length,
    duplicateCount,
  }
}

export interface CleaningReport {
  validOrders: RawOrderRecord[]
  rejectedCount: number
  reasons: string[]
}

const CANCELLED_STATUSES = new Set(["cancelled", "canceled", "void", "refunded"])

export function cleanAndValidateOrders(rows: RawOrderRecord[]): CleaningReport {
  const validOrders: RawOrderRecord[] = []
  const reasons: string[] = []
  let rejectedCount = 0

  for (const row of rows) {
    const total = Number(row.total)
    const createdAt = row.created_at ? Date.parse(row.created_at) : NaN
    if (!row.id || typeof row.id !== "string") {
      rejectedCount++
      reasons.push("Commande sans identifiant rejetée")
      continue
    }
    if (!Number.isFinite(total) || total < 0) {
      rejectedCount++
      reasons.push(`Commande ${row.id} rejetée (montant invalide: ${String(row.total)})`)
      continue
    }
    if (!Number.isFinite(createdAt)) {
      rejectedCount++
      reasons.push(`Commande ${row.id} rejetée (horodatage invalide)`)
      continue
    }
    validOrders.push({
      ...row,
      total: Math.round(total * 100) / 100,
      status: (row.status ?? "pending").toLowerCase(),
    })
  }

  return { validOrders, rejectedCount, reasons }
}

export interface ReferentialIntegrityReport {
  status: "OK" | "WARNING" | "CRITICAL"
  orphanOrderItemsCount: number
  missingProductRefsCount: number
  orphanPaymentsCount: number
  checkedItems: number
  checkedPayments: number
}

export function checkReferentialIntegrity(input: {
  orders: RawOrderRecord[]
  orderItems?: RawOrderItemRecord[]
  payments: RawPaymentRecord[]
  products?: RawProductRecord[]
}): ReferentialIntegrityReport {
  const orderIds = new Set(input.orders.map((o) => o.id))
  const productIds = new Set((input.products ?? []).map((p) => p.id))
  const items = input.orderItems ?? []

  let orphanOrderItemsCount = 0
  let missingProductRefsCount = 0
  for (const item of items) {
    if (!orderIds.has(item.order_id)) orphanOrderItemsCount++
    if (productIds.size > 0 && item.product_id && !productIds.has(item.product_id)) {
      missingProductRefsCount++
    }
  }

  let orphanPaymentsCount = 0
  for (const payment of input.payments) {
    if (!orderIds.has(payment.order_id)) orphanPaymentsCount++
  }

  const totalViolations = orphanOrderItemsCount + missingProductRefsCount + orphanPaymentsCount
  const status: "OK" | "WARNING" | "CRITICAL" =
    orphanPaymentsCount > 0 || orphanOrderItemsCount > 2
      ? "CRITICAL"
      : totalViolations > 0
        ? "WARNING"
        : "OK"

  return {
    status,
    orphanOrderItemsCount,
    missingProductRefsCount,
    orphanPaymentsCount,
    checkedItems: items.length,
    checkedPayments: input.payments.length,
  }
}

export interface FinancialReconciliationReport {
  status: "OK" | "WARNING" | "CRITICAL"
  activeOrdersCount: number
  reconciledOrdersCount: number
  unmatchedOrdersCount: number
  orphanPaymentsCount: number
  ordersTotalEur: number
  paymentsTotalEur: number
  deltaEur: number
  matchRatePct: number
  perOrderToleranceEur: number
  roundingWithinToleranceCount: number
  cumulativeRoundingDriftEur: number
  cumulativeDriftThresholdEur: number
  cumulativeDriftAlert: boolean
  toleranceJustification: string
  discrepancies: Array<{ orderId: string; orderTotal: number; paidTotal: number; delta: number }>
}

/**
 * Réconciliation financière en lecture seule (ne modifie JAMAIS les données ERP).
 * - Tolérance unitaire de ±0,02 € justifiée uniquement par les arrondis au centime
 *   lors des ventilations TVA Allemagne (19 % / 7 %) et paiements fractionnés (espèces + carte).
 * - Garde-fou anti-masquage : la dérive cumulée des micro-écarts <= 0,02 € est agrégée
 *   et déclenche une alerte dès qu'elle dépasse max(0,50 €, 0,005 € × N commandes).
 */
export function reconcileOrdersVsPayments(
  orders: RawOrderRecord[],
  payments: RawPaymentRecord[],
  toleranceEur = 0.02,
): FinancialReconciliationReport {
  const paidByOrder = new Map<string, number>()
  const orderIds = new Set(orders.map((o) => o.id))
  let orphanPaymentsCount = 0
  let paymentsTotalEur = 0

  for (const p of payments) {
    const status = (p.status ?? "paid").toLowerCase()
    if (status === "failed" || status === "cancelled" || status === "canceled") continue
    const amount = Number(p.amount)
    if (!Number.isFinite(amount) || amount < 0) continue
    paymentsTotalEur += amount
    if (!orderIds.has(p.order_id)) {
      orphanPaymentsCount++
      continue
    }
    paidByOrder.set(p.order_id, (paidByOrder.get(p.order_id) ?? 0) + amount)
  }

  const activeOrders = orders.filter((o) => !CANCELLED_STATUSES.has((o.status ?? "").toLowerCase()))
  let ordersTotalEur = 0
  let reconciledOrdersCount = 0
  let roundingWithinToleranceCount = 0
  let cumulativeRoundingDriftRaw = 0
  const discrepancies: Array<{ orderId: string; orderTotal: number; paidTotal: number; delta: number }> = []

  for (const order of activeOrders) {
    ordersTotalEur += order.total
    const paid = Math.round((paidByOrder.get(order.id) ?? 0) * 100) / 100
    const delta = Math.round((order.total - paid) * 100) / 100
    if (Math.abs(delta) <= toleranceEur) {
      reconciledOrdersCount++
      if (Math.abs(delta) > 0) {
        roundingWithinToleranceCount++
        cumulativeRoundingDriftRaw += delta
      }
    } else {
      discrepancies.push({
        orderId: order.id,
        orderTotal: order.total,
        paidTotal: paid,
        delta,
      })
    }
  }

  const activeOrdersCount = activeOrders.length
  const matchRatePct =
    activeOrdersCount === 0 ? 100 : Math.round((reconciledOrdersCount / activeOrdersCount) * 1000) / 10
  const deltaEur = Math.round((ordersTotalEur - paymentsTotalEur) * 100) / 100
  const cumulativeRoundingDriftEur = Math.round(cumulativeRoundingDriftRaw * 100) / 100
  const cumulativeDriftThresholdEur = Math.round(Math.max(0.5, activeOrdersCount * 0.005) * 100) / 100
  const cumulativeDriftAlert = Math.abs(cumulativeRoundingDriftEur) > cumulativeDriftThresholdEur

  let status: "OK" | "WARNING" | "CRITICAL" = "OK"
  if (matchRatePct < 85 || orphanPaymentsCount > 0 || Math.abs(cumulativeRoundingDriftEur) > cumulativeDriftThresholdEur * 2) {
    status = "CRITICAL"
  } else if (matchRatePct < 98 || cumulativeDriftAlert || Math.abs(deltaEur) > toleranceEur * Math.max(1, roundingWithinToleranceCount)) {
    status = "WARNING"
  }

  return {
    status,
    activeOrdersCount,
    reconciledOrdersCount,
    unmatchedOrdersCount: discrepancies.length,
    orphanPaymentsCount,
    ordersTotalEur: Math.round(ordersTotalEur * 100) / 100,
    paymentsTotalEur: Math.round(paymentsTotalEur * 100) / 100,
    deltaEur,
    matchRatePct,
    perOrderToleranceEur: toleranceEur,
    roundingWithinToleranceCount,
    cumulativeRoundingDriftEur,
    cumulativeDriftThresholdEur,
    cumulativeDriftAlert,
    toleranceJustification:
      "Tolérance unitaire ±0,02 € réservée aux arrondis centimes TVA (19 %/7 %) et paiements fractionnés, doublée d'un plafond d'alerte sur la dérive cumulée.",
    discrepancies: discrepancies.slice(0, 20),
  }
}

export interface DataOpsPipelineSummary {
  executedAt: string
  durationMs: number
  lineageVersion: string
  nodesCount: number
  edgesCount: number
  deduplication: {
    ordersInput: number
    ordersDuplicatesRemoved: number
    paymentsInput: number
    paymentsDuplicatesRemoved: number
  }
  cleaning: {
    validOrders: number
    rejectedOrders: number
    reasons: string[]
  }
  referentialIntegrity: ReferentialIntegrityReport
  reconciliation: FinancialReconciliationReport
  datasetFingerprint: string
  gatePassed: boolean
}

export function runDataOpsLineagePipeline(input: {
  orders: RawOrderRecord[]
  payments: RawPaymentRecord[]
  orderItems?: RawOrderItemRecord[]
  products?: RawProductRecord[]
}): DataOpsPipelineSummary {
  const startedAt = Date.now()
  const dedupOrders = deduplicateById(input.orders)
  const dedupPayments = deduplicateById(input.payments)
  const cleaned = cleanAndValidateOrders(dedupOrders.uniqueRows)
  const referentialIntegrity = checkReferentialIntegrity({
    orders: cleaned.validOrders,
    orderItems: input.orderItems,
    payments: dedupPayments.uniqueRows,
    products: input.products,
  })
  const reconciliation = reconcileOrdersVsPayments(cleaned.validOrders, dedupPayments.uniqueRows)

  const fingerprintPayload = JSON.stringify({
    orders: cleaned.validOrders.map((o) => [o.id, o.total, o.status, o.created_at]),
    payments: dedupPayments.uniqueRows.map((p) => [p.id, p.order_id, p.amount, p.status]),
  })
  const datasetFingerprint = crypto
    .createHash("sha256")
    .update(fingerprintPayload)
    .digest("hex")
    .slice(0, 16)

  const gatePassed =
    cleaned.rejectedCount === 0 &&
    referentialIntegrity.status !== "CRITICAL" &&
    reconciliation.status !== "CRITICAL"

  return {
    executedAt: new Date().toISOString(),
    durationMs: Math.max(0, Date.now() - startedAt),
    lineageVersion: DATAOPS_LINEAGE_GRAPH.version,
    nodesCount: DATAOPS_LINEAGE_GRAPH.nodes.length,
    edgesCount: DATAOPS_LINEAGE_GRAPH.edges.length,
    deduplication: {
      ordersInput: dedupOrders.inputCount,
      ordersDuplicatesRemoved: dedupOrders.duplicateCount,
      paymentsInput: dedupPayments.inputCount,
      paymentsDuplicatesRemoved: dedupPayments.duplicateCount,
    },
    cleaning: {
      validOrders: cleaned.validOrders.length,
      rejectedOrders: cleaned.rejectedCount,
      reasons: cleaned.reasons.slice(0, 10),
    },
    referentialIntegrity,
    reconciliation,
    datasetFingerprint,
    gatePassed,
  }
}
