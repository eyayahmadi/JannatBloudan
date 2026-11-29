#!/usr/bin/env node
/**
 * Smoke test — services doivent être démarrés (docker compose ou npm run dev dans chaque service).
 * Usage: node scripts/smoke-microservices.mjs
 */
const base = (process.env.API_GATEWAY_URL ?? "http://127.0.0.1:8080").replace(/\/$/, "")

const checks = [
  ["gateway health", `${base}/health`],
  ["menu via gateway", `${base}/api/menu`],
  ["reservations via gateway", `${base}/api/reservations`],
]

let failed = 0
for (const [name, url] of checks) {
  try {
    const res = await fetch(url, { signal: AbortSignal.timeout(10000) })
    const ok = res.ok
    console.log(ok ? "OK" : "FAIL", name, res.status, url)
    if (!ok) failed++
  } catch (e) {
    console.log("FAIL", name, e instanceof Error ? e.message : e)
    failed++
  }
}

const ports = [
  ["auth", "http://127.0.0.1:3001/health"],
  ["menu", "http://127.0.0.1:3002/health"],
  ["order", "http://127.0.0.1:3003/health"],
  ["reservation", "http://127.0.0.1:3004/health"],
]
for (const [name, url] of ports) {
  try {
    const res = await fetch(url, { signal: AbortSignal.timeout(5000) })
    console.log(res.ok ? "OK" : "WARN", `direct ${name}`, res.status)
    if (!res.ok) failed++
  } catch {
    console.log("SKIP", `direct ${name}`, "(not running)")
  }
}

process.exit(failed > 0 ? 1 : 0)