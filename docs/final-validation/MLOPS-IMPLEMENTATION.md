# Implémentation MLOps — Prévision des Ventes & Détection d'Anomalies

## 1. Problématique identifiée et correction majeure

Lors de l'audit initial, l'endpoint `/api/ai/forecast/route.ts` présentait deux faiblesses critiques incompatibles avec un projet d'ingénierie en Business Intelligence :
1. Il simulait un historique via `Math.random()` sans entraînement réel ni mesure d'erreur.
2. Il n'était protégé par aucun contrôle d'accès serveur RBAC.

Nous l'avons entièrement refondu autour d'un module ML dédié, déterministe, évaluable et gouverné : [`lib/ml/sales-forecast-model.ts`](file:///c:/Users/MSI/Downloads/pfe-main/pfe-main/lib/ml/sales-forecast-model.ts), exposé de manière sécurisée par [`app/api/ai/forecast/route.ts`](file:///c:/Users/MSI/Downloads/pfe-main/pfe-main/app/api/ai/forecast/route.ts) (`requireRoles(["ADMIN", "STAFF"])`).

---

## 2. Formulation du modèle de prévision des ventes

### 2.1 Préparation de la série temporelle
La fonction `aggregateOrdersToDailySeries()` :
- Filtre les commandes annulées (`cancelled`, `canceled`, `void`, `refunded`) et les montants invalides.
- Agrège le chiffre d'affaires journalier (EUR) et le volume de commandes sur une grille calendaire continue (jours sans vente complétés à `0 €`), sans aucun regard vers le futur (*zero lookahead*).

### 2.2 Protocole de validation chronologique strict (anti-fuite)
La série ordonnée est découpée chronologiquement en **80 % entraînement** et **20 % validation hors échantillon** (*out-of-sample*), avec vérification explicite de l'invariant :
$$\max(\text{date}_{\text{train}}) < \min(\text{date}_{\text{validation}})$$
Le drapeau `split.leakageCheckPassed` confirme cet invariant dans chaque artefact de prévision.

### 2.3 Modèle entraîné vs Baseline
- **Baseline de référence (`seasonal-naive-j7-v1.0`)** : prédiction saisonnière naïve à 7 jours ($\hat{y}_t = y_{t-7}$).
- **Modèle candidat (`sales-forecast-seasonal-ols-v2.0`)** :
  1. **Tendance linéaire régularisée (Ridge OLS, $\lambda = 2{,}0$)** ajustée exclusivement sur la fenêtre d'entraînement : $\text{trend}(t) = \beta_0 + \beta_1 t$.
  2. **Facteurs saisonniers par jour de la semaine** ($d \in \{0,\dots,6\}$) estimés sur l'entraînement avec lissage bayésien empirique (*shrinkage* vers $1{,}0$ avec force a priori $= 2$) pour éviter le sur-apprentissage sur les petits historiques :
     $$\hat{y}_t = \max\left(0,\; (\beta_0 + \beta_1 t)\cdot s_{d(t)}\right)$$
  3. **Intervalles de prédiction empiriques à 90 %** : calculés à partir de l'écart-type des résidus de validation ($\pm 1{,}645\,\sigma_{\text{res}} \cdot (1 + 0{,}02 h)$).

---

## 3. Mécanismes MLOps intégrés

| Capacité MLOps | Implémentation concrète |
|---|---|
| **Versioning & Traçabilité** | `modelId: "sales-forecast-seasonal-ols"`, `modelVersion: "2.0.0"`, `datasetHash` (SHA-256 16 hex), `trainedAt` |
| **Champion / Challenger & Rollback automatique** | Promotion automatique de `sales-forecast-seasonal-ols-v2.0` uniquement si $\text{MAE}_{\text{OLS}} \le \text{MAE}_{\text{Naive}}$ ; sinon **rollback automatique** sur `seasonal-naive-j7-v1.0` |
| **Surveillance de dérive (Drift)** | Comparaison de la moyenne des 7 derniers jours vs moyenne d'entraînement (`meanShiftPct`) : `stable` (< 12 %), `watch` (12–25 %), `drift_detected` (≥ 25 %) |
| **Transparence de l'origine des données** | Champ explicite `dataOrigin`: `"live_supabase"` lorsque ≥ 14 jours réels existent dans Supabase, ou `"benchmark_insufficient_live_history"` (avec note explicative) si la base locale est hors ligne ou contient < 14 jours |
| **Observabilité** | Journalisation non bloquante de chaque exécution dans `agent_executions` (`agentName: "ml_sales_forecast"`) |

---

## 4. Résultats mesurés sur le benchmark chronologique (90 jours)

Exécution réelle via `npm run test:mlops` (`72` jours d'entraînement / `18` jours de validation hors échantillon) :

| Modèle | MAE (€) | RMSE (€) | WAPE (%) | Statut |
|---|---:|---:|---:|---|
| **Baseline Seasonal Naive (J-7)** | 85,79 € | 98,42 € | 6,72 % | Modèle de rollback (`seasonal-naive-j7-v1.0`) |
| **Seasonal OLS Ridge + Shrinkage** | **65,37 €** | **82,49 €** | **5,12 %** | **Champion promu (`sales-forecast-seasonal-ols-v2.0`)** |
| **Gain relatif vs Baseline** | **-23,8 % d'erreur** | **-16,2 % d'erreur** | **-1,60 pt** | Validation réussie (`5/5 PASS`) |

> [!IMPORTANT]
> Ces métriques correspondent exactement à l'exécution du jeu de benchmark reproductible de 90 jours (`buildOfflineBenchmarkDailySeries(90, "2026-11-28")`), l'accès réseau local à Supabase renvoyant `ENOTFOUND` sur ce poste. Dès que l'application est connectée à une base contenant ≥ 14 jours de commandes réelles, le même pipeline s'entraîne automatiquement sur les données live et bascule `dataOrigin` sur `"live_supabase"`.
