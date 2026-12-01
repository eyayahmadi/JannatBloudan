# 06 — Ingénierie Financière, Business Intelligence, DataOps et Intelligence Artificielle

## 1. Ingénierie financière : formules exactes vérifiées dans le code

### 1.1 Décomposition TTC → HT & TVA en centimes entiers (`lib/tax/calculate-tax.ts`)
- **Formule implémentée (`calculateTaxFromTtc`)** :
  $$\text{TTC}_c = \text{round}\big((\text{TTC} + \varepsilon)\times 100\big), \quad \text{HT}_c = \text{round}\!\left(\frac{\text{TTC}_c}{1 + r/100}\right), \quad \text{TVA}_c = \text{TTC}_c - \text{HT}_c$$
  $$\text{HT} = \frac{\text{HT}_c}{100}, \qquad \text{TVA} = \frac{\text{TVA}_c}{100}, \qquad \text{HT} + \text{TVA} \equiv \text{TTC}$$
- **Variables** : $\text{TTC}$ montant client TTC en EUR ($\ge 0$), $r \in \{19, 7\}$ taux TVA normalisé (`normalizeVatRatePercent`).
- **Exemple numérique** : pour $\text{TTC} = 10{,}00\;\text{€}$ à $r = 19\;\%$ (sur place en Allemagne) : $\text{TTC}_c = 1000$, $\text{HT}_c = \text{round}(1000/1{,}19) = 840 \Rightarrow \text{HT} = 8{,}40\;\text{€}$, $\text{TVA} = 1{,}60\;\text{€}$, somme $= 10{,}00\;\text{€}$ exact. Pour $r = 7\;\%$ (à emporter) : $\text{HT}_c = \text{round}(1000/1{,}07) = 935 \Rightarrow \text{HT} = 9{,}35\;\text{€}$, $\text{TVA} = 0{,}65\;\text{€}$.
- **Tests & Couverture** : `test:tax` (3/3) + `test:financial` (18 combinaisons 19 %/7 %, rejet montant négatif) — **couverture V8 100,00 % lignes**.
- **Incohérence mineure relevée** : commentaire hérité ligne 15 mentionnant *Tunisia (19%)* au lieu de *Germany (19%/7%)* (sans effet mathématique).

### 1.2 Remises plafonnées (`calculateInvoiceTotalsFromGrossTtc`)
- **Formule** : $D_{\text{cap}} = \text{roundMoney}(\min(D,\; G))$, $T_{\text{net}} = \text{roundMoney}(\max(0,\; G - D_{\text{cap}}))$, suivi de `calculateTaxFromTtc(T_net, r)`.
- **Exemple** : $G = 42{,}50\;\text{€}$, $D = 100{,}00\;\text{€} \Rightarrow D_{\text{cap}} = 42{,}50\;\text{€}$, $T_{\text{net}} = 0{,}00\;\text{€}$ (empêche toute facture négative). Vérifié par `test:financial` (Financial 2).

### 1.3 Reste à payer & encaissements multi-moyens (`lib/caisse/invoice-remaining.ts`, `process-payment.ts`)
- **Formule** : $\text{Reste} = \max\left(0,\; \text{total}_{\text{TTC}} - \sum_k p_k\right)$ ; contrôle caisse $|\sum_k p_k - \text{total}_{\text{TTC}}| \le 0{,}03\;\text{€}$ (sauf `billing_type = hospitality` à `0 €`). Idempotence : toute facture déjà `paid` renvoie un succès sans double insertion (`test:invoice-remaining` 5/5).

### 1.4 Réconciliation financière DataOps (`lib/dataops/lineage.ts`)
- **Formule** : $\Delta_i = \text{total}_i - \sum_{p \in P_i} \text{montant}_p$, rapprochée si $|\Delta_i| \le 0{,}02\;\text{€}$ (arrondi centimes TVA/split), avec garde-fou anti-masquage de **dérive cumulée** :
  $$\text{Alerte} \iff \left|\sum_{|\Delta_i|\le 0{,}02} \Delta_i\right| > \max(0{,}50\;\text{€},\; 0{,}005 \times N)$$
- **Exemple vérifié (`DataOps 6`)** : 40 commandes sous-payées de `0,02 €` chacune = `0,80 €` cumulé > `0,50 €` → alerte `cumulativeDriftAlert = true`.

