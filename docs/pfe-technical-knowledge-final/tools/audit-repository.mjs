/**
 * Audit lecture seule — métadonnées et comptages pour pfe-technical-knowledge-final.
 */
import fs from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"
import { execSync } from "node:child_process"

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT = path.resolve(__dirname, "..", "..", "..")
const OUT = path.resolve(__dirname, "..", "preuves", "audit-snapshot.json")

function walk(dir, pred, acc = []) {
  if (!fs.existsSync(dir)) return acc
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, ent.name)
    if (ent.isDirectory()) walk(p, pred, acc)
    else if (pred(p)) acc.push(p)
  }
  return acc
}

function scanSql() {
  const files = walk(path.join(ROOT, "scripts"), (p) => p.endsWith(".sql"))
  files.push(...walk(path.join(ROOT, "docs"), (p) => p.endsWith(".sql")))
  const tables = new Set()
  const policies = []
  const triggers = []
  const functions = []
  const indexes = []
  const views = []
  for (const f of files) {
    const t = fs.readFileSync(f, "utf8")
    for (const m of t.matchAll(/create\s+table\s+(?:if\s+not\s+exists\s+)?(?:public\.)?([a-z0-9_]+)/gi)) {
      tables.add(m[1].toLowerCase())
    }
    for (const m of t.matchAll(/create\s+policy\s+([a-z0-9_]+)/gi)) policies.push({ file: path.relative(ROOT, f), name: m[1] })
    for (const m of t.matchAll(/create\s+trigger\s+([a-z0-9_]+)/gi)) triggers.push({ file: path.relative(ROOT, f), name: m[1] })
    for (const m of t.matchAll(/create\s+(?:or\s+replace\s+)?function\s+(?:public\.)?([a-z0-9_]+)/gi))
      functions.push({ file: path.relative(ROOT, f), name: m[1] })
    for (const m of t.matchAll(/create\s+(?:unique\s+)?index\s+(?:if\s+not\s+exists\s+)?([a-z0-9_]+)/gi))
      indexes.push({ file: path.relative(ROOT, f), name: m[1] })
    for (const m of t.matchAll(/create\s+(?:or\s+replace\s+)?view\s+(?:public\.)?([a-z0-9_]+)/gi))
      views.push({ file: path.relative(ROOT, f), name: m[1] })
  }
  return {
    sqlFiles: files.length,
    uniqueTables: [...tables].sort(),
    tableCount: tables.size,
    policyMentions: policies.length,
    triggerMentions: triggers.length,
    functionMentions: functions.length,
    indexMentions: indexes.length,
    viewMentions: views.length,
    policies,
    triggers,
    functions,
    indexes,
    views,
  }
}

const apiRoutes = walk(path.join(ROOT, "app", "api"), (p) => p.endsWith("route.ts"))
const pages = walk(path.join(ROOT, "app"), (p) => p.endsWith("page.tsx"))

let git = { branch: null, commit: null, subject: null, dirty: null }
try {
  git.branch = execSync("git branch --show-current", { cwd: ROOT, encoding: "utf8" }).trim()
  git.commit = execSync("git rev-parse HEAD", { cwd: ROOT, encoding: "utf8" }).trim()
  git.subject = execSync("git log -1 --format=%s", { cwd: ROOT, encoding: "utf8" }).trim()
  const st = execSync("git status --porcelain", { cwd: ROOT, encoding: "utf8" })
  git.dirty = st.split(/\r?\n/).filter(Boolean).length
} catch {
  git.error = "git unavailable"
}

const snapshot = {
  generatedAt: new Date().toISOString(),
  analysisRefCommit: "85398e9a83da02f40367976da879c45b97550e92",
  note: "Working tree may have uncommitted changes; counts from filesystem scan.",
  git,
  frontend: { appRouterPages: pages.length, pagePaths: pages.map((p) => path.relative(ROOT, p)) },
  backend: { routeHandlers: apiRoutes.length },
  sql: scanSql(),
  microservices: ["api-gateway:8080", "auth-service:3001", "menu-service:3002", "order-service:3003", "reservation-service:3004"],
}

fs.mkdirSync(path.dirname(OUT), { recursive: true })
fs.writeFileSync(OUT, JSON.stringify(snapshot, null, 2), "utf8")
console.log("Wrote", OUT)
console.log("Pages:", pages.length, "API:", apiRoutes.length, "Tables (union scripts):", snapshot.sql.tableCount)