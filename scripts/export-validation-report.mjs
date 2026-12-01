#!/usr/bin/env node
/**
 * Exécute typecheck + test:all et écrit docs/final-validation/TEST-RESULTS-LATEST.md
 * Usage: node scripts/export-validation-report.mjs
 */
import { execSync } from "node:child_process"
import fs from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")
const out = path.join(root, "docs/final-validation/TEST-RESULTS-LATEST.md")

function run(cmd) {
  try {
    const stdout = execSync(cmd, { cwd: root, encoding: "utf8", stdio: "pipe" })
    return { ok: true, stdout }
  } catch (e) {
    return { ok: false, stdout: (e.stdout || "") + (e.stderr || "") + (e.message || "") }
  }
}

const started = new Date().toISOString()
const typecheck = run("npm run typecheck")
const tests = run("npm run test:all")

const md = `# Résultats d'exécution — ${new Date().toLocaleString("fr-FR")}

Généré par \`scripts/export-validation-report.mjs\` (reproductible).

## Commandes

| Étape | Statut |
|-------|--------|
| \`npm run typecheck\` | ${typecheck.ok ? "**PASS**" : "**FAIL**"} |
| \`npm run test:all\` | ${tests.ok ? "**PASS**" : "**FAIL**"} |

## Suites incluses dans test:all

DevSecOps, **intégrité financière (6)**, taxes, factures, tickets cuisine, RBAC, menu/i18n, BI, Ops hub, DataOps, MLOps, AgentOps, isolation microservices — **76 tests Node** (voir \`TEST-CAMPAIGN-INVENTORY.md\`).

## Journal (extrait)

\`\`\`
${(tests.stdout || typecheck.stdout || "").slice(-4000)}
\`\`\`

## Référentiel

Détail historique : \`TEST-RESULTS.md\` · Checklist : \`FINAL-ACCEPTANCE-CHECKLIST.md\`
`

fs.writeFileSync(out, md)
console.log("Wrote", out)
process.exit(typecheck.ok && tests.ok ? 0 : 1)