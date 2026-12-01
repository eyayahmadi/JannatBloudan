# Implémentation DataOps, Lignage & Diagnostic Supabase — Jannat Bloudan

## 1. Architecture DataOps & Lignage (`v2.1.0`)

La couche DataOps structure le flux complet **ERP PostgreSQL → Validation/Réconciliation (lecture seule) → Feature Store / BI Studio → Modèles ML & Agents IA** sans jamais modifier automatiquement les données comptables de production :

- **Catalogue de métadonnées** : [`infrastructure/dataops/pipeline.config.json`](file:///c:/Users/MSI/Downloads/pfe-main/pfe-main/infrastructure/dataops/pipeline.config.json) (9 sources ERP/RAG, PII, SLA fraîcheur, modèles ML et observabilité).
- **Graphe de lignage formel** : [`lib/dataops/lineage.ts`](file:///c:/Users/MSI/Downloads/pfe-main/pfe-main/lib/dataops/lineage.ts) — **14 nœuds** et **13 arcs** couvrant `orders`, `order_items`, `payments`, `products`, `categories`, `reservations`, `reviews`, `audit_logs`, transformations, BI Studio, Feature Store, MLOps Forecast et Multi-Agents.
- **Exécuteur auditable en lecture seule** : [`scripts/run-dataops-audit.mjs`](file:///c:/Users/MSI/Downloads/pfe-main/pfe-main/scripts/run-dataops-audit.mjs) (`npm run dataops:audit`), produisant l'artefact réel [`docs/reports/dataops-execution-report.json`](file:///c:/Users/MSI/Downloads/pfe-main/pfe-main/docs/reports/dataops-execution-report.json).

---

## 2. Diagnostic précis de la connectivité Supabase (`ENOTFOUND`)

Exécuté en lecture seule via [`scripts/diagnose-supabase.mjs`](file:///c:/Users/MSI/Downloads/pfe-main/pfe-main/scripts/diagnose-supabase.mjs), `Resolve-DnsName` (Windows) et `npm.cmd run db:test-connection` (aucun secret affiché) :

| Élément diagnostiqué | Observation exacte | Interprétation technique |
|---|---|---|
| Variables `.env.local` | `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, `SUPABASE_DB_PASSWORD`, `DATABASE_URL` toutes **présentes** | Configuration locale complète côté structure |
| Type de connexion PostgreSQL | `DATABASE_URL` utilise **déjà** le **Session Pooler IPv4** (`aws-1-eu-west-1.pooler.supabase.com:5432`) | Pas de problème IPv4-only sur le pooler |
| Résolution DNS du Pooler | `aws-1-eu-west-1.pooler.supabase.com` résout vers **3 IP IPv4 AWS ELB** (`18.202.64.2`, `54.247.26.119`, `54.229.189.117`) | Le poste dispose bien d'un accès réseau et DNS fonctionnel |
| Réponse du serveur Supavisor (`:5432` & `:6543`) | **`tenant/user postgres.cddqfgiffgaztgkrcyep not found`** | Le serveur Supabase est joignable mais ne reconnaît plus ce tenant sur `aws-1-eu-west-1` |
| Résolution DNS REST & Direct DB | `cddqfgiffgaztgkrcyep.supabase.co` (A) et `db.cddqfgiffgaztgkrcyep.supabase.co` (AAAA) → **`NXDOMAIN` (« Le nom DNS n'existe pas »)** | **Cause racine prouvée** : la référence projet `cddqfgiffgaztgkrcyep` configurée dans `.env.local` est **supprimée, archivée ou remplacée** sur Supabase Cloud (contrairement à `jannat-bloudan.vercel.app` et `api-free.deepl.com` qui répondent bien en HTTPS) |

> [!IMPORTANT]
> **Action requise côté étudiant** (cf. [`MANUAL-ACTIONS.md`](file:///c:/Users/MSI/Downloads/pfe-main/pfe-main/docs/final-validation/MANUAL-ACTIONS.md)) : ouvrir le Dashboard Supabase, relever la référence active du projet et mettre à jour `.env.local` (URL REST, clés anon/service_role et URI Session Pooler `:5432`), puis relancer `npm.cmd run db:test-connection` et `npm.cmd run dataops:audit`.

---

## 3. Justification et garde-fou de la tolérance financière (`±0,02 €`)

Dans [`reconcileOrdersVsPayments()`](file:///c:/Users/MSI/Downloads/pfe-main/pfe-main/lib/dataops/lineage.ts), la tolérance unitaire de **`±0,02 €`** répond à une règle métier précise de la restauration en Allemagne :
- Lors des paiements fractionnés (ex. espèces + carte) et de la ventilation TVA multi-taux (19 % sur place / 7 % à emporter), l'arrondi au centime ligne par ligne peut produire un écart légitime de `0,01 €` à `0,02 €` par facture.
- **Protection anti-masquage implémentée** : afin qu'un biais systématique de `0,02 €` sur $N$ commandes ne puisse jamais passer inaperçu, le pipeline agrège désormais la **dérive cumulée** (`cumulativeRoundingDriftEur`) et déclenche automatiquement une alerte (`cumulativeDriftAlert: true` → statut `WARNING` ou `CRITICAL`) dès que :
  $$|\text{dérive cumulée}| > \max(0{,}50\;\text{€},\; 0{,}005\;\text{€} \times N_{\text{commandes}})$$
- Testé explicitement dans `DataOps 6` : 40 commandes sous-payées de `0,02 €` chacune (`0,80 €` cumulé > seuil `0,50 €`) déclenchent immédiatement `cumulativeDriftAlert = true` et font basculer le statut hors `OK`.
- **Principe immuable** : le pipeline DataOps ne corrige jamais automatiquement les écritures comptables ERP ; il détecte, mesure et remonte les anomalies à l'administrateur.

---

## 4. Résultats de la suite DataOps (`npm run test:dataops`)

**7 / 7 PASS** (couverture V8 mesurée sur `lib/dataops/lineage.ts` : **96,60 % lignes**, **70,59 % branches**, **100 % fonctions**) :
1. Cohérence du graphe de lignage (14 nœuds, 13 arcs).
2. Conformité `pipeline.config.json` v2.0.0.
3. Déduplication idempotente (double passage vérifié).
4. Rejet des montants négatifs et dates invalides.
5. Intégrité référentielle (`order_items → orders`, `order_items → products`, `payments → orders`).
6. Réconciliation financière + détection des paiements orphelins + alerte dérive cumulée.
7. Déterminisme de l'empreinte SHA-256 (`datasetFingerprint`).
