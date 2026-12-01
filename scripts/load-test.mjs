/**
 * Benchmark de charge HTTP reproductible (10 / 50 / 100 utilisateurs virtuels concurrents)
 * ---------------------------------------------------------------------------------------
 * Mesure réelle : latence moyenne, médiane (p50), p95, p99, RPS, requêtes réussies/échouées
 * et taux d'erreur sur l'application locale (Next.js) et l'API Gateway microservices.
 *
 * Usage :
 *   node scripts/load-test.mjs --base http://127.0.0.1:3099 --endpoints /,/menu,/table/1/menu,/api/chatbot
 */
import fs from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"

function argValue(flag, fallback) {
  const idx = process.argv.indexOf(flag)
  return idx !== -1 && process.argv[idx + 1] ? process.argv[idx + 1] : fallback
}

const BASE = argValue("--base", "http://127.0.0.1:3099").replace(/\/$/, "")
const VUS_LIST = argValue("--vus", "10,50,100")
  .split(",")
  .map((n) => Math.max(1, Number(n.trim()) || 10))
const DURATION_MS = Math.max(1000, Number(argValue("--duration-ms", "4000")) || 4000)
const ENDPOINTS = argValue("--endpoints", "/,/menu,/table/1/menu,/login")
  .split(",")
  .map((s) => s.trim())
  .filter(Boolean)
const OUT_JSON = argValue("--out", "")

async function probeBase(base) {
  try {
    const res = await fetch(`${base}/`, { signal: AbortSignal.timeout(5000) })
    return res.status > 0
  } catch {
    return false
  }
}

function percentile(sorted, p) {
  if (!sorted.length) return 0
  const idx = Math.min(sorted.length - 1, Math.ceil((p / 100) * sorted.length) - 1)
  return Math.round(sorted[idx] * 100) / 100
}

async function runStage(endpoint, vus, durationMs) {
  const latencies = []
  let ok = 0
  let failed = 0
  const statusCounts = {}
  const endAt = Date.now() + durationMs
  const startedAt = Date.now()

  async function worker() {
    while (Date.now() < endAt) {
      const t0 = performance.now()
      try {
        const res = await fetch(`${BASE}${endpoint}`, {
          headers: { "Cache-Control": "no-cache" },
          signal: AbortSignal.timeout(10000),
        })
        await res.arrayBuffer()
        const ms = performance.now() - t0
        latencies.push(ms)
        statusCounts[res.status] = (statusCounts[res.status] ?? 0) + 1
        if (res.status < 500) ok++
        else failed++
      } catch {
        const ms = performance.now() - t0
        latencies.push(ms)
        statusCounts.ERR = (statusCounts.ERR ?? 0) + 1
        failed++
      }
    }
  }

  await Promise.all(Array.from({ length: vus }, () => worker()))
  const elapsedSec = Math.max(0.001, (Date.now() - startedAt) / 1000)
  latencies.sort((a, b) => a - b)
  const total = ok + failed
  const avgMs =
    latencies.length > 0
      ? Math.round((latencies.reduce((s, x) => s + x, 0) / latencies.length) * 100) / 100
      : 0

  return {
    endpoint,
    vus,
    elapsedSec: Math.round(elapsedSec * 100) / 100,
    totalRequests: total,
    succeeded: ok,
    failed,
    errorRatePct: total > 0 ? Math.round((failed / total) * 10000) / 100 : 0,
    rps: Math.round((total / elapsedSec) * 10) / 10,
    avgMs,
    p50Ms: percentile(latencies, 50),
    p95Ms: percentile(latencies, 95),
    p99Ms: percentile(latencies, 99),
    statusCounts,
  }
}

const reportMd = path.join(
  path.dirname(fileURLToPath(import.meta.url)),
  "..",
  "docs/final-validation/LOAD-TEST-LATEST.md",
)

const alive = await probeBase(BASE)
if (!alive) {
  const msg = [
    `# Charge HTTP — ${new Date().toISOString()}`,
    "",
    `**SKIP** : aucun serveur joignable sur \`${BASE}\`.`,
    "",
    "Reproduction :",
    "",
    "```powershell",
    "$env:PORT=3099; npm run build; npm run start",
    "# autre terminal :",
    "node scripts/load-test.mjs --base http://127.0.0.1:3099",
    "```",
    "",
    "Ne jamais viser la production Vercel.",
    "",
  ].join("\n")
  fs.mkdirSync(path.dirname(reportMd), { recursive: true })
  fs.writeFileSync(reportMd, msg)
  console.error(`[load-test] SKIP: ${BASE} unreachable — start Next locally first.`)
  process.exit(2)
}

const results = []
console.log(`\n[load-test] Target=${BASE} | VUs=${VUS_LIST.join(",")} | StageDuration=${DURATION_MS}ms`)
for (const ep of ENDPOINTS) {
  for (const vus of VUS_LIST) {
    const r = await runStage(ep, vus, DURATION_MS)
    results.push(r)
    console.log(
      `  ${ep.padEnd(20)} | ${String(vus).padStart(3)} VU | ${String(r.totalRequests).padStart(5)} req | ${String(r.rps).padStart(6)} req/s | avg=${r.avgMs}ms p50=${r.p50Ms}ms p95=${r.p95Ms}ms p99=${r.p99Ms}ms | err=${r.errorRatePct}%`,
    )
  }
}

if (OUT_JSON) {
  fs.mkdirSync(path.dirname(OUT_JSON), { recursive: true })
  fs.writeFileSync(
    OUT_JSON,
    JSON.stringify({ base: BASE, generatedAt: new Date().toISOString(), results }, null, 2),
    "utf8",
  )
}

const md = [
  `# Charge HTTP locale — ${new Date().toISOString()}`,
  "",
  `Cible : \`${BASE}\` · VUs : ${VUS_LIST.join(", ")} · Durée stage : ${DURATION_MS} ms`,
  "",
  "| Endpoint | VU | Req | RPS | avg | p95 | err% |",
  "|----------|----|-----|-----|-----|-----|------|",
  ...results.map(
    (r) =>
      `| ${r.endpoint} | ${r.vus} | ${r.totalRequests} | ${r.rps} | ${r.avgMs}ms | ${r.p95Ms}ms | ${r.errorRatePct}% |`,
  ),
  "",
].join("\n")
fs.mkdirSync(path.dirname(reportMd), { recursive: true })
fs.writeFileSync(reportMd, md)
