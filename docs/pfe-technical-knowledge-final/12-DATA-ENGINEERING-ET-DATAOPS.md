# 12 — Data Engineering, DataOps, Lignage & Gouvernance des Données

> **Principe de transparence absolue** : Le projet **ne prétend pas** disposer d'un Data Warehouse séparé (Snowflake/BigQuery), d'un Data Lake (S3/Delta) ni d'un Feature Store persistant (Feast). Il implémente une **couche DataOps légère, déterministe et testable en lecture seule** directement au-dessus de PostgreSQL (`lib/dataops/lineage.ts` v2.1 et `lib/ops/devops-dataops-mlops.ts`), adaptée à une PME de restauration.

---

## 1. Sources de Données & Graphe de Lignage (`DATAOPS_LINEAGE_GRAPH` v2.1.0)
Défini dans `lib/dataops/lineage.ts:22-185`, le graphe comprend **14 nœuds** et **13 arcs** répartis en 4 couches (visualisés dans `diagrammes/data-bi/BI-01-dataops-lignage-14-noeuds.mmd`) :

| Couche | Nœuds (ID & Source) | Classification PII | Politique d'accès | SLA Fraîcheur |
|---|---|---|---|---|
| **1. `erp_source` (8)** | `src_orders` (`public.orders`) | `medium` | RLS + RBAC ADMIN/STAFF | Temps réel `< 5 s` |
| | `src_order_items` (`public.order_items`) | `none` | RLS + RBAC ADMIN/STAFF | Temps réel `< 5 s` |
| | `src_payments` (`public.payments`) | `medium` | RLS + RBAC ADMIN/CAISSIER | Temps réel `< 5 s` |
| | `src_products` (`public.products`) | `none` | Public R / ADMIN W | Temps réel (BroadcastChannel) |
| | `src_categories` (`public.categories`) | `none` | Public R / ADMIN W | Temps réel |
| | `src_reservations` (`public.reservations`) | `high` | RLS + RBAC ADMIN/STAFF | `< 30 s` |
| | `src_reviews` (`public.reviews`) | `low` | Public modéré R / AUTH W | `< 5 min` |
| | `src_audit_logs` (`public.audit_logs`) | `medium` | Strictement ADMIN (R) | Temps réel |
| **2. `dataops_transform` (2)** | `tf_quality_reconcile` (`lineage.ts` + `devops-dataops-mlops.ts`) | `low` | RBAC ADMIN/STAFF (R) | À la demande / CI-CD |
| | `tf_rag_embeddings` (`scripts/ingest-embeddings.mjs` → `client_memory_embeddings`) | `medium` | `service_role` uniquement | Quotidien `03:00 UTC` / manuel |
| **3. `bi_feature_store` (2)** | `store_bi_studio` (`bi-engine.ts` → `/api/admin/bi`) | `none` | RBAC ADMIN/STAFF | Temps réel à la requête |
| | `store_feature_store` (`devops-dataops-mlops.ts` → `/api/admin/ops-hub`) | `none` | RBAC ADMIN/STAFF | Temps réel à la requête |
| **4. `ml_agent_consumer` (2)** | `cons_ml_forecast` (`sales-forecast-model.ts` → `/api/ai/forecast`) | `none` | RBAC ADMIN/STAFF | Ré-entraînement à la requête |
| | `cons_multi_agent` (`/api/ai/coordinator` + `/api/chatbot`) | `low` | RBAC Outils + AgentOps | Temps réel + `agent_executions` |

---

