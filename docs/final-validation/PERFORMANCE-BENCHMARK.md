# Benchmark de Performance & Optimisations — Jannat Bloudan

## 1. Protocole de test de charge local contrôlé

- **Environnement testé** : Serveur de production local **`Next.js 16.4.6`** (`next start -p 3000` sur `127.0.0.1:3000`) — **aucun trafic de charge envoyé contre la production**.
- **Outil exécuté** : [`scripts/load-test.mjs`](file:///c:/Users/MSI/Downloads/pfe-main/pfe-main/scripts/load-test.mjs) (outil concurrent Node.js équivalent à k6, `k6` étant absent du poste Windows ; les scripts `k6` [`tests/load/k6-menu-smoke.js`](file:///c:/Users/MSI/Downloads/pfe-main/pfe-main/tests/load/k6-menu-smoke.js) et [`scripts/load-test-k6.js`](file:///c:/Users/MSI/Downloads/pfe-main/pfe-main/scripts/load-test-k6.js) restent prêts pour un hôte k6).
- **Artefact brut archivé** : [`docs/reports/load-test-next1646.json`](file:///c:/Users/MSI/Downloads/pfe-main/pfe-main/docs/reports/load-test-next1646.json).

---

## 2. Résultats mesurés sur `Next.js 16.4.6` (10 461 requêtes · 0 % erreur)

| Endpoint (`127.0.0.1:3000`) | Paliers VU | Requêtes | Débit (req/s) | Latence moyenne | p50 | p95 | p99 | Erreurs |
|---|---|---:|---:|---:|---:|---:|---:|---:|
| `/` (Accueil) | 10 VU | 550 | 181,7 | 54,4 ms | 50,9 ms | **92,4 ms** | 133,6 ms | **0 %** |
| `/` (Accueil) | 50 VU | 755 | 240,5 | 205,5 ms | 203,1 ms | **265,1 ms** | 298,1 ms | **0 %** |
| `/` (Accueil) | 100 VU | 767 | 236,2 | 404,9 ms | 406,8 ms | **500,3 ms** | 530,9 ms | **0 %** |
| `/menu` (Menu Public) | 10 VU | 653 | 216,9 | 46,0 ms | 37,6 ms | **54,8 ms** | 437,3 ms | **0 %** |
| `/menu` (Menu Public) | 50 VU | 1 060 | 344,5 | 143,2 ms | 141,2 ms | **213,2 ms** | 238,1 ms | **0 %** |
| `/menu` (Menu Public) | 100 VU | 1 176 | 374,9 | 260,6 ms | 266,2 ms | **328,2 ms** | 377,5 ms | **0 %** |
| `/table/1/menu` (Menu QR) | 10 VU | 370 | 122,8 | 81,4 ms | 74,4 ms | **137,7 ms** | 267,6 ms | **0 %** |
| `/table/1/menu` (Menu QR) | 50 VU | 500 | 156,0 | 318,5 ms | 309,7 ms | **380,4 ms** | 388,9 ms | **0 %** |
| `/table/1/menu` (Menu QR) | 100 VU | 500 | 160,1 | 617,6 ms | 616,2 ms | **686,2 ms** | 705,5 ms | **0 %** |
| `/login` (Connexion) | 10 VU | 1 206 | 399,6 | 25,0 ms | 22,5 ms | **35,6 ms** | 103,0 ms | **0 %** |
| `/login` (Connexion) | 50 VU | 1 391 | 457,6 | 108,6 ms | 105,6 ms | **157,1 ms** | 183,4 ms | **0 %** |
| `/login` (Connexion) | 100 VU | 1 533 | 494,8 | 199,0 ms | 193,7 ms | **284,2 ms** | 310,9 ms | **0 %** |

*Rappel campagne API Gateway Fastify (`:4000`, campagne précédente)* : `1 119 req/s` (10 VU, p95 `10,8 ms`) → `1 218 req/s` (100 VU, p95 `116,6 ms`), **0 % erreur**.

---

## 3. Temps d'exécution des moteurs analytiques & optimisations vérifiées
- **Compilation production Next.js 16.4.6 (Turbopack)** : `21,0 s` (202 routes générées en `2,7 s`).
- **Pipeline DataOps** (`runDataOpsLineagePipeline`) : **`5 ms`** d'exécution pure.
- **Orchestration DataOps → Feature Store → MLOps → Multi-Agents** : **`50–105 ms`** end-to-end.
- **Synchronisation catalogue temps réel** : invalidation ciblée `invalidateMenuCache()` + `Cache-Control: no-store` sur `/api/menu` + propagation inter-onglets `BroadcastChannel` sans polling agressif ; nettoyage `AbortController` ajouté sur `PromoBanner.tsx` pour éviter les fuites réseau en navigation rapide.
- **Expérience mobile** : `0 px` de débordement horizontal vérifié sur `375 px` et `390 px` (Chromium, Mobile Chrome, WebKit).
