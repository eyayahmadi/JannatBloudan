# 08 — Tests, Qualité Logicielle, Couverture de Code V8 et Validation

## 1. Distinction rigoureuse des métriques de validation

Afin d'éviter toute confusion méthodologique devant le jury :
- **Tests automatisés présents et exécutés (`test:all`)** : **76 tests** répartis en 12 suites → **76 / 76 réussis (100 %)**, `0` échec.
- **Couverture de code réelle (Node V8 `--experimental-test-coverage`)** : mesurée exclusivement sur les **9 modules métier/sécurité/BI/DataOps/MLOps/AgentOps instrumentés** → **97,56 % lignes · 68,15 % branches · 100,00 % fonctions**. *(Les composants UI React et pages Next.js sont validés par `tsc --noEmit`, `next build` et Playwright E2E, et non instrumentés par V8.)*
- **Tests E2E Playwright (5 profils navigateurs, WebKit 26.4 installé)** : **100 tests exécutés** → **96 réussis**, **4 échecs** (100 % sur Chromium 20/20 et Mobile Chrome 20/20 ; 56/60 sur WebKit, les 4 échecs étant dus aux notifications `pageerror` d'annulation de `fetch` de fond lors des `page.reload()`).
- **Tests de charge locaux (`127.0.0.1:3000`, `Next.js 16.4.6`)** : **10 461 requêtes HTTP** sur 4 routes à 10/50/100 VU → **0 % erreur**.
- **Linting ESLint (`npm run lint`)** : **BLOQUÉ** (`eslint` absent de `devDependencies` sur cet environnement ; analyse statique assurée par `tsc --noEmit` strict + `test:devsecops`).

---

## 2. Matrice complète de validation et commandes de reproduction

| ID | Domaine / Fonctionnalité | Objectif | Données / Préconditions | Résultat obtenu | Statut | Commande de reproduction |
|---|---|---|---|---|---|---|
| **T-01** | Typage statique global | Zéro erreur TypeScript sur 108 pages & 167 APIs | Node 22, `tsconfig.json` strict | `0` erreur | **PASS** | `npm.cmd run typecheck` |
| **T-02** | Build production Next.js | Compiler toutes les routes App Router (`Next.js 16.4.6`) | Environnement local | **202 / 202 routes** (11,2 s) | **PASS** | `npm.cmd run build` |
| **T-03** | DevSecOps statique | 0 secret codé en dur, `.gitignore`, 6 headers (dont CSP/HSTS), RBAC critique, 0 bypass TLS | Code source suivi | **5 / 5 PASS** (V8 96,83 %) | **PASS** | `npm.cmd run test:devsecops` |
| **T-04** | Intégrité financière & OWASP | TVA 19 %/7 % centimes, remises, magic bytes uploads, rate-limit, audit SHA-256 | Jeux déterministes isolés | **6 / 6 PASS** (V8 `tax` 100 %, `hardening` 96,59 %) | **PASS** | `npm.cmd run test:financial` |
| **T-05** | Calcul TVA TTC → HT/TVA | Vérifier splits 10 €, 9 €, 0 € à 19 % | Isolé | **3 / 3 PASS** | **PASS** | `npm.cmd run test:tax` |
| **T-06** | Reste à payer & split caisse | Factures payées, brouillons, paiements partiels | Isolé | **5 / 5 PASS** | **PASS** | `npm.cmd run test:invoice-remaining` |
| **T-07** | Tickets KDS bilingues | Absence de prix, badge station, options FR/AR | Isolé | **7 / 7 PASS** (V8 92,19 %) | **PASS** | `npm.cmd run test:prep-ticket` |
| **T-08** | Sécurité RBAC & secrets | 8 rôles, `getUser()`, 0 `SERVICE_ROLE` côté client, 100 % gardes admin/caisse/pos/stock | Code source suivi | **15 / 15 PASS** | **PASS** | `npm.cmd run test:security` |
| **T-09** | Sync Menu & i18n 4 langues | `BroadcastChannel`, `invalidateMenuCache`, stock défaut 100, FR/EN/DE/AR | Isolé | **7 / 7 PASS** | **PASS** | `npm.cmd run test:menu-i18n` |
| **T-10** | Moteur BI Studio | 5 KPI, 8 dim, 10 graphiques, BCG, décisions NLG, RBAC | Isolé | **5 / 5 PASS** (V8 97,27 %) | **PASS** | `npm.cmd run test:bi` |
| **T-11** | Ops Hub (Qualité 4D & Feature Store) | 4 dimensions qualité, features IA, modèles MLOps, CI | Isolé | **4 / 4 PASS** (V8 97,53 %) | **PASS** | `npm.cmd run test:ops` |
| **T-12** | DataOps (Lignage & Réconciliation) | 14 nœuds, dédup idempotente, intégrité FK, dérive cumulée `±0,02 €` | Fixtures isolées | **7 / 7 PASS** (V8 96,60 %) | **PASS** | `npm.cmd run test:dataops` |
| **T-13** | MLOps Prévision Ventes | Split 3-way 58/14/18 j, Rolling CV 4 plis, persistance JSON, drift +60 % | `synthetic_benchmark_90d` | **5 / 5 PASS** (Test -49,17 % MAE, V8 99,49 %) | **PASS** | `npm.cmd run test:mlops` |
| **T-14** | AgentOps & Orchestration IA | Prompts v2.2, 12 scénarios directs, injection indirecte, RBAC outils `read_only`, E2E BI/ML | Isolé | **6 / 6 PASS** (V8 97,67 %) | **PASS** | `npm.cmd run test:agentops` |
| **T-15** | Microservices Fault-Isolation | Build 5 services + arrêt live `reservation-service` → `503` isolé, `auth` sain | Ports locaux `400x` | **5/5 builds + 1/1 PASS** (2,43 s) | **PASS** | `npm.cmd run test:microservices:fault` |
| **T-16** | E2E Playwright 5 profils | RBAC 401, RTL arabe, mobile 375/390 px, réservation, guardrail live | `next start :3000` | **96 / 100 PASS** (Chromium 20/20, Mobile Chrome 20/20, WebKit 56/60) | **PARTIAL** | `npx.cmd playwright test e2e/api-security.spec.ts e2e/pfe-critical-workflows.spec.ts` |
| **T-17** | Charge locale contrôlée | 10 / 50 / 100 VU sur `/`, `/menu`, `/table/1/menu`, `/login` | `127.0.0.1:3000` uniquement | **10 461 req · 0 % erreur** (`load-test-next1646.json`) | **PASS** | `node scripts/load-test.mjs --base http://127.0.0.1:3000 --vus 10,50,100` |
| **T-18** | Audit dépendances prod | Détection CVE critiques/élevées | `NODE_OPTIONS=--use-system-ca` | **0 Critical · 0 High** (4 moderate `google-gax`) | **PASS** | `npm.cmd audit --omit=dev` |

---

## 3. Évaluation synthétique selon ISO/IEC 25010 *(sans revendication de certification)*
- **Adéquation fonctionnelle** : 96 fonctionnalités vérifiées, 202 routes compilées.
- **Performance** : p95 `/menu` = 54,8 ms (10 VU) à 328,2 ms (100 VU), API Gateway jusqu'à 1 218 req/s, 0 % erreur.
- **Sécurité & Fiabilité** : 0 Critical/High, RBAC/RLS, fault isolation live, rollback ML automatique, fallback IA déterministe.
- **Maintenabilité & Portabilité** : 0 erreur TS, V8 **97,56 % lignes / 100 % fonctions** sur modules cœur, Docker/Vercel/Render.
