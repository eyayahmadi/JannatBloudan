#!/usr/bin/env node
/**
 * Rapport MLOps — agrégats lecture seule sur agent_executions (30 derniers jours).
 * node --env-file=.env.local scripts/dataops/agent-ops-report.mjs
 */
import { createClient } from "@supabase/supabase-js"
import fs from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..")
const outFile = path.join(root, "docs/reports/agent-ops-summary.json")

const url = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL
const key = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_SERVICE_KEY

if (!url || !key) {
  console.error("Missing Supabase env")
  process.exit(1)
}

const since = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString()
const supabase = createClient(url, key, { auth: { persistSession: false } })

const { data: rows, error } = await supabase
  .from("agent_executions")
  .select("agent_name, status, latency_ms, tokens_used, cost_usd, created_at")
  .gte("created_at", since)
  .limit(5000)

if (error) {
  const summary = {
    generatedAt: new Date().toISOString(),
    windowDays: 30,
    totalExecutions: 0,
    byAgent: {},
    warning: error.message,
    hint: "Table agent_executions absente ou RLS — optionnel selon migrations",
  }
  fs.mkdirSync(path.dirname(outFile), { recursive: true })
  fs.writeFileSync(outFile, JSON.stringify(summary, null, 2))
  console.log(JSON.stringify(summary, null, 2))
  process.exit(0)
}

const byAgent = {}
for (const r of rows ?? []) {
  const name = r.agent_name || "unknown"
  if (!byAgent[name]) {
    byAgent[name] = { count: 0, errors: 0, latencySum: 0, tokens: 0, cost: 0 }
  }
  const a = byAgent[name]
  a.count++
  if (r.status === "error") a.errors++
  a.latencySum += Number(r.latency_ms) || 0
  a.tokens += Number(r.tokens_used) || 0
  a.cost += Number(r.cost_usd) || 0
}

for (const a of Object.values(byAgent)) {
  a.avgLatencyMs = a.count ? Math.round(a.latencySum / a.count) : 0
  delete a.latencySum
}

const summary = {
  generatedAt: new Date().toISOString(),
  windowDays: 30,
  totalExecutions: rows?.length ?? 0,
  byAgent,
}

fs.mkdirSync(path.dirname(outFile), { recursive: true })
fs.writeFileSync(outFile, JSON.stringify(summary, null, 2))
console.log("Wrote", outFile)
console.log(JSON.stringify(summary, null, 2))