#!/usr/bin/env node
/**
 * Exécution réelle du pipeline DataOps (lecture seule sur Supabase si joignable,
 * sinon exécution transparente sur jeu de validation isolé étiqueté).
 * Produit : docs/reports/dataops-execution-report.json
 */
import fs from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"
import { createClient } from "@supabase/supabase-js"
import { runDataOpsLineagePipeline, DATAOPS_LINEAGE_GRAPH } from "../lib/dataops/lineage.ts"

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")
const OUT_FILE = path.join(ROOT, "docs/reports/dataops-execution-report.json")

const startedAt = Date.now()
const supabaseUrl = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_SERVICE_KEY

let sourceMode = "live_supabase_readonly"
let connectivityNote = "Extraction lecture seule réussie depuis Supabase PostgreSQL."
let orders = []
let payments = []
let orderItems = []
let products = []

if (supabaseUrl && serviceKey) {
  try {
    const supabase = createClient(supabaseUrl, serviceKey, { auth: { persistSession: false } })
    const [oRes, pRes, oiRes, prRes] = await Promise.all([
      supabase.from("orders").select("id, total, status, created_at, channel").limit(5000),
      supabase.from("payments").select("id, order_id, amount, status").limit(5000),
      supabase.from("order_items").select("id, order_id, product_id, quantity, unit_price").limit(5000),
      supabase.from("products").select("id, price, category_id").limit(1000),
    ])
    if (oRes.error || pRes.error) {
      throw new Error(oRes.error?.message || pRes.error?.message || "Supabase query error")
    }
    orders = oRes.data ?? []
    payments = pRes.data ?? []
    orderItems = oiRes.data ?? []
    products = prRes.data ?? []
  } catch (err) {
    sourceMode = "isolated_validation_fixture_supabase_unreachable"
    connectivityNote = `Supabase inaccessible depuis cet environnement local (${err?.cause?.code || err.message}). Exécution réalisée sur fixture de validation isolée sans aucune modification de production.`
  }
} else {
  sourceMode = "isolated_validation_fixture_no_env"
  connectivityNote = "Variables Supabase absentes. Exécution réalisée sur fixture de validation isolée."
}

if (sourceMode !== "live_supabase_readonly") {
  products = [
    { id: "prod-shawarma", price: 11.5, category_id: "cat-shawarma" },
    { id: "prod-mix-grill", price: 24.9, category_id: "cat-grillades" },
    { id: "prod-mezze", price: 16.5, category_id: "cat-entrees" },
    { id: "prod-ayran", price: 3.5, category_id: "cat-boissons" },
  ]
  orders = [
    { id: "ord-101", total: 36.4, status: "paid", created_at: "2026-11-28T12:15:00Z", channel: "qr" },
    { id: "ord-101", total: 36.4, status: "paid", created_at: "2026-11-28T12:15:00Z", channel: "qr" }, // doublon volontaire
    { id: "ord-102", total: 28.4, status: "paid", created_at: "2026-11-28T13:05:00Z", channel: "pos" },
    { id: "ord-103", total: 44.9, status: "paid", created_at: "2026-11-28T19:20:00Z", channel: "delivery" },
    { id: "ord-104", total: 19.5, status: "cancelled", created_at: "2026-11-28T20:00:00Z", channel: "qr" },
  ]
  payments = [
    { id: "pay-101a", order_id: "ord-101", amount: 20.0, status: "paid" },
    { id: "pay-101b", order_id: "ord-101", amount: 16.4, status: "paid" },
    { id: "pay-102", order_id: "ord-102", amount: 28.39, status: "paid" }, // arrondi 0,01 € TVA/espèces
    { id: "pay-103", order_id: "ord-103", amount: 44.9, status: "paid" },
  ]
  orderItems = [
    { id: "oi-1", order_id: "ord-101", product_id: "prod-mix-grill", quantity: 1, unit_price: 24.9 },
    { id: "oi-2", order_id: "ord-101", product_id: "prod-shawarma", quantity: 1, unit_price: 11.5 },
    { id: "oi-3", order_id: "ord-102", product_id: "prod-mezze", quantity: 1, unit_price: 16.5 },
    { id: "oi-4", order_id: "ord-103", product_id: "prod-mix-grill", quantity: 1, unit_price: 24.9 },
  ]
}

const summary = runDataOpsLineagePipeline({ orders, payments, orderItems, products })
const totalDurationMs = Date.now() - startedAt

const report = {
  generatedAt: new Date().toISOString(),
  sourceMode,
  connectivityNote,
  totalDurationMs,
  volumes: {
    ordersRaw: orders.length,
    paymentsRaw: payments.length,
    orderItemsRaw: orderItems.length,
    productsRaw: products.length,
  },
  lineage: {
    version: DATAOPS_LINEAGE_GRAPH.version,
    nodesCount: DATAOPS_LINEAGE_GRAPH.nodes.length,
    edgesCount: DATAOPS_LINEAGE_GRAPH.edges.length,
  },
  pipelineResult: summary,
}

fs.mkdirSync(path.dirname(OUT_FILE), { recursive: true })
fs.writeFileSync(OUT_FILE, JSON.stringify(report, null, 2))
console.log(JSON.stringify(report, null, 2))
