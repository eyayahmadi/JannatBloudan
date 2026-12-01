/**
 * Fusionne le rapport intégral en un seul Markdown (pour export PDF).
 */
import fs from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const RAPPORT = path.resolve(__dirname, "..", "RAPPORT-INTEGRAL")
const OUT = path.resolve(__dirname, "..", "EXPORT", "RAPPORT-INTEGRAL-COMPLET.md")

const order = [
  "00-AVANT-PROPOS.md",
  "CH-01-Introduction.md",
  "CH-02-Contexte-et-existant.md",
  "CH-03-Besoins-et-Specifications.md",
  "CH-04-Conception-Architecture.md",
  "CH-05-Realisation-Frontend.md",
  "CH-06-Realisation-Backend.md",
  "CH-07-Gestion-Financiere.md",
  "CH-08-Business-Intelligence.md",
  "CH-09-Intelligence-Artificielle.md",
  "CH-10-Securite.md",
  "CH-11-Tests-et-Validation.md",
  "CH-12-DevOps-Exploitation.md",
  "CH-13-Valeur-Ajoutee.md",
  "CH-14-Limites-et-Perspectives.md",
  "CH-15-Conclusion-Generale.md",
]

fs.mkdirSync(path.dirname(OUT), { recursive: true })
let body = `---\ntitle: "PFE Jannat Bloudan — Rapport intégral V0"\nauthor: "Yahmadi"\ndate: "2026-11-29"\nlang: fr\n---\n\n`
for (const f of order) {
  const p = path.join(RAPPORT, f)
  if (!fs.existsSync(p)) {
    body += `\n\n<!-- MANQUANT: ${f} -->\n\n`
    continue
  }
  body += `\n\n---\n\n`
  body += fs.readFileSync(p, "utf8")
}
fs.writeFileSync(OUT, body, "utf8")
console.log("Merged:", OUT, "bytes:", body.length)