# Rapport Technique Final de Clôture — Projet de Fin d'Études Jannat Bloudan

**Spécialité** : Ingénierie Informatique — Business Intelligence (BI)  
**Date de clôture technique locale** : 29 novembre 2026  
**Version validée localement** : `Next.js 16.4.6` · React 19 · TypeScript strict · 5 Microservices Fastify · BI Studio · DataOps v2.1 · MLOps v2.1 · AgentOps v2.2 · DevSecOps

---

## 1. Synthèse Avant / Après de la clôture technique

| Axe d'ingénierie | État avant clôture | État après clôture vérifié localement |
|---|---|---|
| **Sécurité (`npm audit --omit=dev`)** | **20 avis** (`1 critical` Next.js 16.2.6, `14 high`, `5 moderate`) | **4 avis `moderate` uniquement** (**`0 critical`**, **`0 high`**) — `Next.js 16.4.6`, `axios 1.21.1`, `zod 4.6.7`, build 202/202 PASS |
| **Diagnostic Supabase (`ENOTFOUND`)** | Cause non isolée | **Cause racine prouvée** : Pooler IPv4 joignable (`18.202.64.2`), mais tenant `postgres.cddqfgiffgaztgkrcyep` introuvable + `NXDOMAIN` sur `cddqfgiffgaztgkrcyep.supabase.co` |
| **DataOps & Réconciliation** | Tolérance unitaire `±0,02 €` sans contrôle cumulé ni rapport d'exécution | **Intégrité référentielle + plafond de dérive cumulée** + rapport réel [`docs/reports/dataops-execution-report.json`](file:///c:/Users/MSI/Downloads/pfe-main/pfe-main/docs/reports/dataops-execution-report.json) (`7/7 PASS`, V8 96,60 % lignes) |
| **MLOps (Prévision des ventes)** | Split 2-way (sélection et évaluation sur le même jeu de validation) | **Split strict 3-way (Train 58 j / Val 14 j sélection / Test 18 j final isolé) + Rolling-Origin CV (4 plis × 7 j) + persistance JSON `data/ml-artifacts/`** — Test MAE **43,61 € (-49,17 % vs Naive)**, Rolling CV **-22,65 %**, V8 **99,49 %** ; origine synthétique vs live explicitement typée ; MLflow évalué et écarté de façon justifiée |
| **AgentOps / LLMOps** | Garde-fous d'entrée/sortie directs principalement textuels | **RBAC au niveau des outils (`AGENT_TOOL_REGISTRY` `read_only`) + défense anti-injection INDIRECTE (`sanitizeUntrustedContextData`) + prompts `v2.2.0` + test E2E DataOps → BI → MLOps → Multi-Agents** (`6/6 PASS`, V8 97,67 %) |
| **Tests, Couverture V8 & E2E** | 67/67 tests sans mesure V8 ; WebKit absent (`12` échecs WebKit) | **70/70 tests PASS (100 %)** ; **couverture V8 réelle : 97,55 % lignes / 66,11 % branches / 100 % fonctions** sur modules cœur ; **WebKit 26.4 installé** → **96/100 PASS sur 5 profils** (100 % Chromium & Mobile Chrome) ; charge locale `Next.js 16.4.6` : **10 461 req · 0 % erreur** |
| **DevOps (`Jenkinsfile`, Docker)** | Alignement documenté sans audit des binaires locaux | Audit honnête (`docker`/`jenkins`/`k6` absents du poste Windows) ; stages applicatifs 1–7 exécutés et validés localement ; `Jenkinsfile` & `ci-cd.yml` alignés sans survendre une exécution Jenkins |

---

## 2. Artefacts exécutables générés et vérifiés

- Rapport DataOps : [`docs/reports/dataops-execution-report.json`](file:///c:/Users/MSI/Downloads/pfe-main/pfe-main/docs/reports/dataops-execution-report.json)
- Artefact MLOps versionné : [`data/ml-artifacts/sales-forecast-latest.json`](file:///c:/Users/MSI/Downloads/pfe-main/pfe-main/data/ml-artifacts/sales-forecast-latest.json)
- Rapport de charge locale `Next.js 16.4.6` : [`docs/reports/load-test-next1646.json`](file:///c:/Users/MSI/Downloads/pfe-main/pfe-main/docs/reports/load-test-next1646.json)
- Diagnostic Supabase lecture seule : [`scripts/diagnose-supabase.mjs`](file:///c:/Users/MSI/Downloads/pfe-main/pfe-main/scripts/diagnose-supabase.mjs)

---

## 3. Index complet des 14 livrables académiques (`docs/final-validation/`)

1. [AUDIT-INITIAL.md](file:///c:/Users/MSI/Downloads/pfe-main/pfe-main/docs/final-validation/AUDIT-INITIAL.md)
2. [ARCHITECTURE-FINAL.md](file:///c:/Users/MSI/Downloads/pfe-main/pfe-main/docs/final-validation/ARCHITECTURE-FINAL.md)
3. [DEVOPS-IMPLEMENTATION.md](file:///c:/Users/MSI/Downloads/pfe-main/pfe-main/docs/final-validation/DEVOPS-IMPLEMENTATION.md)
4. [DATAOPS-IMPLEMENTATION.md](file:///c:/Users/MSI/Downloads/pfe-main/pfe-main/docs/final-validation/DATAOPS-IMPLEMENTATION.md)
5. [MLOPS-IMPLEMENTATION.md](file:///c:/Users/MSI/Downloads/pfe-main/pfe-main/docs/final-validation/MLOPS-IMPLEMENTATION.md)
6. [AGENTOPS-IMPLEMENTATION.md](file:///c:/Users/MSI/Downloads/pfe-main/pfe-main/docs/final-validation/AGENTOPS-IMPLEMENTATION.md)
7. [DEVSECOPS-IMPLEMENTATION.md](file:///c:/Users/MSI/Downloads/pfe-main/pfe-main/docs/final-validation/DEVSECOPS-IMPLEMENTATION.md)
8. [DATA-QUALITY-REPORT.md](file:///c:/Users/MSI/Downloads/pfe-main/pfe-main/docs/final-validation/DATA-QUALITY-REPORT.md)
9. [AI-EVALUATION-REPORT.md](file:///c:/Users/MSI/Downloads/pfe-main/pfe-main/docs/final-validation/AI-EVALUATION-REPORT.md)
10. [TEST-RESULTS.md](file:///c:/Users/MSI/Downloads/pfe-main/pfe-main/docs/final-validation/TEST-RESULTS.md)
11. [CAPTURES-CHECKLIST.md](file:///c:/Users/MSI/Downloads/pfe-main/pfe-main/docs/final-validation/CAPTURES-CHECKLIST.md)
12. [MANUAL-ACTIONS.md](file:///c:/Users/MSI/Downloads/pfe-main/pfe-main/docs/final-validation/MANUAL-ACTIONS.md)
13. [FINAL-ACCEPTANCE-CHECKLIST.md](file:///c:/Users/MSI/Downloads/pfe-main/pfe-main/docs/final-validation/FINAL-ACCEPTANCE-CHECKLIST.md)
14. [FINAL-TECHNICAL-REPORT.md](file:///c:/Users/MSI/Downloads/pfe-main/pfe-main/docs/final-validation/FINAL-TECHNICAL-REPORT.md)
