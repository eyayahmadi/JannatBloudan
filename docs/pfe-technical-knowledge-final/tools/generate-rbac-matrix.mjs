import fs from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const api = JSON.parse(
  fs.readFileSync(path.resolve(__dirname, "..", "preuves", "apis-exact-audit.json"), "utf8"),
)
let md = `# Matrice RBAC — API (extrait machine)\n\nSource : \`preuves/apis-exact-audit.json\` · ${api.summary.totalFiles} fichiers · ${api.summary.totalHandlers} handlers HTTP.\n\n## Synthèse garde-fous\n\n| Garde | Nombre |\n|-------|--------|\n| requireAdmin | ${api.summary.requireAdminCount} |\n| requireRoles | ${api.summary.requireRolesCount} |\n| Public / sans garde explicite | ${api.summary.publicOrNoGuardCount} |\n\n## Routes sensibles sans garde explicite (à auditer)\n\n`
for (const p of api.summary.unguardedAdminCaisseAiStations ?? []) {
  md += `- \`${p}\`\n`
}
md += `\n## Détail par route (échantillon protégées)\n\n| Route | Méthodes | Garde |\n|-------|----------|-------|\n`
for (const r of (api.apis ?? []).slice(0, 80)) {
  md += `| \`${r.url}\` | ${(r.methods ?? []).join(",")} | ${(r.guards ?? []).join("; ")} |\n`
}
md += `\n## Alias \`STAFF\` dans requireRoles\n\nLes constantes \`requireRoles(["ADMIN", "STAFF"])\` **ne matchent pas** \`normalizeRole("STAFF")→SERVER\`. Voir \`21-CONTRADICTIONS\`.\n`
fs.writeFileSync(path.resolve(__dirname, "..", "preuves", "rbac-matrix-api.md"), md, "utf8")
console.log("rbac-matrix-api.md")