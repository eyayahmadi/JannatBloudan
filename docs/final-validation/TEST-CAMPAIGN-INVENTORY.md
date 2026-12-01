# Inventaire de la campagne de tests — gel technique 29/11/2026

> **Distinction obligatoire** : nombre de **tests Node** ≠ scénarios **Playwright** ≠ **couverture de code** (non instrumentée globalement sur tout le monorepo).

## Tests automatisés Node (`npm run test:all`)

| Suite | Commande | Tests (comptés) | Campagne |
|-------|----------|----------------:|----------|
| DevSecOps | `test:devsecops` | 5 | **PASS** |
| Intégrité financière & durcissement OWASP | `test:financial` | 6 | **PASS** |
| TVA allemande | `test:tax` | 3 | **PASS** |
| Factures / reste à payer | `test:invoice-remaining` | 5 | **PASS** |
| Tickets cuisine / i18n panier | `test:prep-ticket` | 7 | **PASS** |
| RBAC & secrets | `test:security` | 15 | **PASS** |
| Catalogue & i18n | `test:menu-i18n` | 7 | **PASS** |
| BI Studio | `test:bi` | 5 | **PASS** |
| Ops Hub | `test:ops` | 4 | **PASS** |
| DataOps | `test:dataops` | 7 | **PASS** |
| MLOps | `test:mlops` | 5 | **PASS** |
| AgentOps | `test:agentops` | 6 | **PASS** |
| Microservices (live) | `test:microservices:fault` | 1 | **PASS** |
| **Total Node** | | **76** | **76/76 PASS** |

Reproduction : `npm run typecheck` puis `npm run test:all`.

## End-to-end Playwright

| Fichier | Profils | Scénarios exécutés | Résultat campagne |
|---------|---------|-------------------:|-------------------|
| `e2e/api-security.spec.ts` | chromium, mobile-chrome, webkit, mobile-safari | 56 | **PASS** |
| `e2e/pfe-critical-workflows.spec.ts` | idem | 24 | **PASS** (après stabilisation RTL/WebKit) |
| **Total E2E** | 4 moteurs | **80** | **80/80 PASS** (`next dev` ou `PLAYWRIGHT_REUSE_SERVER=1`) |

Commande : voir `PLAYWRIGHT-E2E-LATEST.md`.

## Hors campagne automatique `test:all`

| Type | Statut | Note |
|------|--------|------|
| ESLint `npm run lint` | **BLOCKED** | `eslint` non installé en devDependencies |
| Couverture Istanbul/c8 globale | **NOT APPLICABLE** | Non mesurée sur l'ensemble du dépôt ; quelques pourcentages V8 cités ailleurs concernent des modules ciblés uniquement |
| Jenkins pipeline complet | **BLOCKED** | Agent Jenkins absent localement |
| DataOps/MLOps REST production | **BLOCKED** | Supabase `NXDOMAIN` / `fetch failed` |
| k6 (`test:load:k6`) | **NOT RUN** | Charge HTTP réalisée via `scripts/load-test.mjs` → `LOAD-TEST-LATEST.md` |

## Charge HTTP locale (non production)

Cible : `http://127.0.0.1:3099` après `npm run build && npm run start`. **0 % erreur** sur 12 stages (voir `LOAD-TEST-LATEST.md`).

## Historique « 67 tests »

L'ancien décompte **~67** correspondait à la campagne **sans** la suite `test:financial` (6 tests) et avant l'ajout DataOps 7. Le total actuel reproductible est **76 tests Node** + **80 E2E**.