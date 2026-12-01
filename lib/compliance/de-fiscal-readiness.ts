/**
 * Préparation conformité caisse allemande — sans simuler une TSE certifiée.
 * Matrice honnête : ce que le logiciel couvre vs intégration externe obligatoire.
 */

export type FiscalCheckStatus = "ready" | "partial" | "external_required" | "not_applicable"

export type FiscalReadinessItem = {
  id: string
  regulation: "UStG/TVA" | "GoBD" | "KassenSichV" | "DSFinV-K" | "RGPD" | "TSE"
  label: string
  status: FiscalCheckStatus
  evidence: string
  nextStep?: string
}

export type DsfinvkLinePreview = {
  /** Format conceptuel — export réel via prestataire TSE certifié */
  schema: "dsfinvk-preview-v0"
  generatedAt: string
  currency: "EUR"
  sampleLines: Array<{
    bonId: string
    timestamp: string
    amountGrossEur: number
    vatRatePct: number
    paymentType: string
    tseSignature: null
  }>
  disclaimer: string
}

export type DeFiscalReadinessReport = {
  readinessScorePct: number
  grade: "A" | "B" | "C"
  items: FiscalReadinessItem[]
  dsfinvkPreview: DsfinvkLinePreview
  integrationPartnerHint: string
}

const BASE_ITEMS: Omit<FiscalReadinessItem, "status" | "evidence">[] = [
  {
    id: "vat-dual-rate",
    regulation: "UStG/TVA",
    label: "Calcul TVA 19 % / 7 % (dine-in vs à emporter)",
  },
  {
    id: "audit-trail",
    regulation: "GoBD",
    label: "Journal audit_logs (prix, caisse, annulations) + empreinte SHA-256",
  },
  {
    id: "reconciliation",
    regulation: "GoBD",
    label: "Réconciliation commandes / paiements DataOps (±0,02 € + dérive cumulée)",
  },
  {
    id: "retention",
    regulation: "GoBD",
    label: "Conservation documents financiers (politique restaurateur / Supabase backup)",
  },
  {
    id: "tse-device",
    regulation: "TSE",
    label: "Signature TSE BSI sur chaque transaction de vente encaissée",
  },
  {
    id: "dsfinvk-export",
    regulation: "DSFinV-K",
    label: "Export DSFinV-K pour contrôle fiscal",
  },
  {
    id: "kassensichv",
    regulation: "KassenSichV",
    label: "Système d'enregistrement électronique certifié (Kasse)",
  },
  {
    id: "gdpr-minimization",
    regulation: "RGPD",
    label: "Minimisation PII, RBAC, sanitization logs & agents IA",
  },
]

export function buildDeFiscalReadinessReport(opts?: {
  hasStripeIdempotency?: boolean
  hasAuditChain?: boolean
}): DeFiscalReadinessReport {
  const hasStripe = opts?.hasStripeIdempotency !== false
  const hasAudit = opts?.hasAuditChain !== false

  const items: FiscalReadinessItem[] = [
    {
      ...BASE_ITEMS[0],
      status: "ready",
      evidence: "npm run test:tax + test:financial (centimes exacts)",
    },
    {
      ...BASE_ITEMS[1],
      status: hasAudit ? "ready" : "partial",
      evidence: "lib/caisse/audit.ts · insertCaisseAudit · test:financial Audit Trail",
    },
    {
      ...BASE_ITEMS[2],
      status: "ready",
      evidence: "lib/dataops/lineage.ts · test:dataops (réconciliation)",
    },
    {
      ...BASE_ITEMS[3],
      status: "partial",
      evidence: "Backups Supabase + doc DISASTER-RECOVERY.md",
      nextStep: "Valider durée de rétention avec expert-comptable DE",
    },
    {
      ...BASE_ITEMS[4],
      status: "external_required",
      evidence: "Aucune signature matérielle dans ce dépôt",
      nextStep: "Intégrer API Fiskaly (ou TSE BSI) — voir docs/integrations/FISKALY-TSE-NOTES.md",
    },
    {
      ...BASE_ITEMS[5],
      status: "partial",
      evidence: "Structure d'aperçu générée ci-dessous (sans fichier officiel)",
      nextStep: "Export via module TSE après certification",
    },
    {
      ...BASE_ITEMS[6],
      status: "external_required",
      evidence: "PFE = plateforme digitale ; caisse légale = prestataire certifié",
      nextStep: "Ne pas simuler de tss_id en production",
    },
    {
      ...BASE_ITEMS[7],
      status: "ready",
      evidence: "RBAC 15/15 · sanitizeAuditMetadata · AgentOps anti-exfiltration",
    },
  ]

  if (hasStripe) {
    items.push({
      id: "stripe-idempotency",
      regulation: "UStG/TVA",
      label: "Paiements Stripe : EUR, bornes, Idempotency-Key",
      status: "ready",
      evidence: "app/api/payments/stripe/route.ts",
    })
  }

  const readyCount = items.filter((i) => i.status === "ready").length
  const partialCount = items.filter((i) => i.status === "partial").length
  const readinessScorePct = Math.round(
    ((readyCount + partialCount * 0.5) / Math.max(1, items.length)) * 100,
  )
  const grade: DeFiscalReadinessReport["grade"] =
    readinessScorePct >= 75 ? "B" : readinessScorePct >= 55 ? "C" : "C"

  const dsfinvkPreview: DsfinvkLinePreview = {
    schema: "dsfinvk-preview-v0",
    generatedAt: new Date().toISOString(),
    currency: "EUR",
    sampleLines: [
      {
        bonId: "PREVIEW-001",
        timestamp: new Date().toISOString(),
        amountGrossEur: 24.9,
        vatRatePct: 19,
        paymentType: "CASH",
        tseSignature: null,
      },
      {
        bonId: "PREVIEW-002",
        timestamp: new Date().toISOString(),
        amountGrossEur: 9.5,
        vatRatePct: 7,
        paymentType: "CARD",
        tseSignature: null,
      },
    ],
    disclaimer:
      "APERÇU PÉDAGOGIQUE — tseSignature reste null tant qu'aucune TSE certifiée n'est branchée. Ne pas soumettre au Finanzamt.",
  }

  return {
    readinessScorePct,
    grade,
    items,
    dsfinvkPreview,
    integrationPartnerHint: "Fiskaly API / Swissbit Cloud TSE (BSI TR-03153)",
  }
}