## 2. Transformations DataOps (`lib/dataops/lineage.ts`)
1. **Déduplication idempotente (`deduplicateById`)** : élimine les doublons sur `id` via `Set<string>`, renvoie `{ uniqueRows, inputCount, duplicateCount }`.
2. **Nettoyage & validation de schéma (`cleanAndValidateOrders`)** : rejette toute commande sans `id`, à `total < 0` ou `NaN`, ou à `created_at` invalide ; normalise `total` à 2 décimales et `status` en minuscules.
3. **Intégrité référentielle (`checkReferentialIntegrity`)** : détecte `orphanOrderItemsCount`, `missingProductRefsCount` et `orphanPaymentsCount`. Statut : `CRITICAL` si `orphanPaymentsCount > 0` ou `orphanOrderItemsCount > 2` ; `WARNING` si autre violation ; `OK` sinon.
4. **Réconciliation commandes vs paiements (`reconcileOrdersVsPayments`)** : tolérance unitaire `±0,02 €` + alerte anti-masquage si dérive cumulée $|\sum \Delta_i| > \max(0{,}50\;\text{€},\; 0{,}005 \times N)$.
5. **Exécution & archivage reproductible** : `scripts/run-dataops-pipeline.mjs` (et `infrastructure/dataops/pipeline.config.json`) produit l'artefact `docs/reports/dataops-execution-report.json`.

---

## 3. Contrôle Qualité 4D (`computeDataQualityReport` — `lib/ops/devops-dataops-mlops.ts:181-287`)

| Dimension | Formule exacte implémentée | Poids |
|---|---|---:|
| **Complétude** | $\operatorname{round}(\operatorname{clamp}((1 - \frac{0{,}4\,N_{\text{noImg}} + 0{,}35\,N_{\text{noAr}} + 0{,}25\,N_{\text{noDesc}}}{\max(1, N_{\text{prod}})}) \times 100,\; 35,\; 100))$ | **28 %** |
| **Fraîcheur** | Âge de la dernière commande : $\le 6\text{ h} \to 99$, $\le 24\text{ h} \to 92$, $\le 72\text{ h} \to 80$, $> 72\text{ h} \to 62$ (absent : `78` ou `65`) | **24 %** |
| **Cohérence** | $\operatorname{round}(\operatorname{clamp}(100 - \frac{N_{\text{zeroStockAvail}}}{\max(1,N_{\text{prod}})}\times 55 - \mathbb{1}_{N_{\text{ord}}>0 \land N_{\text{items}}=0}\times 25,\; 40,\; 100))$ | **28 %** |
| **Validité** | $\operatorname{round}(\operatorname{clamp}(100 - \frac{N_{\text{cancelled}}}{N_{\text{ord}}}\times 120,\; 50,\; 100))$ | **20 %** |
| **Score Global** | $S = \operatorname{round}(0{,}28\,C + 0{,}24\,F + 0{,}28\,Co + 0{,}20\,V)$ → Grades : `A` ($\ge 90$), `B` ($\ge 78$), `C` ($\ge 65$), `D` ($< 65$) | **100 %** |

Chaque anomalie génère un objet `DataQualityIssue` avec impact IA explicite et lien direct de remédiation (`/admin/menu/products`, `/admin/inventory`).

---

## 4. Feature Store : Réalité Exacte de l'Implémentation
- **Implémenté (`buildAiFeatureStore` dans `lib/ops/devops-dataops-mlops.ts:290+`)** : calcul à la volée (**en mémoire**, sans table dédiée de persistance historique des features) de variables normalisées (`avgBasket`, `demandGrowthPct`, `qrAdoptionPct`, `stockRiskIndex`, charge stations, ratio dépenses/CA) comparées à des baselines avec statut `healthy | watch | drift`, exposées à l'Ops Hub et aux agents IA.
- **Ce qui n'est PAS implémenté** : un Feature Store distribué offline/online (type Feast ou Tecton) avec *point-in-time joins* historisés. Cette distinction garantit une rigueur académique irréprochable.

---

## 5. Preuves de Tests
- `npm run test:dataops` : **7/7 PASS** ; couverture V8 `lib/dataops/lineage.ts` : **96,60 % lignes / 100 % fonctions**.
- `npm run test:ops` : **4/4 PASS** (validation qualité 4D, Feature Store, MLOps Hub).
