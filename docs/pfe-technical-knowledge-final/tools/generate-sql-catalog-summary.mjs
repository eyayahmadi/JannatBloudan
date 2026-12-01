import fs from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const inv = JSON.parse(
  fs.readFileSync(path.resolve(__dirname, "..", "preuves", "sql-schema-inventory.json"), "utf8"),
)
const d = inv.deduplicatedCounts
const r = inv.rawCounts
let md = `# Catalogues SQL — synthèse vérifiée\n\nGénéré depuis \`preuves/sql-schema-inventory.json\`.\n\n## Réconciliation des comptages annoncés\n\n| Objet | Ancien rapport | Brut (occurrences) | Dédoublonné |\n|-------|----------------|--------------------|--------------|\n| Tables actives | 114 | CREATE ${r.tables} | **${d.netActiveTables}** noms uniques |\n| Fonctions/RPC | 27 | ${r.functions} | **${d.totalUniqueFunctions}** |\n| Triggers | 64 | ${r.triggers} | **${d.totalUniqueTriggers}** |\n| Politiques RLS | 70 | ${r.policies} | **${d.totalUniquePolicies}** |\n| Index | 226 | ${r.indexes} | **${d.totalUniqueIndexes}** |\n| Vues | 28 | ${r.views} | **${d.totalUniqueViews}** |\n| FK | — | — | **${d.totalUniqueFKs}** |\n| Enums | — | ${r.enums} types | **${d.totalUniqueEnums}** uniques |\n\n**Note RLS 70 vs 37** : comptage antérieur = occurrences \`CREATE POLICY\` partielles ou doublons scripts ; inventaire détaillé = **37 noms uniques**.\n\n## Fichiers sources SQL\n\n${inv.sqlFiles.length} fichiers (\`scripts/\`, \`supabase/migrations/\`, \`docs/DATABASE_SCHEMA.sql\`).\n\n## Extraits\n\n### Vues (liste)\n\n`
for (const v of inv.views.slice(0, 40)) {
  md += `- \`${v.name}\` (${v.file})\n`
}
md += `\n### Triggers (échantillon 25)\n\n`
for (const t of inv.triggers.slice(0, 25)) {
  md += `- \`${t.name}\` on ${t.table ?? "?"} — ${t.file}\n`
}
md += `\nVoir JSON pour listes complètes triggers, policies, indexes, FK.\n`
fs.writeFileSync(path.resolve(__dirname, "..", "07-CATALOGUES-SQL.md"), md, "utf8")
console.log("Wrote 07-CATALOGUES-SQL.md")