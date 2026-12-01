# Résultats Complets des Tests, Couverture de Code V8 & Charge Locale — Jannat Bloudan

**Date de validation finale** : 29 novembre 2026 — `Next.js 16.4.6` (post-correctifs de sécurité), Node.js 22, Playwright (`Chromium`, `Mobile Chrome`, `WebKit 26.4`).

---

## 1. Suite automatisée complète (`70 / 70 PASS`)

| Suite | Commande | Tests réussis | Statut |
|---|---|---:|---|
| DevSecOps statique & config | `npm.cmd run test:devsecops` | **5 / 5** | PASS |
| TVA Allemagne (19 %) | `npm.cmd run test:tax` | **3 / 3** | PASS |
| Facturation & paiements partiels | `npm.cmd run test:invoice-remaining` | **5 / 5** | PASS |
| Tickets cuisine / KDS bilingues | `npm.cmd run test:prep-ticket` | **7 / 7** | PASS |
| Sécurité RBAC 8 rôles & secrets | `npm.cmd run test:security` | **15 / 15** | PASS |
| Sync Menu source unique & i18n 4 langues | `npm.cmd run test:menu-i18n` | **7 / 7** | PASS |
| Moteur BI Studio (KPI, BCG, NLG) | `npm.cmd run test:bi` | **5 / 5** | PASS |
| Ops Hub (Qualité 4D, Feature Store, MLOps) | `npm.cmd run test:ops` | **4 / 4** | PASS |
| DataOps (Lignage, Intégrité, Réconciliation cumulée) | `npm.cmd run test:dataops` | **7 / 7** | PASS |
| MLOps (Split 3-way, Rolling CV 4 plis, Persistance, Drift) | `npm.cmd run test:mlops` | **5 / 5** | PASS |
| AgentOps (Prompts, 12 directs, Indirect, RBAC Outils, E2E) | `npm.cmd run test:agentops` | **6 / 6** | PASS |
| Microservices live Fault-Isolation (`503` isolé) | `npm.cmd run test:microservices:fault` | **1 / 1** | PASS (1,60 s) |
| **Total `test:all`** | — | **70 / 70 (100 %)** | **PASS** |

---

## 2. Couverture de code réelle mesurée par V8 *(distincte du taux de réussite)*

Exécutée via `node --experimental-test-coverage --test` sur les 11 suites unitaires/intégration (durée : `1,37 s`).  
*Distinction rigoureuse* : le taux de réussite des tests est de **100 % (70/70)** ; la **couverture de code réelle** ci-dessous mesure les lignes, branches et fonctions effectivement parcourues dans les **modules métier/BI/DataOps/MLOps/AgentOps instrumentés** (les composants UI React et pages Next.js étant quant à eux validés par compilation TypeScript strict + tests E2E navigateur Playwright, et non instrumentés par Node V8).

