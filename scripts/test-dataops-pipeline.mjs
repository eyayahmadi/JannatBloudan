#!/usr/bin/env node
/**
 * DataOps Lineage, Deduplication, Cleaning & Financial Reconciliation Test Suite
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

test("DataOps 5: Financial reconciliation matches orders vs payments and detects discrepancies/orphans", () => {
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

  const anomalyCase = reconcileOrdersVsPayments(
    [{ id: "o1", total: 50.0, status: "paid", created_at: "2026-11-28T12:00:00Z" }],
    [
      { id: "p1", order_id: "o1", amount: 35.0, status: "paid" },
      { id: "p-orphan", order_id: "o-ghost", amount: 15.0, status: "paid" },
    ],
  )
  assert.equal(anomalyCase.unmatchedOrdersCount, 1)
  assert.equal(anomalyCase.orphanPaymentsCount, 1)
  assert.equal(anomalyCase.status, "CRITICAL")
})

test("DataOps 6: End-to-end lineage pipeline produces deterministic SHA-256 fingerprint and passing gate", () => {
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
