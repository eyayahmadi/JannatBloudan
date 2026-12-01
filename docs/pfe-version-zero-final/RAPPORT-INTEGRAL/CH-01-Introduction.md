# Chapitre 1 — Introduction générale

## 1.1 Contexte du travail

La restauration est un secteur où la qualité de service et la maîtrise des flux financiers sont indissociables. Dans un établissement multiculturel en Allemagne, la complexité augmente : plusieurs langues de clientèle, plusieurs postes de production (cuisine, bar, chicha) et des exigences de traçabilité des encaissements. Le présent projet de fin d'études ne documente pas un simple site vitrine, mais un **système d'information opérationnel** conçu pour centraliser les commandes, la facturation et l'exploitation analytique des données.

L'étudiante a indiqué une immersion professionnelle et une évolution itérative après déploiement. Ces éléments relèvent du **contexte déclaré** ; ils sont structurés pour rédaction au chapitre 2 après confirmation (`32-CONTRIBUTIONS-MANUELLES-A-CONFIRMER.md`). Le présent chapitre s'appuie sur le **dépôt logiciel** comme preuve technique.

## 1.2 Problématique

Comment concevoir et déployer un système intégré capable de (1) fiabiliser les opérations restaurant de la commande à l'encaissement, (2) garantir la cohérence des données sur l'ensemble des canaux, et (3) transformer ces données en **indicateurs et modèles** utiles à la direction, dans une démarche d'ingénierie vérifiable ?

## 1.3 Objectifs

- **Opérationnels** : QR, serveur, POS, KDS, caisse — preuve `[C]` inventaire 234 entrées.
- **Financiers** : TVA sur prix TTC, remises plafonnées, audit — `[C]` + tests `[D]`.
- **Décisionnels** : BI Studio, DataOps, MLOps — `[C]`.
- **Transverses** : sécurité RBAC, i18n, CI — `[C]`/`[D]`.

## 1.4 Méthode documentaire

Analyse statique du code, consolidation de deux corpus V0, génération automatisée des fiches API (167 routes) et de l'inventaire fonctionnel, production de diagrammes Mermaid éditables. Aucune modification du code applicatif.

## 1.5 Organisation du rapport

Les chapitres 2 à 5 posent le contexte, l'existant, les besoins et la conception. Les chapitres 6 à 11 décrivent la réalisation technique, la finance, la BI, l'IA et la qualité. Les chapitres 12 à 15 concluent sur l'exploitation, la valeur, les limites et les perspectives.

[FIGURE 1.1 — Architecture globale — source : `../diagrammes/deployment.mmd`]

## 1.6 Contributions attendues au jury BI

Insister sur : **qualité des données avant dashboards** (DataOps), **interprétation des KPI** (BI), **honnêteté méthodologique MLOps** (origine des séries), **agents comme consommateurs encadrés** des mêmes faits.