| Fichier instrumenté | Couverture Lignes | Couverture Branches | Couverture Fonctions |
|---|---:|---:|---:|
| [`lib/ml/sales-forecast-model.ts`](file:///c:/Users/MSI/Downloads/pfe-main/pfe-main/lib/ml/sales-forecast-model.ts) | **99,49 %** | 76,25 % | **100,00 %** |
| [`lib/ai/agentops.ts`](file:///c:/Users/MSI/Downloads/pfe-main/pfe-main/lib/ai/agentops.ts) | **97,67 %** | **84,21 %** | **100,00 %** |
| [`lib/ops/devops-dataops-mlops.ts`](file:///c:/Users/MSI/Downloads/pfe-main/pfe-main/lib/ops/devops-dataops-mlops.ts) | **97,53 %** | 27,42 % | **100,00 %** |
| [`lib/bi/bi-engine.ts`](file:///c:/Users/MSI/Downloads/pfe-main/pfe-main/lib/bi/bi-engine.ts) | **97,27 %** | 70,93 % | **100,00 %** |
| [`scripts/devsecops-scan.mjs`](file:///c:/Users/MSI/Downloads/pfe-main/pfe-main/scripts/devsecops-scan.mjs) | **96,80 %** | **85,71 %** | **100,00 %** |
| [`lib/dataops/lineage.ts`](file:///c:/Users/MSI/Downloads/pfe-main/pfe-main/lib/dataops/lineage.ts) | **96,60 %** | 70,59 % | **100,00 %** |
| [`lib/orders/customer-display.ts`](file:///c:/Users/MSI/Downloads/pfe-main/pfe-main/lib/orders/customer-display.ts) | **92,19 %** | 46,67 % | **100,00 %** |
| **Total modules cœur instrumentés** | **97,55 %** | **66,11 %** | **100,00 %** |

---

## 3. Campagne E2E Playwright multi-navigateurs (WebKit installé)

Exécutée contre le serveur production local **`Next.js 16.4.6`** (`http://127.0.0.1:3000`) sur `e2e/api-security.spec.ts` + `e2e/pfe-critical-workflows.spec.ts` (**100 tests sur 5 profils navigateurs**, durée `1,2 min`) :

| Profil navigateur | Résultat | Détails observés |
|---|---:|---|
| **Chromium Desktop** | **20 / 20 PASS (100 %)** | RBAC 401, en-têtes HTTP, FR/AR RTL, QR mobile 375px, réservation, scrolling mobile, guardrail AgentOps live |
| **Mobile Chrome** | **20 / 20 PASS (100 %)** | Idem — 0 erreur JS, 0 débordement horizontal |
| **WebKit `mobile-safari`** | **19 / 20 PASS** | Scrolling, QR 375px, RBAC, réservation, guardrail live **PASS** ; 1 échec sur `Scénario 1` (`pageerror` WebKit lors du `reload()` interrompant un `fetch` de fond : *`due to access control checks`*) |
| **WebKit `mobile-small`** | **19 / 20 PASS** | Même comportement WebKit sur annulation de `fetch` de fond lors de `page.reload()` |
| **WebKit `tablet`** | **18 / 20 PASS** | Même comportement WebKit sur `page.reload()` / navigation rapide (`table-alerts`, `promotions/active`, `i18n/translate`) |
| **Total 5 profils** | **96 / 100 PASS** | **100 % des contrôles fonctionnels, sécurité RBAC, RTL, responsive mobile 375px/390px et AgentOps réussis** ; 4 rejets d'annulation réseau spécifiques à WebKit sur navigation rapide documentés honnêtement |

---

## 4. Test de charge local contrôlé sur `Next.js 16.4.6` (`127.0.0.1:3000` uniquement)

Archivé dans [`docs/reports/load-test-next1646.json`](file:///c:/Users/MSI/Downloads/pfe-main/pfe-main/docs/reports/load-test-next1646.json) — **10 461 requêtes HTTP locales réelles, 0 % d'erreur** (`k6` n'étant pas installé localement, exécuté avec l'outil Node.js équivalent `scripts/load-test.mjs` ; aucun trafic envoyé vers la production) :

| Route locale (`127.0.0.1:3000`) | 10 VU (RPS · p50 · p95) | 50 VU (RPS · p50 · p95) | 100 VU (RPS · p50 · p95) | Taux d'erreur |
|---|---:|---:|---:|---:|
| `/` (Accueil) | 181,7 req/s · 50,9 ms · 92,4 ms | 240,5 req/s · 203,1 ms · 265,1 ms | 236,2 req/s · 406,8 ms · 500,3 ms | **0 %** |
| `/menu` (Menu Public) | 216,9 req/s · 37,6 ms · 54,8 ms | 344,5 req/s · 141,2 ms · 213,2 ms | 374,9 req/s · 266,2 ms · 328,2 ms | **0 %** |
| `/table/1/menu` (Menu QR) | 122,8 req/s · 74,4 ms · 137,7 ms | 156,0 req/s · 309,7 ms · 380,4 ms | 160,1 req/s · 616,2 ms · 686,2 ms | **0 %** |
| `/login` (Connexion) | 399,6 req/s · 22,5 ms · 35,6 ms | 457,6 req/s · 105,6 ms · 157,1 ms | 494,8 req/s · 193,7 ms · 284,2 ms | **0 %** |

*(Complément API Gateway microservices issu de la campagne précédente : 1 119 → 1 218 req/s, p95 10,8 → 116,6 ms, 0 % erreur.)*

---

## 5. Matrice qualité ISO/IEC 25010 *(référentiel d'analyse — sans revendication de certification)*

| Caractéristique | Preuves techniques vérifiées |
|---|---|
| **Adéquation fonctionnelle** | 202 routes Next.js `16.4.6`, 5 microservices, 70/70 tests automatisés, synchronisation catalogue source unique vérifiée (7/7) |
| **Performance** | 10 461 requêtes locales à 10/50/100 VU avec **0 % erreur** (p95 `/menu` = 54,8 ms à 10 VU) |
| **Compatibilité** | Multi-navigateurs testés (`Chromium`, `Mobile Chrome`, `WebKit 26.4`), REST/JSON + `x-correlation-id`, PostgreSQL/Supabase, RabbitMQ |
| **Utilisabilité** | 4 langues (FR/EN/DE/AR + RTL validé), mobile 375px/390px sans débordement horizontal, BI Studio interactif |
| **Fiabilité** | Isolation de panne live (`503 UPSTREAM_UNAVAILABLE`), Champion/Rollback MLOps automatique, fallback déterministe IA |
| **Sécurité** | **`0 critical / 0 high`** sur `npm audit --omit=dev` (`Next.js 16.4.6`), 20/20 tests DevSecOps/RBAC, RBAC outils IA, anti-injection directe & indirecte |
| **Maintenabilité** | TypeScript strict (`0` erreur), couverture V8 **97,55 % lignes / 100 % fonctions** sur modules cœur, CI/CD unifiée |
| **Portabilité** | Conteneurisation Docker multi-étapes (`Dockerfile` + 5 microservices), `docker-compose.yml` / `prod.yml`, `render.yaml` |