### 1.5 Contexte réglementaire allemand (`lib/compliance/de-fiscal-readiness.ts`)
- **Gestion financière opérationnelle** : couverte (TVA 19 %/7 %, caisse multi-moyens, crédits, sorties, clôtures internes, audit SHA-256).
- **Comptabilité fiscale réglementaire allemande** : non certifiée (intégration externe obligatoire d'une **TSE certifiée BSI** selon **KassenSichV** + export **DSFinV-K** + archivage **GoBD 10 ans** + validation *Steuerberater* avant usage fiscal légal).

---

## 2. Catalogue exhaustif des KPI Business Intelligence (`lib/bi/bi-engine.ts` & `lib/ops/`)

| KPI | Objectif métier | Formule implémentée | Sources | Fréquence | Limites & Implémentation |
|---|---|---|---|---|---|
| **Chiffre d'affaires (CA TTC)** | Suivre la performance commerciale globale et par segment | $\sum_{o \notin \text{annulées}} \text{total}_o$ | `orders` | Temps réel à la requête | Exclut `cancelled`/`void`/`refunded` (`lib/bi/bi-engine.ts`) |
| **Volume de commandes** | Mesurer la charge opérationnelle par canal/heure | $\text{count}(o \notin \text{annulées})$ | `orders` | Temps réel | Granularités : heure, jour, semaine, mois |
| **Panier moyen (AOV)** | Suivre la valorisation par commande / levier upsell | $\text{CA} / \max(1, N_{\text{commandes}})$ | `orders` | Temps réel | Protection division par zéro vérifiée |
| **Score Menu Engineering (BCG)** | Identifier plats *Stars*, *Plowhorses*, *Puzzles*, *Dogs* | Croisement volume vendu vs CA/contribution par rapport aux seuils moyens | `order_items`, `products` | Temps réel | `classifyMenuEngineering()` (`test:bi` 5/5) |
| **Taux de rapprochement financier** | Contrôler l'intégrité caisse vs commandes | $(N_{\text{réconciliées}} / N_{\text{actives}})\times 100$ | `orders`, `payments` | À la demande / CI | Tolérance `±0,02 €` + dérive cumulée (`lib/dataops/lineage.ts`) |
| **Score Qualité DataOps 4D** | Évaluer la fiabilité de la donnée avant décision BI/IA | Moyenne pondérée : Complétude, Unicité, Validité, Fraîcheur (/100, A–F) | 8 tables ERP | À la demande (`Ops Hub`) | `computeDataQualityReport()` (`test:ops` 4/4) |
| **Indice de risque stock** | Anticiper les ruptures en cuisine/bar | Ratio produits sous seuil critique / actifs | `products`, `ingredients` | Temps réel | Alimente Feature Store & Agent Stock |
| **Score d'anomalie Z-score** | Détecter les montants aberrants | $z = (x - \mu) / \sigma$, alerte si $|z| > 2{,}2$ | `orders`, `audit_logs` | Temps réel | Statistique descriptive (`lib/ops/devops-dataops-mlops.ts`) |
| **MAE / RMSE / WAPE Prévision** | Mesurer la précision hors échantillon du modèle ML | $\text{WAPE} = \frac{\sum |y_i - \hat{y}_i|}{\sum |y_i|} \times 100$ | `orders` (ou benchmark 90j) | À l'entraînement | Test isolé 18 j + Rolling-Origin CV 4 plis (`lib/ml/sales-forecast-model.ts`) |

---

## 3. Taxonomie rigoureuse : BI vs Statistiques vs ML vs IA Générative vs Automatisation

| Catégorie | Modules réels du dépôt `[CODE VÉRIFIÉ]` | Entraînement personnalisé ? |
|---|---|---|
| **Business Intelligence (BI)** | `lib/bi/bi-engine.ts` (`/admin/bi`), `/admin/reports`, `/admin/ai/menu-engineering` (BCG) | Non (agrégations analytiques & visualisations) |
| **Statistiques & Scoring** | Détection d'anomalies Z-score (`lib/ops/`), qualité 4D, drift `meanShiftPct` | Non (calculs statistiques paramétriques) |
| **Machine Learning supervisé (Séries temporelles)** | **`lib/ml/sales-forecast-model.ts` v2.1** (`/api/ai/forecast`, `/admin/ai/forecast`) : **Seasonal OLS Ridge ($\lambda=2{,}0$) + Shrinkage bayésien ($p=0{,}5$)** vs **Seasonal Naive (J-7)** | **Oui — entraîné et évalué chronologiquement** (split 3-way 58/14/18 j + Rolling CV 4 plis ; sur `synthetic_benchmark_90d` : Test MAE **43,61 € / -49,17 %**, WAPE **3,42 %**, Rolling CV **-22,65 %**) |
| **IA Générative & RAG (Modèles externes sans fine-tuning)** | Chatbot client & Copilote admin (`/api/chatbot`), OCR factures fournisseurs (`lib/supplier-invoices/extract.ts`), Embeddings `text-embedding-3-small` 1536d (`scripts/ingest-embeddings.mjs`, `pgvector`) | **Non — API OpenAI externe via prompting structuré & RAG** (indiqué explicitement) |
| **Automatisation déterministe & Gouvernance** | Moteur de règles fallback du chatbot, `AGENT_TOOL_REGISTRY` (`read_only`), `guardAgentInput` (12/12), `sanitizeUntrustedContextData`, `validateAgentOutput`, export MLflow JSON (`lib/mlops/mlflow-compatible.ts`) | Non (règles déterministes auditables et testées à 97,67 % V8) |
