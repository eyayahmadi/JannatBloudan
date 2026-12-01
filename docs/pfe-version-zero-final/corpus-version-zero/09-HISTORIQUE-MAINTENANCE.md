# 09 — Historique d'Évolution, Incidents et Maintenance (Analyse Git Réelle)

Cette analyse repose **exclusivement sur les 95 commits vérifiables de la branche `main`** (`git log`) et sur les modifications locales de la phase de clôture. *Aucune date, aucun sprint fictif ni aucun événement non tracé n'est reconstitué artificiellement.*

---

## 1. Chronologie vérifiable des grandes étapes techniques

| Période / Commits vérifiés | Étape d'évolution | Type de maintenance |
|---|---|---|
| **Juillet 2026 (`3de56c4` → `01f8311`)** | Itérations rapides sur le socle applicatif, les interfaces et l'intégration base de données | Évolutive & Corrective |
| **17/07/2026 (`9677895` → `617516f`, `be15833`, `d2f1d2c`)** | **Séparation dédiée du Menu QR Table et du Menu Public**, correctifs de scrolling et ajout des catégories/plats *Tajine* et *Hauptgerichte* (`20260717122933_tajine_hauptgerichte_categories.sql`) | **Évolutive & Adaptative** |
| **20/07/2026 (`df021ef` → `125a399`)** | **Refonte et correction du tunnel de commande QR Checkout** + migration SQL dédiée | **Corrective** |
| **08/08/2026 (`bd4aae9`, `dd66592` → `6e4bce6`, `c356ace`, `980d759`)** | Correction responsive mobile (scrolling & interactions tactiles), stabilisation des migrations/connexion DB, **correction synchronisation live Menu QR & icône Shisha**, filtrage des catégories sur les produits réellement listés + marqueurs de déploiement prod | **Corrective & Adaptative** |
| **09/08/2026 (`3f9f143`)** | **Correction d'incident critique de déploiement Vercel** (`ENOENT` sur `next-server.js.nft.json` causé par `output: "standalone"` sous Turbopack → conditionné à `DOCKER_BUILD=1` dans `next.config.mjs`) | **Corrective (Production)** |
| **29/11/2026 (`85398e9`)** | **Évolution architecturale majeure** : 5 microservices Fastify + RabbitMQ + API Gateway, BI Studio, DataOps/MLOps Ops Hub, CI/CD GitHub Actions, suite de validation PFE | **Évolutive & Préventive** |
| **29/11/2026 (arbre de travail local finalisé)** | **Clôture sécurité & excellence** : `Next.js 16.4.6` (`0 Critical/High`), OWASP (CSP, HSTS, Stripe rate-limit/idempotence, magic bytes uploads, Audit SHA-256), SBOM CycloneDX 1.5, DataOps v2.1 (dérive cumulée), MLOps v2.1 (split 3-way + Rolling CV 4 plis + réalignement UI `/admin/ai/forecast`), AgentOps v2.2 (outils `read_only`, anti-injection indirecte), WebKit 26.4 + `AbortController`, 76/76 tests + V8 97,56 % | **Préventive, Corrective & Évolutive** |

---

## 2. Étude détaillée d'incidents documentés (Cause → Impact → Correction → Preuve)

### Incident 1 — Échec de build production Vercel (`next-server.js.nft.json ENOENT`) — Commit `3f9f143`
- **Cause** : `output: "standalone"` activé globalement dans `next.config.mjs` entrait en conflit avec Turbopack lors de `onBuildComplete` sur Vercel.
- **Conséquence** : blocage du déploiement continu en production.
- **Correction** : activation conditionnelle `...(process.env.DOCKER_BUILD === "1" ? { output: "standalone" } : {})` dans `next.config.mjs`.
- **Preuve** : `npm.cmd run build` passe à 202/202 routes en 11,2 s tout en préservant le build Docker standalone.

### Incident 2 — Désynchronisation du menu entre Admin, Public, QR, Serveur et Caisse — Commits `c356ace`, `980d759`, `85398e9`
- **Cause** : cache HTTP/CDN actif sur `/api/menu`, produits créés avec `stock_quantity = 0`, pas de propagation inter-onglets, traductions dynamiques écrasant les packs statiques.
- **Conséquence** : un plat modifié ou ajouté par l'administrateur n'apparaissait pas immédiatement sur le QR client ni en caisse.
- **Correction** : en-têtes `no-store` sur `/api/menu`, `invalidateMenuCache()` sur toutes les mutations, `BroadcastChannel` (`lib/realtime/bus.ts`), stock par défaut `100`, priorité aux packs statiques i18n (`I18N_SOURCE_VERSION = "5-sync"`).
- **Preuve** : `npm.cmd run test:menu-i18n` (**7/7 PASS**).

### Incident 3 — Désalignement UI/API sur `/admin/ai/forecast` après refonte MLOps v2.1 — Clôture 29/11/2026
- **Cause** : `app/admin/ai/forecast/page.tsx` consommait encore l'ancien schéma JSON synthétique (`peakHours`, `historicalSummary`) alors que `/api/ai/forecast` retournait le nouveau contrat MLOps v2.1 (`mlops`, `summary`).
- **Conséquence** : crash `TypeError` garanti à l'ouverture de la page en soutenance.
- **Correction** : refonte ciblée de `app/admin/ai/forecast/page.tsx` sur `SalesForecastArtifact` avec bandeau `dataOrigin`, Champion/Rollback, Rolling-Origin CV 4 plis et Drift Monitor.
- **Preuve** : `tsc --noEmit` (`0` erreur) + `next build` (`202/202` routes PASS).

### Incident 4 — Vulnérabilité critique `Next.js 16.2.6` (`GHSA-6gpp-xcg3-4w24`) & 14 avis `High` — Clôture 29/11/2026
- **Correction** : mise à niveau contrôlée vers `Next.js 16.4.6`, `axios 1.21.1`, `zod 4.6.7` sans `--force`.
- **Preuve** : `npm audit --omit=dev` passé de **20 → 4** (**`0 Critical / 0 High`**) + `76/76` tests PASS + charge `10 461` req (`0 %` erreur).

---

## 3. Qualification honnête de la méthodologie de gestion de projet
Les traces Git montrent une démarche **itérative, incrémentale et pilotée par les retours d'exploitation réels** (proche d'un **Kanban / Agile léger** complété par un cycle **CRISP-DM** pour la partie BI/MLOps), menée par une développeuse polyvalente immergée dans le restaurant. Les messages de commits intermédiaires de juillet (`update ggmm...`) reflètent une phase d'expérimentation terrain rapide suivie d'une professionnalisation progressive des commits et de l'outillage CI/CD à partir d'août–novembre 2026.
