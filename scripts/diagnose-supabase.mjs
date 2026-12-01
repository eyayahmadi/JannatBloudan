#!/usr/bin/env node
/**
 * Diagnostic sécurisé Supabase (lecture seule, ZÉRO secret affiché).
 * Inspecte la structure des variables d'environnement, la résolution DNS IPv4/IPv6,
 * le type de connexion PostgreSQL (Direct vs Session Pooler) et la joignabilité HTTPS.
 */
import fs from "node:fs"
import path from "node:path"
import dns from "node:dns/promises"
import { fileURLToPath } from "node:url"

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")
const envPath = path.join(root, ".env.local")

if (!fs.existsSync(envPath)) {
  console.log("ENV_FILE_MISSING")
  process.exit(0)
}

const lines = fs.readFileSync(envPath, "utf8").split(/\r?\n/)
const envMap = new Map()
const hostEntries = []

for (const line of lines) {
  const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)$/)
  if (!m) continue
  const key = m[1]
  const val = m[2].trim().replace(/^["']|["']$/g, "")
  envMap.set(key, Boolean(val))
  if (/^(https?|postgres(ql)?):\/\//i.test(val)) {
    try {
      const u = new URL(val)
      const isPooler = u.hostname.includes("pooler.supabase.com")
      const isDirectDb = /^db\.[a-z0-9]+\.supabase\.co$/i.test(u.hostname)
      hostEntries.push({
        key,
        protocol: u.protocol,
        hostname: u.hostname,
        port: u.port || (u.protocol.startsWith("http") ? "443" : "5432"),
        connectionType: isPooler
          ? "session_or_transaction_pooler"
          : isDirectDb
            ? "direct_db_ipv6_only_risk"
            : u.hostname.endsWith(".supabase.co")
              ? "supabase_rest_api"
              : "other",
      })
    } catch {
      hostEntries.push({ key, protocol: "invalid_url", hostname: "(parse_error)" })
    }
  }
}

console.log("=== ENV VARIABLES PRESENT (values redacted) ===")
for (const [k, set] of envMap.entries()) {
  if (/SUPABASE|DATABASE|POSTGRES|PG|POOLER|OPENAI|DEEP/i.test(k)) {
    console.log(`- ${k}: ${set ? "CONFIGURED" : "EMPTY"}`)
  }
}

console.log("\n=== HOSTS & DNS RESOLUTION ===")
const seenHosts = new Set()
for (const entry of hostEntries) {
  console.log(JSON.stringify(entry))
  if (!entry.hostname || entry.hostname === "(parse_error)" || seenHosts.has(entry.hostname)) continue
  seenHosts.add(entry.hostname)

  try {
    const a = await dns.resolve4(entry.hostname)
    console.log(`  DNS A (IPv4) ${entry.hostname}: OK -> ${a.join(", ")}`)
  } catch (err) {
    console.log(`  DNS A (IPv4) ${entry.hostname}: ERROR -> ${err.code || err.message}`)
  }

  try {
    const aaaa = await dns.resolve6(entry.hostname)
    console.log(`  DNS AAAA (IPv6) ${entry.hostname}: OK -> ${aaaa.join(", ")}`)
  } catch (err) {
    console.log(`  DNS AAAA (IPv6) ${entry.hostname}: ERROR -> ${err.code || err.message}`)
  }

  if (entry.protocol === "https:") {
    try {
      const res = await fetch(`https://${entry.hostname}/auth/v1/health`, {
        signal: AbortSignal.timeout(5000),
      })
      console.log(`  HTTPS /auth/v1/health ${entry.hostname}: HTTP ${res.status}`)
    } catch (err) {
      const cause = err?.cause?.code || err?.cause?.message || err.message
      console.log(`  HTTPS /auth/v1/health ${entry.hostname}: ERROR -> ${cause}`)
    }
  }
}
