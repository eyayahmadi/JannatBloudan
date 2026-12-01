# 15 — Machine Learning & MLOps (Prévision des Ventes v2.1)

> Sources vérifiées : `lib/ml/sales-forecast-model.ts` (`593` lignes, couverture V8 **99,49 %**), `lib/mlops/mlflow-compatible.ts`, `lib/mlops/registry.ts`, `lib/mlops/load-artifact.ts`, `app/api/ai/forecast/route.ts` et `app/admin/ai/forecast/page.tsx`.

---

## 1. Préparation des Données & Origine Explicite des Datasets
- **Agrégation (`aggregateOrdersToDailySeries`)** : exclut `cancelled`/`canceled`/`void`/`refunded` et montants négatifs/invalides, agrège par date UTC `YYYY-MM-DD`, comble les jours sans vente à `0 €` pour produire une série temporelle continue (plafonnée à `730` jours), et extrait les features calendaires (`dayOfWeek ∈ [0..6]`, `isWeekend ∈ {Ven, Sam, Dim}`).
- **Condition minimale** : au moins **28 jours** d'historique requis (`throw Error` sinon).
- **Transparence stricte sur l'origine (`ForecastDataOrigin`)** :
  - `live_supabase_orders` : activé automatiquement dès que PostgreSQL est joignable et contient `≥ 28` jours de commandes réelles.
  - `synthetic_benchmark_90d` : série déterministe de `90` jours (`buildOfflineBenchmarkDailySeries(90, "2026-11-28")`) explicitement étiquetée comme **benchmark synthétique** dans l'API, l'artefact JSON et le badge UI (utilisée localement suite au `NXDOMAIN` de Supabase).
  - `isolated_test_fixture` : jeux de tests unitaires isolés.

---

## 2. Formulation Mathématique Exacte des Deux Modèles

### 2.1 Modèle Candidat : Régression Saisonnière Ridge OLS + Shrinkage Bayésien (`v2.1`)
Sur la fenêtre d'entraînement $t \in \{0, \dots, n_{\text{train}}-1\}$ de moyennes $\bar{t}$ et $\bar{y}$ :
1. **Tendance linéaire régularisée Ridge ($\lambda = 2{,}0$)** :
   $$\hat{\beta}_1 = \frac{\sum_{t=0}^{n-1}(t - \bar{t})(y_t - \bar{y})}{\sum_{t=0}^{n-1}(t - \bar{t})^2 + \lambda}, \qquad \hat{\beta}_0 = \bar{y} - \hat{\beta}_1 \bar{t}$$
2. **Facteurs saisonniers hebdomadaires avec shrinkage bayésien ($p = 0{,}5$)** :
   Pour chaque jour de semaine $d \in \{0,\dots,6\}$, avec $r_t = \frac{y_t}{\max(1,\; \hat{\beta}_0 + \hat{\beta}_1 t)}$ :
   $$\hat{s}_d = \operatorname{clamp}\!\left(\frac{\sum_{t:\,d(t)=d} r_t + p \cdot 1{,}0}{n_d + p},\; 0{,}35,\; 2{,}20\right)$$
3. **Prédiction et Intervalle de Confiance 90 % croissant à l'horizon $h \in [1..30]$** :
   $$\hat{y}_t = \max\Big(0,\; (\hat{\beta}_0 + \hat{\beta}_1 t)\cdot \hat{s}_{d(t)}\Big), \qquad \text{IC}_{90\%}(h) = \hat{y}_t \pm 1{,}645\,\sigma_{\text{res}}\,(1 + 0{,}02\,h)$$
   Nombre de commandes prédit : $\widehat{\text{orders}}_t = \max\big(0, \operatorname{round}(\hat{y}_t / \text{avgTicketEur})\big)$.

### 2.2 Modèle Baseline & Rollback : Seasonal Naive J-7 (`seasonal-naive-j7-v1.0`)
$$\hat{y}^{\text{naive}}_t = y_{t-7} \quad (\text{repli sur } \bar{y}_{\text{train}} \text{ si } t < 7)$$

---

## 3. Protocole Anti-Fuite (Split 3-Way + Rolling-Origin CV) & Sélection Champion/Rollback

