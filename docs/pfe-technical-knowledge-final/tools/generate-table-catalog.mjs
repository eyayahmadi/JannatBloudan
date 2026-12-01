import fs from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const snap = JSON.parse(
  fs.readFileSync(path.resolve(__dirname, "..", "preuves", "audit-snapshot.json"), "utf8"),
)
const tables = snap.sql.uniqueTables
let md = `# Dictionnaire de données — catalogue tables (union scripts)\n\n**${tables.length}** noms uniques · généré ${snap.generatedAt}\n\n`
for (const t of tables) {
  md += `## \`${t}\`\n\n- **Domaine** : à inférer depuis migrations (\`scripts/*\`)\n- **RLS** : voir politiques ciblant la table\n- **Relations** : voir \`08-MCD-MLD-MPD.md\` et \`diagrammes/database/mcd-erp-core.mmd\`\n\n`
}
fs.writeFileSync(path.resolve(__dirname, "..", "07-DICTIONNAIRE-DE-DONNEES.md"), md, "utf8")
console.log("Tables:", tables.length)