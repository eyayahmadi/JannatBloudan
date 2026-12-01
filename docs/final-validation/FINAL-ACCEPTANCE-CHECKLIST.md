# Checklist d'Acceptation & Matrice de Maturité Finale — Jannat Bloudan

Cette matrice distingue explicitement ce qui est **Implémenté**, **Exécuté localement**, **Validé** et **Déployé en production**.

| Domaine / Composant | Implémenté | Exécuté localement | Validé | Déployé prod *(hors périmètre local)* | Preuve concrète |
|---|---|---|---|---|---|
| **Sécurité framework & dépendances (`Next.js 16.4.6`, `axios 1.21.1`, `zod 4.6.7`)** | **Oui** | **Oui** | **Oui** | Non *(à pusher/déployer)* | `npm audit --omit=dev` : **20 → 4** (**0 critical, 0 high**), `next build` 202/202 PASS |
| **Sécurité RBAC, DevSecOps & Microservices** | **Oui** | **Oui** | **Oui** | Non *(local)* | `test:devsecops` (5/5), `test:security` (15/15), allowlist SQL, anti-IDOR, E2E HTTP 401 |
| **ERP / Menu Source Unique & i18n 4 langues (RTL)** | **Oui** | **Oui** | **Oui** | Existant Vercel *(non redéployé)* | `test:menu-i18n` (7/7), Playwright Chromium/Mobile Chrome 100 % |
| **DataOps (Lignage v2.1, Intégrité, Réconciliation cumulée)** | **Oui** | **Oui** *(fixture isolée)* | **Oui** *(logique)* / **En attente** *(DB live)* | Non | `test:dataops` (7/7), `dataops-execution-report.json`, couverture V8 96,60 % |
| **Connectivité Supabase locale** | **Oui** | **Oui** *(diagnostic)* | **Bloqué externe (`NXDOMAIN`)** | N/A | Preuve DNS Windows + Supavisor `tenant not found` sur `cddqfgiffgaztgkrcyep` |
| **MLOps (Split 3-way, Rolling CV 4 plis, Persistance JSON, Drift)** | **Oui** | **Oui** *(benchmark 90 j)* | **Oui** *(méthodologie)* / **En attente** *(DB live)* | Non | `test:mlops` (5/5), Test MAE -49,17 %, Rolling CV -22,65 %, V8 99,49 %, `data/ml-artifacts/` |
| **AgentOps / LLMOps (Outils RBAC `read_only`, Anti-injection directe & indirecte, Orchestration)** | **Oui** | **Oui** | **Oui** | Non | `test:agentops` (6/6), 12/12 directs, indirect neutralisé, probe HTTP live `guardrail_blocked`, V8 97,67 % |
| **Microservices (5 services Fastify + Fault Isolation)** | **Oui** | **Oui** | **Oui** | Non *(local)* | 5/5 `tsc` PASS + `test:microservices:fault` live PASS (1,60 s) |
| **DevOps (`Jenkinsfile`, GitHub Actions, Docker Compose)** | **Oui** | **Partiel** *(stages 1–7 exécutés ; Jenkins/Docker absents localement)* | **Oui** *(stages applicatifs)* / **En attente** *(host Docker/Jenkins)* | Non | `Jenkinsfile` aligné sur `ci-cd.yml` ; non présenté comme exécuté sur serveur Jenkins |
| **Tests E2E multi-navigateurs (Chromium + Mobile Chrome + WebKit)** | **Oui** | **Oui** | **Oui** *(80/80 sur `next dev`)* | N/A | `PLAYWRIGHT-E2E-LATEST.md` — WebKit 26.4 installé, projet `webkit` ajouté |
| **Tests de charge locaux contrôlés (`Next.js 16.4.6`)** | **Oui** | **Oui** *(127.0.0.1:3099 uniquement)* | **Oui** | Jamais contre prod | `LOAD-TEST-LATEST.md` — **12 stages · 0 % erreur** |
| **Documentation académique (`docs/final-validation/`)** | **Oui** | **Oui** | **Oui** | Local | `CLOSURE-CAMPAIGN-LATEST.md` + rapports `*-LATEST.md` du 29/11/2026 |
