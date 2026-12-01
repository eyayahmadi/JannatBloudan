# Chapitre 5 — Business Intelligence, DataOps, MLOps et Intelligence Artificielle Multi-Agents

Ce chapitre constitue le **cœur scientifique de la spécialité Business Intelligence** du mémoire PFE. Il détaille les algorithmes, formules mathématiques, pipelines de gouvernance et architectures IA effectivement implémentés et mesurés dans le dépôt.

---

## 1. Business Intelligence Temps Réel : BI Studio (`lib/bi/bi-engine.ts`)

Contrairement à un tableau de bord statique figé, [`lib/bi/bi-engine.ts`](file:///c:/Users/MSI/Downloads/pfe-main/pfe-main/lib/bi/bi-engine.ts) (couverture V8 **97,27 % lignes · 100 % fonctions**, `test:bi` **5/5 PASS**) implémente un **moteur décisionnel interactif** exposé par `GET /api/admin/bi` (`requireRoles(["ADMIN", "STAFF"])`) et rendu dans [`/admin/bi`](file:///c:/Users/MSI/Downloads/pfe-main/pfe-main/app/admin/bi/page.tsx) :

- **Collecte multi-tables ERP** : agrège 8 sources opérationnelles (`orders`, `order_items`, `payments`, `products`, `categories`, `reservations`, `reviews`, `expenses`) en une vue analytique unifiée.
- **Exploration libre KPI × Dimension × Visualisation** :
  - **5 KPI structurés** : chiffre d'affaires (EUR), nombre de commandes, panier moyen, marge/dépenses, volume d'articles.
  - **8 dimensions analytiques** : jour, heure de la journée, jour de semaine, catégorie, produit, canal (`qr`, `pos`, `server`, `delivery`, `walk-in`), mode de paiement, statut.
  - **10 types de graphiques** + fonction intelligente `recommendChartType(dimension, metric)` sélectionnant automatiquement la représentation optimale (ex. aire/ligne pour séries temporelles, barres horizontales pour top produits, donut/treemap pour parts de canaux, scatter pour matrice BCG).
- **Matrice BCG *Menu Engineering* (`classifyMenuEngineering`)** : segmente automatiquement chaque produit selon sa **popularité** (seuil médian/moyen des ventes) et sa **contribution financière** en 4 quadrants décisionnels :
  - **Stars** (forte popularité, forte contribution) → maintenir qualité et mise en avant.
  - **Plowhorses** (forte popularité, marge plus faible) → optimiser portions ou prix.
  - **Puzzles** (faible popularité, forte marge) → promouvoir via upsell/chatbot/bannières.
  - **Dogs** (faible popularité, faible contribution) → reformuler ou retirer de la carte.
- **NLG (*Natural Language Generation*) & Décisions temps réel (`generateBiDecisions`)** : génère automatiquement des résumés narratifs et recommandations priorisées sans hallucinations.

---

## 2. Gouvernance des Données & Pipeline DataOps (`lib/dataops/lineage.ts` v2.1)

Le module [`lib/dataops/lineage.ts`](file:///c:/Users/MSI/Downloads/pfe-main/pfe-main/lib/dataops/lineage.ts) (couverture V8 **96,60 % lignes · 100 % fonctions**, `test:dataops` **7/7 PASS**) et le catalogue [`infrastructure/dataops/pipeline.config.json`](file:///c:/Users/MSI/Downloads/pfe-main/pfe-main/infrastructure/dataops/pipeline.config.json) industrialisent le flux **ERP → BI / ML / IA** :

```mermaid
flowchart LR
  SRC["8 Tables ERP (orders, order_items, payments, products, categories, reservations, reviews, audit_logs)"] --> DEDUP["Déduplication idempotente (deduplicateById)"]
  DEDUP --> CLEAN["Nettoyage schémas & montants >= 0 (cleanAndValidateOrders)"]
  CLEAN --> REF["Intégrité référentielle FK logiques (checkReferentialIntegrity)"]
  REF --> REC["Réconciliation Commandes vs Paiements (±0,02 € + Dérive cumulée)"]
  REC --> SHA["Empreinte SHA-256 (datasetFingerprint)"]
  SHA --> CONS["BI Studio · Feature Store 4D · MLOps Forecast · Multi-Agents"]
```

### Règle financière anti-masquage de réconciliation
- **Tolérance unitaire de `±0,02 €`** : justifiée uniquement par les arrondis au centime lors des paiements fractionnés et de la TVA allemande (19 % / 7 %).
- **Garde-fou contre la dérive systématique** : la somme algébrique des micro-écarts $\Delta_{\text{cumul}} = \sum_{i} (\text{total}_i - \text{payé}_i)$ est surveillée en permanence ; une alerte `cumulativeDriftAlert = true` est levée dès que :
  $$|\Delta_{\text{cumul}}| > \max\left(0{,}50\;\text{€},\; 0{,}005\;\text{€} \times N_{\text{commandes}}\right)$$
- **Qualité 4D & Feature Store** ([`lib/ops/devops-dataops-mlops.ts`](file:///c:/Users/MSI/Downloads/pfe-main/pfe-main/lib/ops/devops-dataops-mlops.ts)) : mesure **Complétude, Unicité, Validité et Fraîcheur** (score /100, note A–F) et alimente un Feature Store normalisé vers les agents IA.
- **Exécution tracée** : [`docs/reports/dataops-execution-report.json`](file:///c:/Users/MSI/Downloads/pfe-main/pfe-main/docs/reports/dataops-execution-report.json) (exécuté sur fixture isolée suite au `NXDOMAIN` local Supabase : `5 ms` pur pipeline, 1 doublon supprimé, intégrité `OK`, réconciliation `100 %`, empreinte `1aba5789e4b67740`).

---

## 3. MLOps & Prévision des Ventes (`lib/ml/sales-forecast-model.ts` v2.1)

L'endpoint sécurisé [`GET /api/ai/forecast`](file:///c:/Users/MSI/Downloads/pfe-main/pfe-main/app/api/ai/forecast/route.ts) (`requireRoles(["ADMIN", "STAFF"])`) et son interface [`/admin/ai/forecast`](file:///c:/Users/MSI/Downloads/pfe-main/pfe-main/app/admin/ai/forecast/page.tsx) s'appuient sur un modèle réel, déterministe et évaluable (couverture V8 **99,49 % lignes · 100 % fonctions**, `test:mlops` **5/5 PASS**) :

### 3.1 Formulation mathématique
1. **Agrégation journalière continue** (`aggregateOrdersToDailySeries`) : exclusion des commandes `cancelled`/`void`/`refunded`, remplissage des jours à `0 €` sans fuite future.
2. **Tendance linéaire Ridge OLS** ($\lambda = 2{,}0$) ajustée strictement sur le jeu d'entraînement :
   $$\hat{\beta}_1 = \frac{\sum_{t=0}^{n-1}(t - \bar{t})(y_t - \bar{y})}{\sum_{t=0}^{n-1}(t - \bar{t})^2 + \lambda}, \qquad \hat{\beta}_0 = \bar{y} - \hat{\beta}_1 \bar{t}$$
3. **Facteurs saisonniers journaliers à régularisation bayésienne douce** ($p = 0{,}5$, $d \in \{0,\dots,6\}$) :
   $$\hat{s}_d = \frac{\sum_{t : \text{dow}(t)=d} \frac{y_t}{\max(1,\; \hat{\beta}_0 + \hat{\beta}_1 t)} + p \cdot 1{,}0}{N_d + p}$$
4. **Prédiction et intervalle empirique à 90 %** (issu de l'écart-type des résidus du jeu de test $\sigma_{\text{res}}$) :
   $$\hat{y}_t = \max\left(0,\; (\hat{\beta}_0 + \hat{\beta}_1 t)\cdot \hat{s}_{d(t)}\right), \qquad \text{IC}_{90\%}(h) = \hat{y}_t \pm 1{,}645\,\sigma_{\text{res}}(1 + 0{,}02 h)$$

### 3.2 Validation anti-fuite 3-way & Validation temporelle glissante
Afin que la sélection du modèle Champion ne biaise jamais l'évaluation finale, la série chronologique est découpée en **3 partitions strictement disjointes** (`Train 65 %` → `Validation 15 %` pour la sélection Champion/Rollback → `Test isolé 20 %` pour les métriques finales), complétées par une **validation temporelle glissante (Rolling-Origin CV sur 4 plis × 7 j)** :

| Phase d'évaluation *(Origine : `synthetic_benchmark_90d` — distinct des données réelles)* | Seasonal OLS v2.1 | Baseline Naive J-7 | Gain relatif OLS |
|---|---:|---:|---:|
| **Validation (14 j — Sélection Champion)** | MAE **42,90 €** · WAPE **3,58 %** | MAE 73,39 € · WAPE 6,13 % | **-41,55 % MAE** |
| **Test Isolé (18 j — Évaluation finale)** | MAE **43,61 €** · RMSE **50,70 €** · WAPE **3,42 %** | MAE 85,79 € · RMSE 98,42 € · WAPE 6,72 % | **-49,17 % MAE · -48,49 % RMSE** |
| **Rolling-Origin CV (Moyenne 4 plis × 7 j)** | MAE **57,71 €** · RMSE **62,93 €** · WAPE **4,81 %** | MAE 74,61 € · RMSE 87,30 € · WAPE 6,10 % | **-22,65 % MAE** *(plis 1/3 : Naive, plis 2/4 : OLS)* |

### 3.3 Gouvernance MLOps & Positionnement MLflow
- **Champion / Rollback automatique** : bascule automatique sur `seasonal-naive-j7-v1.0` si $\text{MAE}_{\text{OLS,val}} > \text{MAE}_{\text{Naive,val}}$.
- **Détection de dérive (Drift)** : comparaison moyenne 7 derniers jours vs moyenne Train (`stable` < 12 %, `watch` 12–25 %, `drift_detected` ≥ 25 % — testé sur décalage simulé +60 %).
- **Persistance & compatibilité MLflow** : sauvegarde versionnée dans [`data/ml-artifacts/sales-forecast-latest.json`](file:///c:/Users/MSI/Downloads/pfe-main/pfe-main/data/ml-artifacts/sales-forecast-latest.json) + export JSON standard **compatible MLflow (`mlflow-run-export-v1`)** via [`lib/mlops/mlflow-compatible.ts`](file:///c:/Users/MSI/Downloads/pfe-main/pfe-main/lib/mlops/mlflow-compatible.ts) et `/api/admin/mlops-experiment`, offrant la traçabilité MLflow sans imposer un serveur Python supplémentaire en production Vercel/Node.js.

---

## 4. Système Multi-Agents IA, LLMOps & AgentOps (`lib/ai/agentops.ts` v2.2)

Le système combine **24 modules/pages IA spécialisés** (`/admin/ai/*`), un **Coordinateur Multi-Agents** (`/api/ai/coordinator`), un **Copilote Exécutif Admin** et un **Assistant Client RAG** (`/api/chatbot`), sécurisés par 4 couches de défense indépendantes (couverture V8 **97,67 % lignes · 84,21 % branches · 100 % fonctions**, `test:agentops` **6/6 PASS**) :

1. **Niveau Base de données** : 70 politiques RLS PostgreSQL.
2. **Niveau API HTTP** : `requireAdmin()` / `requireRoles()` vérifiés côté serveur avant toute invocation d'agent interne.
3. **Niveau Outils IA (`AGENT_TOOL_REGISTRY` + `authorizeAgentTool`)** : politique *deny-by-default* en mode **`read_only` exclusif** (8 outils déclarés, zéro outil d'écriture/suppression financière ; `CLIENT` limité au catalogue public, contexte opérationnel et mémoire RAG isolée ; `STAFF` bloqué sur `read_audit_anomalies` ; `ADMIN` bloqué sur tout outil destructeur).
4. **Niveau Prompts & Contenus (`PROMPT_REGISTRY` v2.2.0)** :
   - Prompts versionnés et signés par SHA-256 (`admin_copilot`, `client_assistant`, `multi_agent_coordinator`).
   - **Garde-fou d'entrée (`guardAgentInput`)** : **12/12 scénarios directs PASS** (requêtes métier, ambiguës, hors données, prompt injections EN/FR/DAN, SQL destructeur, exfiltration de secrets, escalades RBAC).
   - **Défense anti-injection INDIRECTE (`sanitizeUntrustedContextData`)** : neutralise les instructions cachées dans les avis clients, notes de commande et souvenirs RAG `pgvector` et les encapsule dans `<untrusted_data>...</untrusted_data>`.
   - **Validation de sortie (`validateAgentOutput`)** : masquage automatique (`[DONNÉE PROTÉGÉE]`) des clés OpenAI/Stripe, jetons JWT et clés privées PEM.
   - **Observabilité & repli gracieux** : journalisation asynchrone non bloquante dans `agent_executions` (y compris `status: "blocked"`) et bascule automatique sur moteur de règles déterministe si le LLM externe est absent ou indisponible.
