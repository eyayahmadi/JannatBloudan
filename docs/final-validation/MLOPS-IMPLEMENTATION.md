# Implémentation MLOps — Prévision des Ventes v2.1 (Split 3-Way, Validation Glissante & Persistance)

## 1. Distinction explicite des origines de données

Afin d'éviter toute ambiguïté scientifique, [`lib/ml/sales-forecast-model.ts`](file:///c:/Users/MSI/Downloads/pfe-main/pfe-main/lib/ml/sales-forecast-model.ts) impose un typage explicite `ForecastDataOrigin` dans chaque artefact généré :
- **`live_supabase_orders`** : série journalière réelle agrégée depuis la table Supabase `public.orders` (nécessite ≥ 28 jours d'historique pour le split 3-way et la validation glissante).
- **`synthetic_benchmark_90d`** : jeu de benchmark **synthétique déterministe de 90 jours** (`buildOfflineBenchmarkDailySeries(90, "2026-11-28")`) modélisant une saisonnalité hebdomadaire de restauration (pic ven/sam, creux lun) et une tendance progressive. **Ce jeu n'est PAS issu de la base réelle du restaurant** ; il sert à valider objectivement la méthodologie MLOps tant que la base Supabase locale est indisponible (`NXDOMAIN`).
- **`isolated_test_fixture`** : fixtures unitaires isolées (ex. simulation de dérive +60 %).

---

## 2. Protocole méthodologique rigoureux (anti-fuite & anti-biais de sélection)

### 2.1 Séparation chronologique stricte en 3 jeux disjoints (`chronological_3way_train_val_test`)
Pour éviter que la sélection du modèle champion et son évaluation finale ne reposent sur le même jeu de données :
1. **Train (65 % — 58 jours : `2026-08-31` → `2026-10-27`)** : ajustement exclusif des paramètres (tendance linéaire Ridge OLS $\lambda = 2{,}0$ + facteurs saisonniers par jour de la semaine avec régularisation bayésienne douce $\text{prior} = 0{,}5$).
2. **Validation (15 % — 14 jours : `2026-10-28` → `2026-11-10`)** : utilisée **uniquement** pour la décision **Champion (`sales-forecast-seasonal-ols-v2.1`) vs Rollback (`seasonal-naive-j7-v1.0`)**.
3. **Test isolé (20 % — 18 jours : `2026-11-11` → `2026-11-28`)** : jamais vu durant l'entraînement ni durant la sélection du champion ; fournit les métriques finales non biaisées (`MAE`, `RMSE`, `WAPE`).

Invariant vérifié automatiquement dans chaque exécution :
$$\max(\text{Train}) < \min(\text{Validation}) \quad \text{et} \quad \max(\text{Validation}) < \min(\text{Test}) \quad (\texttt{leakageCheckPassed = true})$$

### 2.2 Validation temporelle glissante (`runRollingOriginValidation`)
En complément du split 3-way, le pipeline exécute une **validation glissante à fenêtre croissante** (*Expanding-Window Rolling-Origin CV*) sur **4 plis consécutifs de 7 jours** (`trainSize = 62, 69, 76, 83` jours) afin de mesurer la stabilité temporelle du modèle face à la baseline **Seasonal Naive (J-7)**.

---

## 3. Résultats mesurés sur le benchmark synthétique 90 jours (`npm run test:mlops`)

| Phase d'évaluation | Seasonal OLS Ridge v2.1 | Seasonal Naive (J-7) *(Baseline)* | Gain relatif OLS vs Baseline |
|---|---:|---:|---:|
| **Validation (14 j — Sélection Champion)** | MAE **42,90 €** · RMSE 49,08 € · WAPE **3,58 %** | MAE 73,39 € · RMSE 86,55 € · WAPE 6,13 % | **-41,55 % MAE** *(Champion promu)* |
| **Test Isolé (18 j — Évaluation finale)** | MAE **43,61 €** · RMSE **50,70 €** · WAPE **3,42 %** | MAE 85,79 € · RMSE 98,42 € · WAPE 6,72 % | **-49,17 % MAE · -48,49 % RMSE** |
| **Rolling-Origin CV (Moyenne 4 plis × 7 j)** | MAE **57,71 €** · RMSE **62,93 €** · WAPE **4,81 %** | MAE 74,61 € · RMSE 87,30 € · WAPE 6,10 % | **-22,65 % MAE** *(Win-rate plis : 50 %)* |

### Détail pli par pli de la validation glissante (transparence sur la variance)
| Pli | Fenêtre d'entraînement | Fenêtre évaluée (7 j) | OLS MAE / WAPE | Naive J-7 MAE / WAPE | Vainqueur |
|---:|---|---|---:|---:|---|
| 1 | 62 j (`→ 2026-10-31`) | `2026-11-01 → 2026-11-07` | 90,32 € / 7,72 % | **64,97 € / 5,56 %** | Naive J-7 |
| 2 | 69 j (`→ 2026-11-07`) | `2026-11-08 → 2026-11-14` | **30,96 € / 2,49 %** | 82,96 € / 6,67 % | Seasonal OLS |
| 3 | 76 j (`→ 2026-11-14`) | `2026-11-15 → 2026-11-21` | 79,75 € / 6,67 % | **66,07 € / 5,53 %** | Naive J-7 |
| 4 | 83 j (`→ 2026-11-21`) | `2026-11-22 → 2026-11-28` | **29,81 € / 2,34 %** | 84,43 € / 6,63 % | Seasonal OLS |

*Analyse BI* : L'alternance observée sur les plis 1/3 vs 2/4 provient d'une onde bi-hebdomadaire présente dans le jeu synthétique ; même sur des régimes défavorables, la MAE moyenne agrégée reste nettement inférieure de **-22,65 %** pour Seasonal OLS, ce qui confirme la valeur d'une évaluation multi-plis plutôt qu'un unique découpage.

---

## 4. Persistance, reproductibilité, monitoring de dérive et évaluation de MLflow

- **Persistance & versionnement** : `persistForecastArtifact()` écrit des manifestes JSON auditables dans `data/ml-artifacts/sales-forecast-latest.json` et `data/ml-artifacts/sales-forecast-v2.1.0-<datasetHash>.json` (paramètres, hash SHA-256 du dataset, dates des 3 partitions, métriques validation/test/rolling CV, statut drift).
- **Reproductibilité** : vérifiée en test (`run1.datasetHash === run2.datasetHash`, couverture V8 **99,49 % lignes**, **100 % fonctions**).
- **Monitoring de dérive** : décalage de +60 % sur 7 jours détecté automatiquement (`drift.status = "drift_detected"`).
- **Évaluation architecturale de MLflow** : l'intégration d'un serveur **MLflow** dédié a été évaluée puis **écartée volontairement** : la plateforme cible fonctionne en TypeScript/Node.js (Next.js + Vercel + 5 microservices Fastify) sans runtime Python en production. Déployer un serveur MLflow + backend SQL/S3 aurait introduit une lourdeur d'exploitation disproportionnée pour un seul modèle de séries temporelles léger. La persistance versionnée JSON (`data/ml-artifacts/`) couplée à la table `agent_executions` (Supabase) offre le même niveau de traçabilité académique sans complexité artificielle.
