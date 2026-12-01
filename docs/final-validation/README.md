# Dossier de validation finale — PFE Jannat Bloudan

**Index des livrables** (spécialité Business Intelligence).

| Fichier | Contenu |
|---------|---------|
| [AUDIT-INITIAL.md](./AUDIT-INITIAL.md) | État avant/après finalisation |
| [FINAL-TECHNICAL-REPORT.md](./FINAL-TECHNICAL-REPORT.md) | Synthèse technique |
| [ARCHITECTURE-FINAL.md](./ARCHITECTURE-FINAL.md) | Architecture & diagrammes |
| [DEVOPS-IMPLEMENTATION.md](./DEVOPS-IMPLEMENTATION.md) | CI/CD, Docker, Jenkins |
| [DATAOPS-IMPLEMENTATION.md](./DATAOPS-IMPLEMENTATION.md) | Lignage, qualité, pipelines |
| [MLOPS-IMPLEMENTATION.md](./MLOPS-IMPLEMENTATION.md) | Prévision ventes, drift |
| [AGENTOPS-IMPLEMENTATION.md](./AGENTOPS-IMPLEMENTATION.md) | Multi-agents, guardrails |
| [DEVSECOPS-IMPLEMENTATION.md](./DEVSECOPS-IMPLEMENTATION.md) | RBAC, scans, en-têtes |
| [DATA-QUALITY-REPORT.md](./DATA-QUALITY-REPORT.md) | Contrôles qualité données |
| [AI-EVALUATION-REPORT.md](./AI-EVALUATION-REPORT.md) | Évaluation agents |
| [TEST-RESULTS.md](./TEST-RESULTS.md) | Résultats de tests (référence) |
| [TEST-RESULTS-LATEST.md](./TEST-RESULTS-LATEST.md) | Dernière exécution automatique |
| [PRODUCTION-READINESS.md](./PRODUCTION-READINESS.md) | **Verdict gel & grille PASS/FAIL/BLOCKED** |
| [TEST-CAMPAIGN-INVENTORY.md](./TEST-CAMPAIGN-INVENTORY.md) | 76 tests Node + 80 E2E (inventaire) |
| [FINAL-SECURITY-AUDIT.md](./FINAL-SECURITY-AUDIT.md) | OWASP / ASVS |
| [SECURITY-BEFORE-AFTER.md](./SECURITY-BEFORE-AFTER.md) | Avant / après durcissement |
| [CLOSURE-CAMPAIGN-LATEST.md](./CLOSURE-CAMPAIGN-LATEST.md) | **Synthèse campagne de clôture** |
| [SUPABASE-DIAGNOSTIC-LATEST.md](./SUPABASE-DIAGNOSTIC-LATEST.md) | Diagnostic ENOTFOUND (sans secrets) |
| [DATAOPS-EXECUTION-REPORT-LATEST.md](./DATAOPS-EXECUTION-REPORT-LATEST.md) | DataOps données réelles (lecture seule) |
| [MLOPS-REAL-DATA-REPORT-LATEST.md](./MLOPS-REAL-DATA-REPORT-LATEST.md) | Origine 90j synthétique + REST réel |
| [PLAYWRIGHT-E2E-LATEST.md](./PLAYWRIGHT-E2E-LATEST.md) | Chromium / Mobile / WebKit |
| [LOAD-TEST-LATEST.md](./LOAD-TEST-LATEST.md) | Charge HTTP locale |
| [NPM-AUDIT-PROD-LATEST.txt](./NPM-AUDIT-PROD-LATEST.txt) | Sortie brute `npm audit --omit=dev` |
| [CAPTURES-CHECKLIST.md](./CAPTURES-CHECKLIST.md) | Captures rapport |
| [CHOIX-TECHNIQUES-NON-RETENUS.md](./CHOIX-TECHNIQUES-NON-RETENUS.md) | MLflow, TSE, refonte — pourquoi non |
| [MANUAL-ACTIONS.md](./MANUAL-ACTIONS.md) | Actions étudiante uniquement |
| [FINAL-ACCEPTANCE-CHECKLIST.md](./FINAL-ACCEPTANCE-CHECKLIST.md) | Critères d'acceptation |

## Regénérer les preuves (local)

```powershell
cd pfe-main
$env:NODE_OPTIONS="--use-system-ca"
npm run validation:campaign
```