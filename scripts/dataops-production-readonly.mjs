#!/usr/bin/env node
/**
 * Rapport DataOps sur données réelles — lecture seule via API Supabase REST.
 * Usage: node --env-file=.env.local scripts/dataops-production-readonly.mjs
 */
import fs from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"
import {
  deduplicateById,
  cleanAndValidateOrders,
  checkReferentialIntegrity,
  reconcileOrdersVsPayments,
  runDataOpsLineagePipeline,
} from "../lib/dataops/lineage.ts"

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")
const out = path.join(root, "docs/final-validation/DATAOPS-EXECUTION-REPORT-LATEST.md")

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY

async function fetchSample(table, select, limit = 500) {
  const url = `${supabaseUrl}/rest/v1/${table}?select=${encodeURIComponent(select)}&order=created_at.desc&limit=${limit}`
  const res = await fetch(url, {
    headers: {
      apikey: serviceKey,
      Authorization: `Bearer ${serviceKey}`,
      Accept: "application/json",
    },
  })
  if (!res.ok) throw new Error(`${table} HTTP ${res.status}`)
  return res.json()
}

const started = Date.now()
const lines = []
const push = (s) => lines.push(s)

push(`# Rapport d'exécution DataOps (données réelles) — ${new Date().toISOString()}`)
push("")
push("Commande : `node --env-file=.env.local scripts/dataops-production-readonly.mjs`")
push("")
push("> Aucune écriture en base. Échantillons limités (max 500 lignes / table).")
push("")

if (!supabaseUrl || !serviceKey) {
  push("**BLOQUÉ** : `NEXT_PUBLIC_SUPABASE_URL` ou `SUPABASE_SERVICE_ROLE_KEY` manquant.")
  fs.writeFileSync(out, lines.join("\n") + "\n")
  console.log("Wrote", out)
  process.exit(1)
}

try {
  const t0 = Date.now()
  const [orders, payments, products] = await Promise.all([
    fetchSample("orders", "id,total,status,created_at"),
    fetchSample("payments", "id,order_id,amount,status,created_at"),
    fetchSample("products", "id,price,category_id,stock_quantity"),
  ])
  const fetchMs = Date.now() - t0

  push("## Volumes chargés (lecture seule)")
  push("")
  push(`| Source | Lignes | Durée fetch |`)
  push(`|--------|--------|-------------|`)
  push(`| orders | ${orders.length} | ${fetchMs} ms (batch) |`)
  push(`| payments | ${payments.length} | |`)
  push(`| products | ${products.length} | |`)
  push("")

  const dedupOrders = deduplicateById(orders)
  const cleaned = cleanAndValidateOrders(dedupOrders.uniqueRows)
  const dedupPay = deduplicateById(payments)
  const recon = reconcileOrdersVsPayments(cleaned.validOrders, dedupPay.uniqueRows)
  const pipeline = runDataOpsLineagePipeline({
    orders: dedupOrders.uniqueRows,
    payments: dedupPay.uniqueRows,
  })

  const now = new Date().toISOString()
  const oldest = orders.length
    ? orders[orders.length - 1].created_at
    : "n/a"
  const newest = orders.length ? orders[0].created_at : "n/a"

  push("## Fraîcheur (commandes échantillon)")
  push("")
  push(`- Plus récente : \`${newest}\``)
  push(`- Plus ancienne (dans l'échantillon) : \`${oldest}\``)
  push(`- Exécution rapport : \`${now}\``)
  push("")

  push("## Qualité & déduplication")
  push("")
  push(`- Doublons commandes retirés : **${dedupOrders.duplicateCount}** / ${dedupOrders.inputCount}`)
  push(`- Commandes rejetées (validation) : **${cleaned.rejectedCount}**`)
  push(`- Gate pipeline (fixtures isolées) : **${pipeline.gatePassed ? "PASS" : "FAIL"}**`)
  push(`- Empreinte dataset : \`${pipeline.datasetFingerprint}\``)
  push("")

  push("## Réconciliation financière (règle ±0,02 €)")
  push("")
  push(`- Justification : ${recon.toleranceJustification}`)
  push(`- Statut : **${recon.status}**`)
  push(`- Commandes actives : ${recon.activeOrdersCount}`)
  push(`- Taux d'appariement : ${recon.matchRatePct}%`)
  push(`- Écart global Δ : ${recon.deltaEur} €`)
  push(`- Dérive cumulée arrondis : ${recon.cumulativeRoundingDriftEur} € (seuil alerte ${recon.cumulativeDriftThresholdEur} €)`)
  push(`- Alerte dérive cumulée : **${recon.cumulativeDriftAlert ? "OUI" : "non"}**`)
  push(`- Paiements orphelins : ${recon.orphanPaymentsCount}`)
  if (recon.discrepancies.length) {
    push(`- Écarts > tolérance (max 20 affichés) : ${recon.discrepancies.length}`)
    for (const d of recon.discrepancies.slice(0, 5)) {
      push(`  - order \`${d.orderId.slice(0, 8)}…\` : commande=${d.orderTotal}€, payé=${d.paidTotal}€, Δ=${d.delta}€`)
    }
  }
  push("")
  push("> Les écarts résiduels ne sont **pas** corrigés automatiquement en production.")
  push("")

  push(`## Durée totale`)
  push("")
  push(`${Date.now() - started} ms`)
} catch (e) {
  push("**ÉCHEC lecture API** (souvent lié à Postgres/API indisponible ou RLS).")
  push("")
  push(`\`${e instanceof Error ? e.message : e}\``)
  push("")
  push("Consulter `docs/final-validation/SUPABASE-DIAGNOSTIC-LATEST.md`.")
}

fs.mkdirSync(path.dirname(out), { recursive: true })
fs.writeFileSync(out, lines.join("\n") + "\n")
console.log("Wrote", out)
process.exit(lines.some((l) => l.includes("ÉCHEC") || l.includes("BLOQUÉ")) ? 1 : 0)