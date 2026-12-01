# BI, DataOps, MLOps, AgentOps — analyse approfondie

## 1. Moteur BI (`lib/bi/bi-engine.ts`)

### 1.1 Rôle scientifique

Transformer les faits ERP (commandes, lignes, paiements, stocks, dépenses, réservations) en :

- KPIs exécutifs avec comparaison inter-périodes (`BiPeriod`)
- Agrégations multi-dimensions (temps, catalogue, opérations, finance)
- Recommandations de visualisation (métrique × dimension → type de graphique)
- Décisions opérationnelles actionnables

### 1.2 Dimensions et métriques (extrait types exportés)

- **Métriques** : `revenue`, `orders`, `avgBasket`, `quantity`, `estimatedMargin`
- **Dimensions** : `day`, `hour`, `weekday`, `category`, `product`, `channel`, `station`, `paymentMethod`
- **Graphiques** : area, line, bar, heatmap, scatter, radar, table, etc.

### 1.3 Interface

- Composant : `components/admin/bi/BiStudioDashboard.tsx` (~1200 lignes UI)
- API : `GET /api/admin/bi` (RBAC admin)
- Mode démo : bascule si Supabase indisponible (badge dans UI)

---

## 2. DataOps (`lib/dataops/lineage.ts` + Ops Hub)

### 2.1 Pipeline

1. Collecte sources ERP listées dans `ARCHITECTURE-FINAL.md`
2. Déduplication idempotente
3. Validation schémas / montants
4. Réconciliation orders ↔ payments (seuils documentés dans tests)
5. Score qualité **4 dimensions** : complétude, unicité, validité, fraîcheur
6. Issues de remédiation typées pour Ops Hub

### 2.2 Feature Store

Extraction de features normalisées consommées par :

- Agents (`AGENT_TOOL_REGISTRY` read_only sur données)
- MLOps (séries journalières)
- Indicateurs Ops

### 2.3 RAG / embeddings

- Scripts `dataops:ingest`, validation env `dataops:validate`
- Vecteurs 1536 dimensions — alignement OpenAI embeddings

### 2.4 Preuves

- Tests : `scripts/test-dataops-pipeline.mjs` (7 tests)
- Rapport JSON : `docs/reports/dataops-execution-report.json`

---

## 3. MLOps (`lib/ml/sales-forecast-model.ts`)

### 3.1 Modèle

- **Champion** : Seasonal OLS Ridge avec facteurs jour de semaine
- **Baseline** : seasonal naive J-7
- **Promotion** : si MAE OLS ≤ MAE naive (registry)

### 3.2 Méthodologie (scientifique)

- Agrégation journalière CA (exclusion annulées)
- Split chronologique **3-way** (train / validation sélection / test isolé)
- **Rolling-origin CV** (configurable folds × horizon)
- Typage explicite origine données : `live_supabase_orders` | `synthetic_benchmark_90d` | `isolated_test_fixture`

### 3.3 Artefacts & traçabilité

- Persistance : `data/ml-artifacts/sales-forecast-latest.json`
- Registry : `lib/mlops/registry.ts` (drift, confiance, consensus)
- Export MLflow-compatible : `lib/mlops/mlflow-compatible.ts`, format `mlflow-run-export-v1`
- API download : `/api/admin/mlops-experiment`
- Test : `npm run test:mlops:mlflow`

### 3.4 Limite actuelle

Entraînement sur **données live** : script `mlops:report:real` **BLOCKED** sans Supabase valide.

---

## 4. AgentOps (`lib/ai/agentops.ts`)

### 4.1 Mécanismes

| Mécanisme | Fonction |
|-----------|----------|
| `AGENT_TOOL_REGISTRY` | Outillage par agent, mode `read_only` |
| `authorizeAgentTool` | RBAC outil |
| `guardAgentInput` | Filtre injection SQL/commandes/escalade |
| `sanitizeUntrustedContextData` | Neutralisation contexte tiers |
| `validateAgentOutput` | Masquage secrets, limite taille |

### 4.2 Observabilité (`lib/ai/observability.ts`)

- `withAgentTracking`, `logAgentExecution`, estimation coût OpenAI
- Persistance Supabase `agent_executions`

### 4.3 Chaîne E2E testée

DataOps → BI → MLOps → orchestration agents (`test:agentops` 6 tests)

---

## 5. Ops Hub (`/admin/ops-hub`)

Charge utile agrégée : `app/api/admin/ops-hub/route.ts` via `buildPayload()` dans `lib/ops/devops-dataops-mlops.ts`

Onglets documentés :

- DevOps (CI/CD statut synthétique)
- DataOps (qualité, lineage, feature store)
- MLOps (registry, export MLflow si artefact présent)
- Conformité DE (`fiscalDe` depuis `buildDeFiscalReadinessReport()`)

---

## 6. Positionnement académique BI

Le projet dépasse un « dashboard » : il implémente une **chaîne de valeur données** complète (gouvernance → modèle → décision → agents supervisés), argument central pour la spécialité BI.