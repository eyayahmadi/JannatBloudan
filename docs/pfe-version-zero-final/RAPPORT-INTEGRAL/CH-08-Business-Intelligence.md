# Chapitre 8 — Business Intelligence et aide à la décision

## 8.1 Positionnement scientifique

En spécialité Business Intelligence, ce projet ne se réduit pas à l'affichage de graphiques. Il met en œuvre une chaîne **données opérationnelles → qualité (DataOps) → agrégation décisionnelle (BI) → anticipation (MLOps) → lecture assistée (agents en lecture seule)**. Cette chaîne est vérifiable par les modules `lib/dataops`, `lib/bi`, `lib/ml` et les tests associés `[D]`.

## 8.2 Sources et granularité

Les faits proviennent des tables transactionnelles (commandes, lignes, paiements, produits, catégories). Le moteur `lib/bi/bi-engine.ts` expose des périodes (`today`, `7d`, `30d`, `90d`) et huit dimensions (temps, canal, station, mode de paiement, etc.). Le calcul est **à la demande** lors de l'appel `GET /api/admin/bi` — il n'existe pas de cube OLAP matérialisé distinct `[C]`.

## 8.3 Indicateurs

Le catalogue KPI (revenue, orders, avgBasket, quantity, estimatedMargin) est formalisé dans `../06-MECANISMES-SCIENTIFIQUES-ET-TECHNIQUES.md`. Chaque KPI doit être présenté au memoire avec : définition, formule conceptuelle, source, limite (ex. marge estimée dépendante des fiches recettes).

## 8.4 Visualisations intelligentes (déterministes)

La fonction `recommendChartType` propose un type de graphique et une justification textuelle selon le couple métrique/dimension. Exemple : l'affluence croise naturellement une **heatmap** jour×heure. Ce mécanisme est une contribution **pédagogique** distincte d'un simple tableau croisé — il montre la prise en compte des bonnes pratiques de visualisation (Few) sans recourir à un LLM.

## 8.5 Menu engineering

La classification Stars / Plowhorses / Puzzles / Dogs s'appuie sur des seuils de volume et de revenu relatifs à la médiane de la période. C'est un outil classique de gestion de carte, ici **intégré au moteur** et non exporté depuis Excel.

## 8.6 Pipeline DataOps (prérequis de confiance)

Sans score de qualité et réconciliation, les KPI risquent d'être contestés. Le pipeline décrit dans `pipeline-dataops.mmd` doit précéder l'interprétation des graphiques au mémoire.

## 8.7 MLOps (prolongement analytique)

La prévision journalière complète la BI descriptive. Les métriques MAE/RMSE/WAPE et la comparaison au naive J-7 sont documentées scientifiquement. L'étudiante doit **obligatoirement** mentionner le type de données d'entraînement (`ForecastDataOrigin`).

## 8.8 Interface

Le composant `BiStudioDashboard.tsx` matérialise le pipeline « ERP → collecte → studio → décision » dans l'interface. [FIGURE 8.1 — BI Studio : voir `../35-SECTIONS-REALISATION-ACADEMIQUE-MODULES.md`]

## 8.8 Limites

- Données live si Supabase indisponible : mode démo ou fixtures.
- Pas de DWH : scalabilité analytique volume très long à discuter.
- Agents : consommateurs, pas producteurs de vérité financière.

## 8.9 Conclusion du chapitre

La valeur BI du PFE réside dans l'**industrialisation de la confiance** (DataOps) et dans des **agrégats et classifications** reproductibles, pas dans le volume de routes IA accessoires.