# Implémentation DataOps, Lignage & Gouvernance des Données — Jannat Bloudan

## 1. Enjeu Business Intelligence

Dans un système d'information de restauration combinant ERP transactionnel, caisse, commandes QR et pilotage IA, la fiabilité des indicateurs BI et des modèles prédictifs dépend directement de la qualité, de la traçabilité et de la cohérence financière des données en amont. La couche **DataOps** industrialise le flux **ERP → Nettoyage/Réconciliation → Feature Store → BI / ML / Agents IA**.

---

## 2. Architecture DataOps implémentée

### 2.1 Catalogue de métadonnées v2.0.0
Le fichier [`infrastructure/dataops/pipeline.config.json`](file:///c:/Users/MSI/Downloads/pfe-main/pfe-main/infrastructure/dataops/pipeline.config.json) recense en version `2.0.0` (sans aucun secret) :
- **9 sources ERP/RAG** (`orders`, `order_items`, `payments`, `products`, `categories`, `reservations`, `reviews`, `audit_logs`, `client_memory`) avec classification PII (`none`, `low`, `medium`, `high`) et SLA de fraîcheur.
- Le pipeline vectoriel RAG (`scripts/ingest-embeddings.mjs`, modèle `text-embedding-3-small`, 1536 dimensions, table `client_memory_embeddings`, RPC `match_client_memory`).
- Les 5 composants modèles/IA enregistrés (`sales-forecast-seasonal-ols`, `anomaly-zscore-detector`, `embeddings-openai`, `ocr-supplier`, `chatbot-llm`).

### 2.2 Graphe de lignage et gouvernance (`lib/dataops/lineage.ts`)
Le module [`lib/dataops/lineage.ts`](file:///c:/Users/MSI/Downloads/pfe-main/pfe-main/lib/dataops/lineage.ts) formalise un graphe orienté de **14 nœuds** et **13 arcs** répartis en 4 couches :
1. **`erp_source` (8 tables)** : `orders`, `order_items`, `payments`, `products`, `categories`, `reservations`, `reviews`, `audit_logs`.
2. **`dataops_transform` (2 pipelines)** : nettoyage/déduplication/réconciliation financière + ingestion vectorielle `pgvector`.
3. **`bi_feature_store` (2 entrepôts logiques)** : moteur BI Studio (`lib/bi/bi-engine.ts`) et Feature Store 4D (`lib/ops/devops-dataops-mlops.ts`).
4. **`ml_agent_consumer` (2 consommateurs)** : modèle de prévision des ventes (`lib/ml/sales-forecast-model.ts`) et coordinateur multi-agents/copilote.

Chaque nœud documente : son niveau de sensibilité PII, sa politique d'accès RBAC/RLS, son SLA de fraîcheur et son propriétaire fonctionnel.

### 2.3 Transformations déterministes & réconciliation financière
Le pipeline `runDataOpsLineagePipeline()` exécute 4 contrôles automatisés :
- **`deduplicateById()`** : déduplication idempotente sur l'identifiant métier avec comptage exact des doublons éliminés.
- **`cleanAndValidateOrders()`** : rejet des commandes sans identifiant, à montant négatif/non fini ou horodatage invalide, et normalisation des statuts.
- **`reconcileOrdersVsPayments()`** : rapprochement financier entre commandes actives (hors `cancelled`/`void`/`refunded`) et encaissements effectifs (paiements fractionnés agrégés par `order_id`, tolérance d'arrondi `±0,02 €`), détection des paiements orphelins et calcul du taux de rapprochement (`matchRatePct`) et statut (`OK`, `WARNING`, `CRITICAL`).
- **Empreinte cryptographique (`datasetFingerprint`)** : empreinte SHA-256 tronquée à 16 caractères garantissant la reproductibilité exacte d'un jeu de données entre deux exécutions.

### 2.4 Qualité 4D & Feature Store temps réel
En complément, [`lib/ops/devops-dataops-mlops.ts`](file:///c:/Users/MSI/Downloads/pfe-main/pfe-main/lib/ops/devops-dataops-mlops.ts) calcule via `/api/admin/ops-hub` :
- Les 4 dimensions de qualité : **Complétude**, **Unicité**, **Validité** et **Fraîcheur** (score global /100, note A–F et liste d'actions correctives).
- Les features normalisées consommées par les agents IA (vélocité horaire, panier moyen, indice de risque de rupture stock, score d'anomalie Z-score).

---

## 3. Validation automatisée (`npm run test:dataops`)

La suite [`scripts/test-dataops-pipeline.mjs`](file:///c:/Users/MSI/Downloads/pfe-main/pfe-main/scripts/test-dataops-pipeline.mjs) valide **6 scénarios en 164 ms (6/6 PASS)** :
1. Intégrité référentielle complète du graphe de lignage (tous les arcs pointent vers des nœuds existants).
2. Conformité du catalogue `infrastructure/dataops/pipeline.config.json` v2.0.0.
3. Déduplication idempotente par identifiant.
4. Rejet des montants négatifs et horodatages malformés.
5. Réconciliation financière commandes/paiements (cas sain 100 % et détection critique d'écart + paiement orphelin).
6. Déterminisme de l'empreinte SHA-256 de bout en bout.
