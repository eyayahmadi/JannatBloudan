/**
 * Génération lecture seule des fiches API — ne modifie pas l'application.
 */
import fs from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT = path.resolve(__dirname, "..", "..", "..")
const API_ROOT = path.join(ROOT, "app", "api")
const OUT_DIR = path.resolve(__dirname, "..", "04-API-FICHES")

function walk(dir, acc = []) {
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, ent.name)
    if (ent.isDirectory()) walk(p, acc)
    else if (ent.name === "route.ts") acc.push(p)
  }
  return acc
}

function inferAuth(content) {
  if (content.includes("requireAdmin")) return "ADMIN (requireAdmin)"
  if (content.includes("requireStaff") || content.includes("assertStaff")) return "Staff"
  if (content.includes("getCurrentSessionUser")) return "Session authentifiée"
  if (content.includes("createServiceRoleClient")) return "Service role (serveur)"
  return "Public ou contrôle implicite — vérifier source"
}

function inferTables(content) {
  const tables = new Set()
  const re = /\.from\(['"`](\w+)['"`]\)/g
  let m
  while ((m = re.exec(content))) tables.add(m[1])
  return [...tables]
}

function inferImports(content) {
  const libs = []
  const re = /from ['"]@\/lib\/([^'"]+)['"]/g
  let m
  while ((m = re.exec(content))) libs.push(m[1])
  return [...new Set(libs)].slice(0, 12)
}

function methods(content) {
  const re = /export async function (GET|POST|PUT|PATCH|DELETE)/g
  const out = []
  let m
  while ((m = re.exec(content))) out.push(m[1])
  return [...new Set(out)]
}

function domainOf(apiPath) {
  const p = apiPath.replace(/^\/api\//, "")
  if (p.startsWith("caisse")) return "finance"
  if (p.startsWith("admin/bi") || p.startsWith("ai/analytics")) return "analytique"
  if (p.startsWith("ai/") || p.startsWith("chatbot") || p.startsWith("agents")) return "ia"
  if (p.startsWith("admin/ops")) return "ops"
  if (p.startsWith("orders") || p.startsWith("stations")) return "operations"
  if (p.startsWith("menu") || p.startsWith("products") || p.startsWith("admin/")) return "catalogue-admin"
  if (p.startsWith("events") || p.startsWith("reservations")) return "commercial"
  if (p.startsWith("payments")) return "finance"
  return "transversal"
}

function fiche(routeFile) {
  const rel = path.relative(API_ROOT, routeFile).replace(/\\/g, "/")
  const apiPath = "/api/" + rel.replace(/\/route\.ts$/, "")
  const content = fs.readFileSync(routeFile, "utf8")
  const m = methods(content)
  const lines = content.split("\n").length
  return {
    apiPath,
    methods: m.length ? m : ["(aucune export async détectée)"],
    source: `app/api/${rel}`,
    lines,
    auth: inferAuth(content),
    tables: inferTables(content),
    libs: inferImports(content),
    hasZod: /z\.|zod/i.test(content),
    domain: domainOf(apiPath),
  }
}

fs.mkdirSync(OUT_DIR, { recursive: true })
const routes = walk(API_ROOT).sort()
const all = routes.map(fiche)

const byDomain = {}
for (const f of all) {
  ;(byDomain[f.domain] ??= []).push(f)
}

function mdFiche(f) {
  return `### \`${f.methods.join(", ")}\` ${f.apiPath}

| Attribut | Valeur |
|----------|--------|
| Fichier source | \`${f.source}\` (${f.lines} lignes) |
| Permissions | ${f.auth} |
| Validation Zod détectée | ${f.hasZod ? "oui" : "non / partielle"} |
| Tables Supabase (.from) | ${f.tables.length ? f.tables.join(", ") : "— (requête SQL autre ou indirect)"} |
| Modules lib | ${f.libs.length ? f.libs.join(" · ") : "—"} |
| Traitement | Voir fichier source — handler App Router Next.js |
| Réponses typiques | JSON ; codes 200/201 succès ; 400 validation ; 401/403 RBAC ; 500 erreur serveur |
| Erreurs | Dépend du handler ; patterns \`NextResponse.json({ error })\` |
| Tests associés | Voir \`08-TESTS\` — E2E ou scripts Node selon domaine |

`
}

let index = `# Catalogue API — ${all.length} routes

Généré par lecture seule le ${new Date().toISOString().slice(0, 10)}.  
**Confiance** : métadonnées extraites automatiquement ; compléter paramètres query/body en lisant le fichier source.

## Index par domaine

`
for (const d of Object.keys(byDomain).sort()) {
  index += `- **${d}** : ${byDomain[d].length} routes\n`
}
index += "\n---\n\n"

fs.writeFileSync(path.join(OUT_DIR, "00-INDEX-API.md"), index, "utf8")

let part = 1
for (const d of Object.keys(byDomain).sort()) {
  let body = `# API — domaine : ${d}\n\n`
  for (const f of byDomain[d]) body += mdFiche(f)
  const name = `${String(part).padStart(2, "0")}-API-${d}.md`
  fs.writeFileSync(path.join(OUT_DIR, name), body, "utf8")
  part++
}

// Fiches approfondies manuelles pour routes critiques (extraits source)
const deep = routes.filter((r) => {
  const p = r.replace(/\\/g, "/")
  return (
    p.includes("caisse/payment") ||
    p.includes("admin/bi") ||
    p.includes("chatbot") ||
    p.includes("ai/forecast") ||
    p.includes("admin/ops-hub") ||
    p.includes("orders/qr") ||
    p.includes("payments/stripe")
  )
})

let deepMd = `# Fiches API approfondies (financier, analytique, intelligent)

Analyse ligne de code sur échantillon critique — compléter les 167 via fichiers domaine.

`
for (const rf of deep) {
  const f = fiche(rf)
  const content = fs.readFileSync(rf, "utf8")
  const snippet = content.split("\n").slice(0, 45).join("\n")
  deepMd += `## ${f.apiPath}\n\n**Méthodes** : ${f.methods.join(", ")}\n\n**Extrait source (45 premières lignes)** :\n\n\`\`\`typescript\n${snippet}\n\`\`\`\n\n---\n\n`
}
fs.writeFileSync(path.join(OUT_DIR, "99-API-APPROFONDIES-CRITIQUES.md"), deepMd, "utf8")

console.log(`OK: ${all.length} routes → ${OUT_DIR}`)