1. **Split Chronologique 3-Way Disjoint (`chronological_3way_train_val_test`)** :
   - **Train (`65 %`, 58 j sur 90 j)** : ajustement des paramètres `trainOnlyModel`.
   - **Validation (`15 %`, 14 j)** : **exclusivement réservée** à la décision Champion vs Rollback :
     $$\text{Champion} = \begin{cases} \texttt{sales-forecast-seasonal-ols-v2.1} & \text{si } \text{MAE}^{\text{val}}_{\text{OLS}} \le \text{MAE}^{\text{val}}_{\text{Naive}} \\ \texttt{seasonal-naive-j7-v1.0} & \text{sinon (Rollback automatique)} \end{cases}$$
   - **Test Isolé (`20 %`, 18 j)** : jamais vu ni en entraînement ni en sélection ; évaluation finale non biaisée après ré-entraînement sur `Train + Validation`.
   - **Vérification anti-fuite** : `leakageCheckPassed = (trainEnd < valStart) && (valEnd < testStart)`.
2. **Validation Temporelle Glissante (`runRollingOriginValidation`)** :
   - Fenêtre croissante (*expanding window*, `minTrain = 21 j`), **4 plis × 7 jours** (`foldsTarget = 4`, `foldHorizonDays = 7`), ré-entraînant un modèle neuf sur le passé strict `[0..cutoff)` avant d'évaluer `[cutoff..cutoff+7)`.
3. **Métriques d'évaluation (`computeMetrics`)** :
   $$\text{MAE} = \frac{1}{n}\sum |y_i - \hat{y}_i|, \qquad \text{RMSE} = \sqrt{\frac{1}{n}\sum (y_i - \hat{y}_i)^2}, \qquad \text{WAPE} = \frac{\sum |y_i - \hat{y}_i|}{\sum |y_i|} \times 100$$
4. **Détection de Dérive (`DriftMonitorResult`)** : compare la moyenne des 7 derniers jours (`recent7dMeanEur`) à `trainMeanEur` (`meanShiftPct`) → statut `stable` / `watch` / `drift_detected`.

---

## 4. Résultats Mesurés sur `synthetic_benchmark_90d` (`test:mlops` 5/5 PASS)

| Jeu d'évaluation | Seasonal OLS Ridge v2.1 | Baseline Naive (J-7) | Amélioration OLS |
|---|---:|---:|---:|
| **Validation (14 j — Sélection Champion)** | MAE **42,90 €** · WAPE **3,58 %** | MAE 73,39 € · WAPE 6,13 % | **-41,55 % MAE** |
| **Test Isolé (18 j — Évaluation finale)** | MAE **43,61 €** · RMSE **50,70 €** · WAPE **3,42 %** | MAE 85,79 € · RMSE 98,42 € · WAPE 6,72 % | **-49,17 % MAE** |
| **Rolling-Origin CV (Moy. 4 plis × 7 j)** | MAE **57,71 €** · RMSE **62,93 €** · WAPE **4,81 %** | MAE 74,61 € · RMSE 87,30 € · WAPE 6,10 % | **-22,65 % MAE** |

---

## 5. Artefacts, Versionnement, Export MLflow & Intégration UI
- **Persistance locale** : `data/ml-artifacts/sales-forecast-latest.json` (contient `datasetHash` SHA-256, paramètres, split, métriques Val/Test/Rolling CV, drift et prédictions).
- **Export MLflow sans serveur Python (`lib/mlops/mlflow-compatible.ts`)** : convertit l'artefact au format JSON normalisé `mlflow-run-export-v1` (params, metrics, tags, artifact_uri), exposé dans `/api/admin/ops-hub` et `/admin/ai/forecast`.
- **Intégration UI (`app/admin/ai/forecast/page.tsx`)** : affiche le badge `dataOrigin`, les KPI Test MAE/RMSE/WAPE, le tableau des 4 plis Rolling CV, le statut Champion/Rollback, le statut Drift et le bouton de téléchargement MLflow JSON.
- **Diagrammes associés** : `diagrammes/ai-mlops/ML-01-seasonal-ols-3way-rolling-cv.mmd`, `diagrammes/uml/UML-ACT-01-processus-complexes.puml`.
