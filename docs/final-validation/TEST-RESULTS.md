# Résultats Complets des Tests & Qualité Logicielle (ISO/IEC 25010) — Jannat Bloudan

**Date d'exécution** : 29 novembre 2026 — Environnement local Windows (Node.js 22, Next.js 16.2.6, Playwright Chromium).  
Tous les chiffres ci-dessous proviennent **exclusivement de commandes réellement exécutées et observées**.

---

## 1. Synthèse de la campagne de tests automatisés

| Catégorie | Commande exécutée | Résultat | Durée observée |
|---|---|---:|---:|
| **Analyse statique TypeScript** | `npm.cmd run typecheck` (`tsc --noEmit`) | **0 erreur (PASS)** | ~17 s |
| **DevSecOps (secrets, headers, RBAC, TLS)** | `npm.cmd run test:devsecops` | **5 / 5 PASS** | 514 ms |
| **Calcul TVA & fiscalité Allemagne** | `npm.cmd run test:tax` | **3 / 3 PASS** | 170 ms |
| **Facturation & reste à payer multi-paiements** | `npm.cmd run test:invoice-remaining` | **5 / 5 PASS** | 218 ms |
| **Tickets KDS / Cuisine bilingues** | `npm.cmd run test:prep-ticket` | **7 / 7 PASS** | 315 ms |
| **Sécurité RBAC & isolation secrets client** | `npm.cmd run test:security` | **15 / 15 PASS** | ~230 ms |
| **Synchronisation Menu & i18n 4 langues** | `npm.cmd run test:menu-i18n` | **7 / 7 PASS** | ~210 ms |
| **Moteur BI Studio (KPI, BCG, NLG)** | `npm.cmd run test:bi` | **5 / 5 PASS** | 199 ms |
| **Ops Hub (Qualité 4D, Feature Store, MLOps)** | `npm.cmd run test:ops` | **4 / 4 PASS** | 205 ms |
| **DataOps (Lignage, Dédup, Réconciliation)** | `npm.cmd run test:dataops` | **6 / 6 PASS** | 164 ms |
| **MLOps (Split 80/20, OLS vs Naive J-7, Drift)** | `npm.cmd run test:mlops` | **5 / 5 PASS** | 199 ms |
| **AgentOps (Prompts, 12 scénarios, Anti-fuite)** | `npm.cmd run test:agentops` | **4 / 4 PASS** | 175 ms |
| **Microservices Live Fault-Isolation** | `npm.cmd run test:microservices:fault` | **1 / 1 PASS** | 1 493 ms |
| **Sous-total Tests Unitaires / Intégration / Sécurité** | `npm.cmd run test:all` | **67 / 67 PASS (100 %)** | **~4,1 s** |
| **Build Production Next.js (Turbopack)** | `npm.cmd run build` | **202 / 202 routes PASS** | 9,4 s compile / 17,2 s TS |
| **Sondes HTTP Live (`next start :3000`)** | `/api/ai/forecast` unauth + `/api/chatbot` injection | **401 + guardrail_blocked PASS** | < 1 s |
| **Playwright E2E (Chromium + Mobile Chrome)** | `e2e/api-security.spec.ts` + `e2e/pfe-critical-workflows.spec.ts` | **83 PASS / 12 échecs WebKit absent*** | 38,1 s |
| **Tests de charge HTTP (campagne précédente)** | `scripts/load-test.mjs` (10 / 50 / 100 VU) | **29 571 req · 0 % erreur** | ~30 s |

> [!NOTE]
> \* **Précision honnête Playwright** : Sur les 95 tests planifiés sur 5 profils navigateurs, **100 % des tests Chromium desktop (19/19), Mobile Chrome (19/19) et API multi-projets (45/45)** soit **83/83 ont réussi**. Les 12 échecs concernent uniquement le lancement du navigateur `webkit` (`mobile-safari`, `mobile-small`, `tablet`) dont le binaire n'est pas installé localement (`Executable doesn't exist at .../webkit-2272/Playwright.exe`). Exécuter `npx.cmd playwright install webkit` résout ce point si les tests Safari sont souhaités.

---

## 2. Rappel des métriques de performance mesurées sous charge (10 / 50 / 100 VU)

Mesurées localement contre `next start` et `api-gateway` (29 571 requêtes HTTP réelles, **0 % d'erreur**) :

| Endpoint | 10 VU (débit / p95) | 50 VU (débit / p95) | 100 VU (débit / p95) | Erreurs |
|---|---:|---:|---:|---:|
| `GET /menu` (Next.js) | 358 req/s · 38 ms | 412 req/s · 142 ms | 422 req/s · 296 ms | 0 % |
| `GET /table/1/menu` (QR Menu) | 154 req/s · 71 ms | 178 req/s · 295 ms | 183,5 req/s · 568 ms | 0 % |
| `GET /health` & `/ready` (API Gateway :4000) | 1 119 req/s · 10,8 ms | 1 195 req/s · 49 ms | 1 218 req/s · 116,6 ms | 0 % |

---

## 3. Matrice d'alignement qualité logicielle — Référentiel ISO/IEC 25010

*(Analyse d'ingénierie en référence au modèle qualité ISO/IEC 25010 — sans revendication de certification officielle.)*

| Caractéristique ISO/IEC 25010 | Preuves techniques vérifiées dans Jannat Bloudan |
|---|---|
| **Adéquation fonctionnelle** | Couverture complète ERP/POS/QR/KDS/Caisse/BI/ML/Agents vérifiée sur 202 routes, 67 tests métier/DataOps/MLOps/AgentOps et 19 scénarios E2E Chromium |
| **Efficacité de performance** | Build Turbopack en 9,4 s, p95 `/menu` à 38 ms (10 VU) et 296 ms (100 VU), API Gateway > 1 200 req/s, 0 % d'erreur sur 29 571 requêtes |
| **Compatibilité** | Interopérabilité Next.js ↔ 5 Microservices Fastify (REST/JSON + `x-correlation-id`), Supabase/PostgreSQL, RabbitMQ, pgvector |
| **Utilisabilité** | Interface 4 langues (FR/EN/DE/AR avec direction RTL vérifiée en E2E), responsive mobile 375 px sans débordement horizontal, BI Studio interactif |
| **Fiabilité** | Isolation de panne microservices prouvée en live (`503 UPSTREAM_UNAVAILABLE`), rollback champion MLOps automatique, fallback déterministe IA |
| **Sécurité** | RBAC 8 rôles vérifié par 15 tests + 12 tests E2E HTTP 401, 5 contrôles DevSecOps, allowlist SQL, anti-IDOR, guardrails AgentOps (12/12), en-têtes HSTS/XFO |
| **Maintenabilité** | TypeScript strict (`0` erreur), architecture modulaire (`lib/bi`, `lib/dataops`, `lib/ml`, `lib/ai`, `lib/ops`), CI/CD unifiée (`Jenkinsfile` + GitHub Actions) |
| **Portabilité** | Conteneurisation Docker multi-étapes (Next.js + 5 microservices), `docker-compose.yml` / `prod.yml`, `render.yaml`, compatibilité Windows/Linux |
