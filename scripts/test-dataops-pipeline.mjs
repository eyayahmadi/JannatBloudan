#!/usr/bin/env node
/**
 * DataOps Lineage, Deduplication, Idempotence, Referential Integrity & Financial Reconciliation Test Suite
 * Run: npm run test:dataops
 */
import test from "node:test"
import assert from "node:assert/strict"
import fs from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"
import {
  DATAOPS_LINEAGE_GRAPH,
  deduplicateById,
  cleanAndValidateOrders,
  checkReferentialIntegrity,
  reconcileOrdersVsPayments,
  runDataOpsLineagePipeline,
} from "../lib/dataops/lineage.ts"

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")

test("DataOps 1: Lineage graph covers all core ERP sources, transforms and BI/ML/Agent consumers", () => {
  assert.ok(DATAOPS_LINEAGE_GRAPH.nodes.length >= 12)
  assert.ok(DATAOPS_LINEAGE_GRAPH.edges.length >= 10)
  const nodeIds = new Set(DATAOPS_LINEAGE_GRAPH.nodes.map((n) => n.id))
  for (const edge of DATAOPS_LINEAGE_GRAPH.edges) {
    assert.ok(nodeIds.has(edge.from), `Source lineage node introuvable: ${edge.from}`)
    assert.ok(nodeIds.has(edge.to), `Target lineage node introuvable: ${edge.to}`)
  }
})

test("DataOps 2: pipeline.config.json is valid v2.0.0 catalog synchronized with lineage & ML modules", () => {
  const cfg = JSON.parse(
    fs.readFileSync(path.join(ROOT, "infrastructure/dataops/pipeline.config.json"), "utf8"),
  )
  assert.equal(cfg.version, "2.0.0")
  assert.ok(Array.isArray(cfg.dataSources) && cfg.dataSources.length >= 8)
  assert.ok(cfg.mlModels.some((m) => m.id === "sales-forecast-seasonal-ols"))
})

test("DataOps 3: Idempotent deduplication removes exact duplicate IDs while preserving unique rows", () => {
  const res = deduplicateById([
    { id: "ord-1", total: 25 },
    { id: "ord-2", total: 40 },
    { id: "ord-1", total: 25 },
  ])
  assert.equal(res.inputCount, 3)
  assert.equal(res.duplicateCount, 1)
  assert.equal(res.uniqueRows.length, 2)
  const res2 = deduplicateById(res.uniqueRows)
  assert.equal(res2.duplicateCount, 0)
  assert.equal(res2.uniqueRows.length, 2)
})

test("DataOps 4: Cleaning rejects negative amounts and malformed timestamps", () => {
  const res = cleanAndValidateOrders([
    { id: "ord-ok", total: 34.5, status: "paid", created_at: "2026-11-28T12:00:00Z" },
    { id: "ord-neg", total: -12, status: "paid", created_at: "2026-11-28T12:05:00Z" },
    { id: "ord-bad-date", total: 18, status: "paid", created_at: "not-a-date" },
  ])
  assert.equal(res.validOrders.length, 1)
  assert.equal(res.rejectedCount, 2)
})

test("DataOps 5: Referential integrity verifies order_items->orders, order_items->products and payments->orders", () => {
  const okRef = checkReferentialIntegrity({
    orders: [{ id: "o1", total: 20, status: "paid", created_at: "2026-11-28T12:00:00Z" }],
    orderItems: [{ id: "oi1", order_id: "o1", product_id: "p1", quantity: 1, unit_price: 20 }],
    payments: [{ id: "pay1", order_id: "o1", amount: 20, status: "paid" }],
    products: [{ id: "p1", price: 20, category_id: "c1" }],
  })
  assert.equal(okRef.status, "OK")

  const badRef = checkReferentialIntegrity({
    orders: [{ id: "o1", total: 20, status: "paid", created_at: "2026-11-28T12:00:00Z" }],
    orderItems: [{ id: "oi-bad", order_id: "o-missing", product_id: "p-missing", quantity: 1 }],
    payments: [{ id: "pay-orphan", order_id: "o-missing", amount: 20, status: "paid" }],
    products: [{ id: "p1", price: 20, category_id: "c1" }],
  })
  assert.equal(badRef.orphanOrderItemsCount, 1)
  assert.equal(badRef.missingProductRefsCount, 1)
  assert.equal(badRef.orphanPaymentsCount, 1)
  assert.equal(badRef.status, "CRITICAL")
})

test("DataOps 6: Financial reconciliation catches discrepancies, orphans AND cumulative rounding drift", () => {
  const cleanCase = reconcileOrdersVsPayments(
    [
      { id: "o1", total: 45.5, status: "paid", created_at: "2026-11-28T12:00:00Z" },
      { id: "o2", total: 30.0, status: "paid", created_at: "2026-11-28T13:00:00Z" },
      { id: "o3", total: 19.0, status: "cancelled", created_at: "2026-11-28T13:10:00Z" },
    ],
    [
      { id: "p1", order_id: "o1", amount: 25.5, status: "paid" },
      { id: "p2", order_id: "o1", amount: 20.0, status: "paid" },
      { id: "p3", order_id: "o2", amount: 30.0, status: "paid" },
    ],
  )
  assert.equal(cleanCase.status, "OK")
  assert.equal(cleanCase.matchRatePct, 100)
  assert.equal(cleanCase.deltaEur, 0)
  assert.equal(cleanCase.cumulativeDriftAlert, false)

  // Systematic 0.02 € underpayment on 40 orders = 0.80 € cumulative drift -> MUST trigger alert!
  const biasedOrders = Array.from({ length: 40 }, (_, i) => ({
    id: `ob-${i}`,
    total: 25.0,
    status: "paid",
    created_at: "2026-11-28T12:00:00Z",
  }))
  const biasedPayments = Array.from({ length: 40 }, (_, i) => ({
    id: `pb-${i}`,
    order_id: `ob-${i}`,
    amount: 24.98,
    status: "paid",
  }))
  const driftCase = reconcileOrdersVsPayments(biasedOrders, biasedPayments)
  assert.equal(driftCase.cumulativeRoundingDriftEur, 0.8)
  assert.equal(driftCase.cumulativeDriftAlert, true)
  assert.notEqual(driftCase.status, "OK")
})

test("DataOps 7: End-to-end lineage pipeline is deterministic and idempotent", () => {
  const sample = {
    orders: [
      { id: "o1", total: 42.0, status: "paid", created_at: "2026-11-27T18:00:00Z" },
      { id: "o1", total: 42.0, status: "paid", created_at: "2026-11-27T18:00:00Z" },
      { id: "o2", total: 28.5, status: "paid", created_at: "2026-11-28T19:00:00Z" },
    ],
    payments: [
      { id: "p1", order_id: "o1", amount: 42.0, status: "paid" },
      { id: "p2", order_id: "o2", amount: 28.5, status: "paid" },
    ],
  }
  const runA = runDataOpsLineagePipeline(sample)
  const runB = runDataOpsLineagePipeline(sample)
  assert.equal(runA.gatePassed, true)
  assert.equal(runA.deduplication.ordersDuplicatesRemoved, 1)
  assert.equal(runA.datasetFingerprint, runB.datasetFingerprint)
  assert.equal(runA.datasetFingerprint.length, 16)
})
