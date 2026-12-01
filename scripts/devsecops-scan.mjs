#!/usr/bin/env node
/**
 * DevSecOps Static & Configuration Security Gate
 * - Scans source files for accidental hardcoded secrets (NEVER prints matched values)
 * - Verifies .gitignore excludes .env* secret files
 * - Verifies security HTTP headers in next.config.mjs
 * - Verifies RBAC guards on sensitive admin / BI / AI / Ops API endpoints
 * - Verifies absence of dangerous runtime security bypasses (e.g. NODE_TLS_REJECT_UNAUTHORIZED=0)
 *
 * Run: npm run test:devsecops
 */
import test from "node:test"
import assert from "node:assert/strict"
import fs from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")

const SCAN_DIRS = ["app", "components", "lib", "services", "scripts", "infrastructure", ".github"]
const SKIP_DIRS = new Set(["node_modules", ".next", "dist", ".git", "coverage", "playwright-report", "test-results"])
const SCAN_EXTS = new Set([".ts", ".tsx", ".js", ".mjs", ".cjs", ".json", ".yml", ".yaml", ".sh", ".ps1"])

// High-confidence secret patterns — matched values are NEVER logged
const SECRET_PATTERNS = [
  { id: "openai-sk", regex: /\bsk-(?:proj-)?[A-Za-z0-9_-]{32,}\b/ },
  { id: "stripe-live", regex: /\bsk_live_[A-Za-z0-9]{20,}\b/ },
  { id: "stripe-webhook", regex: /\bwhsec_[A-Za-z0-9]{24,}\b/ },
  { id: "github-pat", regex: /\bghp_[A-Za-z0-9]{30,}\b/ },
  { id: "aws-access-key", regex: /\bAKIA[0-9A-Z]{16}\b/ },
  { id: "private-key-pem", regex: /-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----/ },
]

function collectFiles(dir, out = []) {
  if (!fs.existsSync(dir)) return out
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (SKIP_DIRS.has(entry.name)) continue
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) {
      collectFiles(full, out)
    } else if (entry.isFile() && SCAN_EXTS.has(path.extname(entry.name))) {
      out.push(full)
    }
  }
  return out
}

test("DevSecOps 1: No hardcoded high-confidence secrets in tracked source directories", () => {
  const findings = []
  for (const relDir of SCAN_DIRS) {
    const files = collectFiles(path.join(ROOT, relDir))
    for (const file of files) {
      const rel = path.relative(ROOT, file).replace(/\\/g, "/")
      // Exclude this scanner itself from pattern self-match
      if (rel === "scripts/devsecops-scan.mjs" || rel === "scripts/test-agentops-eval.mjs") continue
      const text = fs.readFileSync(file, "utf8")
      for (const pat of SECRET_PATTERNS) {
        if (pat.regex.test(text)) {
          findings.push({ file: rel, rule: pat.id })
        }
      }
    }
  }
  assert.deepEqual(
    findings,
    [],
    `Secrets potentiels détectés (valeurs masquées) : ${JSON.stringify(findings)}`,
  )
})

test("DevSecOps 2: .gitignore protects .env secret files from Git commits", () => {
  const gitignorePath = path.join(ROOT, ".gitignore")
  assert.ok(fs.existsSync(gitignorePath), ".gitignore doit exister")
  const content = fs.readFileSync(gitignorePath, "utf8")
  assert.ok(
    /^\.env\*?$/m.test(content) || /^\.env\.local$/m.test(content),
    ".gitignore doit ignorer .env / .env.local",
  )
})

test("DevSecOps 3: next.config.mjs enforces core HTTP security headers", () => {
  const nextCfg = fs.readFileSync(path.join(ROOT, "next.config.mjs"), "utf8")
  const requiredHeaders = [
    "X-Frame-Options",
    "X-Content-Type-Options",
    "Referrer-Policy",
    "Strict-Transport-Security",
    "Content-Security-Policy",
    "Permissions-Policy",
  ]
  for (const h of requiredHeaders) {
    assert.ok(nextCfg.includes(h), `En-tête de sécurité manquant dans next.config.mjs : ${h}`)
  }
})

test("DevSecOps 4: Sensitive Admin, BI, AI Forecast & Ops API routes enforce RBAC", () => {
  const guardedRoutes = [
    { path: "app/api/admin/bi/route.ts", guard: /requireRoles\s*\(/ },
    { path: "app/api/admin/ops-hub/route.ts", guard: /requireRoles\s*\(/ },
    { path: "app/api/ai/forecast/route.ts", guard: /requireRoles\s*\(|requireAdmin\s*\(/ },
    { path: "app/api/ai/analytics/route.ts", guard: /requireRoles\s*\(|requireAdmin\s*\(/ },
    { path: "app/api/ai/coordinator/route.ts", guard: /requireRoles\s*\(|requireAdmin\s*\(/ },
    { path: "app/api/chatbot/route.ts", guard: /requireAdmin\s*\(/ },
    { path: "services/auth-service/src/server.ts", guard: /verifyBearer/ },
    { path: "services/menu-service/src/routes/menu.ts", guard: /ALLOWED_PRODUCT_UPDATE_FIELDS/ },
  ]
  for (const item of guardedRoutes) {
    const full = path.join(ROOT, item.path)
    assert.ok(fs.existsSync(full), `Fichier critique introuvable : ${item.path}`)
    const src = fs.readFileSync(full, "utf8")
    assert.match(src, item.guard, `Contrôle sécurité/RBAC manquant dans ${item.path}`)
  }
})

test("DevSecOps 5: No TLS verification bypass (NODE_TLS_REJECT_UNAUTHORIZED=0) in app/lib/services", () => {
  const offenders = []
  for (const relDir of ["app", "lib", "services"]) {
    for (const file of collectFiles(path.join(ROOT, relDir))) {
      const src = fs.readFileSync(file, "utf8")
      if (/NODE_TLS_REJECT_UNAUTHORIZED\s*=\s*["']?0["']?/.test(src)) {
        offenders.push(path.relative(ROOT, file).replace(/\\/g, "/"))
      }
    }
  }
  assert.deepEqual(offenders, [], `Contournement TLS interdit détecté : ${JSON.stringify(offenders)}`)
})
