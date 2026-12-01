#!/usr/bin/env node
/**
 * Diagnostic Supabase (lecture seule, sans afficher de secrets).
 * Usage: node --env-file=.env.local scripts/supabase-diagnose.mjs
 */
import dns from "node:dns/promises"
import fs from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"
import { buildPgConnectionCandidates } from "./lib/pg-connect.mjs"

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")
const reportPath = path.join(root, "docs/final-validation/SUPABASE-DIAGNOSTIC-LATEST.md")

function refFromUrl(url) {
  const m = String(url ?? "").match(/https:\/\/([^.]+)\.supabase\.co/i)
  return m?.[1] ?? null
}

function mask(value) {
  if (!value) return "(non défini)"
  const s = String(value)
  if (s.length <= 8) return "***"
  return `${s.slice(0, 4)}…${s.slice(-4)} (${s.length} chars)`
}

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL ?? process.env.SUPABASE_URL
const ref = refFromUrl(supabaseUrl)
const poolerHost =
  process.env.SUPABASE_POOLER_HOST?.trim() ||
  (process.env.DATABASE_URL?.match(/@([^:/]+)/)?.[1] ?? "") ||
  "aws-1-eu-west-1.pooler.supabase.com"

const lines = []
const push = (s) => lines.push(s)

push(`# Diagnostic Supabase — ${new Date().toISOString()}`)
push("")
push("Généré par `node --env-file=.env.local scripts/supabase-diagnose.mjs` (reproductible).")
push("")
push("## Variables (masquées)")
push("")
push(`| Variable | État |`)
push(`|----------|------|`)
push(`| NEXT_PUBLIC_SUPABASE_URL | ${supabaseUrl ? supabaseUrl.replace(ref ?? "xxxx", ref ?? "xxxx") : "(manquant)"} |`)
push(`| ref projet | ${ref ?? "**manquant / URL invalide**"} |`)
push(`| DATABASE_URL | ${process.env.DATABASE_URL ? "défini " + mask(process.env.DATABASE_URL) : "(manquant)"} |`)
push(`| SUPABASE_DB_PASSWORD | ${process.env.SUPABASE_DB_PASSWORD ? "défini" : "(manquant)"} |`)
push(`| SUPABASE_POOLER_HOST | ${poolerHost} |`)
push("")

push("## Résolution DNS")
push("")
const hosts = []
if (ref) hosts.push({ label: `direct db.${ref}.supabase.co`, host: `db.${ref}.supabase.co` })
hosts.push({ label: "session pooler", host: poolerHost })

for (const { label, host } of hosts) {
  try {
    const addrs = await dns.resolve4(host)
    push(`- **${label}** (\`${host}\`) : OK IPv4 → ${addrs.slice(0, 3).join(", ")}${addrs.length > 3 ? "…" : ""}`)
  } catch (e) {
    const code = e instanceof Error ? e.code ?? e.message : String(e)
    push(`- **${label}** (\`${host}\`) : **ÉCHEC** — \`${code}\``)
  }
}
push("")

push("## API REST Supabase (lecture seule)")
push("")
if (!supabaseUrl || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
  push("Impossible de tester l'API : URL ou clé anon manquante.")
} else {
  const headers = {
    apikey: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
    Authorization: `Bearer ${process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY}`,
    Accept: "application/json",
  }
  try {
    const authHealth = await fetch(`${supabaseUrl}/auth/v1/health`, { headers: { Accept: "application/json" } })
    push(`- \`/auth/v1/health\` : HTTP **${authHealth.status}**`)
  } catch (e) {
    push(`- \`/auth/v1/health\` : **erreur réseau** — ${e instanceof Error ? e.message : e}`)
  }
  try {
    const rest = await fetch(
      `${supabaseUrl}/rest/v1/products?select=id&limit=1`,
      { headers, method: "HEAD" },
    )
    push(`- \`/rest/v1/products\` (HEAD, 1 ligne max) : HTTP **${rest.status}**`)
  } catch (e) {
    push(`- REST products : **erreur** — ${e instanceof Error ? e.message : e}`)
  }
}
push("")

push("## Postgres (candidats de connexion, lecture seule)")
push("")
const candidates = buildPgConnectionCandidates()
push(`${candidates.length} mode(s) configuré(s).`)
const pgErrors = []
for (const { label, config } of candidates) {
  const pg = await import("pg")
  const { Client } = pg.default ?? pg
  const client = new Client(config)
  try {
    await client.connect()
    const { rows } = await client.query(
      "SELECT current_database() AS db, inet_server_addr()::text AS host",
    )
    push(`- **${label}** : OK (db=\`${rows[0]?.db}\`)`)
    await client.end()
    break
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error)
    pgErrors.push(`${label}: ${message}`)
    try {
      await client.end()
    } catch {
      /* ignore */
    }
  }
}
if (pgErrors.length === candidates.length) {
  push("")
  push("**Toutes les connexions Postgres ont échoué :**")
  for (const e of pgErrors) push(`- ${e}`)
  push("")
  push("### Interprétation ENOTFOUND / tenant not found")
  push("")
  push(
    "1. `db.<ref>.supabase.co` = **NXDOMAIN** : projet **pause/supprimé**, ref obsolète, ou réseau **IPv4-only** (connexion directe non utilisable).",
  )
  push(
    "2. Pooler résolu mais `tenant/user postgres.<ref> not found` : ref incorrecte, projet en pause, ou **hôte pooler d'une autre région** que le projet.",
  )
  push(
    "3. Actions humaines (sans migration destructive) : Dashboard → vérifier statut projet → **Settings → Database → Connect** → copier URI **Session pooler (IPv4, port 5432)** ou **Transaction (6543)** → mettre à jour `DATABASE_URL` et `SUPABASE_POOLER_HOST` si nécessaire → optionnel **Restart project** puis attendre 2–3 min.",
  )
}
push("")

fs.mkdirSync(path.dirname(reportPath), { recursive: true })
fs.writeFileSync(reportPath, lines.join("\n") + "\n")
console.log("Wrote", reportPath)
process.exit(pgErrors.length === candidates.length ? 1 : 0)