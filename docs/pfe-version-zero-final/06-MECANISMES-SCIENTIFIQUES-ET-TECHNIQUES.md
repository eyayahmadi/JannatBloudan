# Mécanismes scientifiques et techniques — développement intégral

**Distinction** : `[C]` implémenté dans le code · `[P]` proposition · `[D]` documenté campagne tests

---

## 1. Finance — formalisation TVA

### 1.1 Décomposition TTC (centimes)

Pour un montant TTC \(T\) en euros, on pose \(T_c = \mathrm{round}(100T)\) centimes, taux \(\tau\) en pourcent.

\[
H_c = \mathrm{round}\left(\frac{T_c}{1 + \tau/100}\right),\quad V_c = T_c - H_c
\]

**Invariant** : \(H_c + V_c = T_c\) — `[C]` `lib/tax/calculate-tax.ts`, tests `[D]` `test:tax`, `test:financial` (19 % et 7 %).

### 1.2 Facture avec remise

Soit \(G\) brut TTC, \(d\) remise TTC demandée :

\[
d' = \min(d, G),\quad T' = \max(0, G - d')
\]

puis application de (1.1) sur \(T'\). `[C]` `calculateInvoiceTotalsFromGrossTtc`.

### 1.3 Agrégat TVA à reverser (périmètre)

`sumTaxesToPayFromInvoiceRows` agrège `tva_amount` selon `VatScope` et méthode de paiement (`isElectronicPaymentMethod` vs cash). **Ne constitue pas** une déclaration fiscale automatisée — `[C]` avec limite juridique TSE.

### 1.4 Audit cryptographique caisse

Chaîne SHA-256 sur métadonnées sanitisées — détection altération a posteriori `[C]` `lib/caisse/audit.ts`.

---

## 2. Business Intelligence — KPI et algorithmes

### 2.1 Métriques (`BiMetricId`)

| KPI | Forme conceptuelle | Sources `[C]` |
|-----|-------------------|---------------|
| revenue | \(\sum \text{montants ventes période}\) | orders, payments, invoice items |
| orders | \(\|\{id commande\}\|\) | orders |
| avgBasket | revenue / orders | dérivé |
| quantity | \(\sum \text{quantités lignes}\) | order_items |
| estimatedMargin | revenue − coût estimé | products, ingredients si renseignés |

Périodes : `today`, `7d`, `30d`, `90d` — comparaison inter-période dans moteur `[C]` `lib/bi/bi-engine.ts`.

### 2.2 Menu Engineering (classification)

Pour chaque produit \(p\) : volume \(V_p\) et revenu \(R_p\) sur fenêtre ; seuils médians \(V_m, R_m\) :

- **Star** : \(V_p \ge V_m\) et \(R_p \ge R_m\)
- **Plowhorse** : \(V_p \ge V_m\) et \(R_p < R_m\)
- **Puzzle** : \(V_p < V_m\) et \(R_p \ge R_m\)
- **Dog** : sinon

`[C]` commentaire et logique ~L462 `bi-engine.ts`.

### 2.3 Heatmap affluence

Grille \((\text{weekday}, \text{hour}) \mapsto \text{metric}\) — support choix staffing. `[C]`

### 2.4 `recommendChartType(metric, dimension)`

Heuristique déterministe (non LLM) : mapping vers `BiChartType` (area, heatmap, scatter…) avec raison textuelle — **originalité BI pédagogique** `[C]`.

### 2.5 Pas d'entrepôt séparé

Les agrégats sont **calculés à la demande** — pas de star schema matérialisé `[C]` (limite à exposer au jury).

---

## 3. DataOps

### 3.1 Dimensions qualité (score 4D)

Complétude, unicité, validité, fraîcheur — agrégation en note et grade Ops Hub `[C]` `lib/dataops/lineage.ts`, tests `[D]` `test:dataops` (7).

### 3.2 Réconciliation

Comparaison totaux commandes vs paiements avec tolérance unitaire et **plafond cumulatif** — documenté campagne finale `[D]`.

### 3.3 Feature Store

Vecteur de features normalisées pour consommateurs ML/agents — extraction typée `[C]`.

---

## 4. MLOps — prévision OLS saisonnier

### 4.1 Modèle

Régression avec facteurs jour de semaine et terme ridge (seasonal OLS) `[C]` `lib/ml/sales-forecast-model.ts`.

### 4.2 Baseline

Naive saisonnier \( \hat{y}_t = y_{t-7} \) (J-7).

### 4.3 Métriques

- **MAE** : \(\frac{1}{n}\sum |y_i - \hat{y}_i|\)
- **RMSE** : racine MSE
- **WAPE** : \(\sum|y_i-\hat{y}_i| / \sum|y_i|\) (forme dans types)

### 4.4 Validation

Split **3-way** chronologique + **rolling-origin CV** (`RollingOriginEvaluation`) — évite fuite temporelle `[C]`.

### 4.5 Origine données

Enum `ForecastDataOrigin` inclut `synthetic_benchmark_90d` — **obligatoire** de le mentionner en soutenance `[C]`.

### 4.6 Export traçabilité

`mlflow-compatible.ts` format `mlflow-run-export-v1` — pas de serveur MLflow `[C]` working tree.

---

## 5. AgentOps

| Mécanisme | Rôle |
|-----------|------|
| `AGENT_TOOL_REGISTRY` | Outils `read_only` |
| `guardAgentInput` | Anti-injection, anti-exfiltration |
| `sanitizeUntrustedContextData` | Contexte tiers |
| `validateAgentOutput` | Masquage secrets, taille |
| `withAgentTracking` | Latence, tokens, coût estimé |

LLM : service **externe** si clé configurée — sinon fallback déterministe selon routes `[C]`.

---

## 6. Architecture — choix argumentés

| Choix | Justification observée |
|-------|------------------------|
| Monolithe Next.js | Rapidité itération, 167 API cohérentes |
| Supabase | Auth + PG + realtime + storage |
| Option microservices | Isolation fault, catalogue/commandes `[D]` test fault |
| Store KDS client | Performance, une sync `[C]` |
| BroadcastChannel menu | Cohérence multicanal sans reload |

---

## 7. Propositions non implémentées `[P]`

- Data Warehouse columnar séparé
- TSE BSI intégrée
- Entraînement MLOps 100 % historique réel sans reconnexion Supabase
- Orchestrateur agents autonome modifiant données en écriture