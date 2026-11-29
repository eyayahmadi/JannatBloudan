#!/usr/bin/env node
/**
 * Valide la config DataOps RAG (lecture seule, pas d'appel OpenAI).
 * node --env-file=.env.local scripts/dataops/validate-rag-env.mjs
 */
import { createClient } from "@supabase/supabase-js"
import fs from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..")
const catalog = JSON.parse(
  fs.readFileSync(path.join(root, "infrastructure/dataops/pipeline.config.json"), "utf8"),
)

const url = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL
const key = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_SERVICE_KEY
const openai = Boolean(process.env.OPENAI_API_KEY || process.env.AI_API_KEY)

const report = {
  ok: true,
  timestamp: new Date().toISOString(),
  env: {
    supabase: Boolean(url && key),
    openaiKey: openai,
    embedModel: process.env.OPENAI_EMBEDDING_MODEL || catalog.embeddingPipeline.model,
  },
  database: {},
}

if (!url || !key) {
  report.ok = false
  report.error = "SUPABASE_URL / SUPABASE_SERVICE_ROLE_KEY manquants"
  console.log(JSON.stringify(report, null, 2))
  process.exit(1)
}

const supabase = createClient(url, key, { auth: { persistSession: false } })

const { count, error: countErr } = await supabase
  .from("client_memory_embeddings")
  .select("*", { count: "exact", head: true })

report.database.client_memory_embeddings_count = countErr ? null : count
report.database.client_memory_embeddings_error = countErr?.message ?? null

const zeroVec = `[${Array(catalog.embeddingPipeline.dimensions).fill(0).join(",")}]`
const { data: rpcTest, error: rpcErr } = await supabase.rpc("match_client_memory", {
  query_embedding: zeroVec,
  match_count: 1,
  target_user_id: null,
})

report.database.match_client_memory = rpcErr ? { ok: false, error: rpcErr.message } : { ok: true, rows: rpcTest?.length ?? 0 }

if (countErr || rpcErr) report.ok = false

console.log(JSON.stringify(report, null, 2))
process.exit(report.ok ? 0 : 1)