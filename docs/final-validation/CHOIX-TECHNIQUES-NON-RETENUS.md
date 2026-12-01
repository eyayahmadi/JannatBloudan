# Choix techniques non retenus — justification PFE (honnêteté jury)

Ce document explique **pourquoi** certaines technologies « impressionnantes » n’ont pas été intégrées à la clôture du projet. Objectif : éviter la sur-ingénierie et garder une démo reproductible.

---

## MLflow (registre de modèles distant)

| Alternative retenue | Export **compatible MLflow** (`mlflow-run-export-v1`) + Ops Hub + `GET /api/admin/mlops-experiment` |
|---------------------|------------------------------------------------------------------------------------------------------|
| Pourquoi pas serveur MLflow | Un modèle de prévision ; JSON versionné + métriques traçables suffisent ; import MLflow possible plus tard |
| Coût | VM, auth, persistance DB MLflow, CI supplémentaire |
| Quand l’ajouter | Plusieurs modèles en prod, ré-entraînement planifié, plusieurs data scientists |

**Mémoire** : « Cycle MLOps logiciel » (version, éval, drift, rollback) **oui** ; plateforme MLflow **non nécessaire** au périmètre restaurant.

---

## Nouveaux microservices

| État actuel | 5 services + gateway + RabbitMQ **existants** ; caisse/stations/IA lourde restent dans Next par bounded context |
| Pourquoi pas en découper plus | Risque régression prod, double vérité catalogue, délai soutenance |
| Quand découper | VPS + gateway HTTPS stable ; migration par domaine validée |

---

## Refonte UI / design system

| État | Identité Jannat, RTL, 4 langues, Admin riche |
| Pourquoi pas refonte | Aucun gain académique mesurable ; risque régression UX mobile QR |
| P2 acceptable | Corrections ciblées (contraste, modales) — voir tickets WCAG documentés |

---

## TSE / KassenSichV / DSFinV-K simulée

| Obligation réelle | Caisse légalement signée en Allemagne → **TSE certifiée BSI** (ex. Fiskaly, Swissbit Cloud) |
| Pourquoi pas simuler | **Interdit scientifiquement et juridiquement** : fausse conformité au jury |
| Ce que le PFE couvre | TVA 19/7 %, audit_logs, traçabilité, réconciliation DataOps |
| Suite projet | Voir `docs/integrations/FISKALY-TSE-NOTES.md` (intégration future, hors périmètre) |

---

## Synthèse une phrase pour la soutenance

> « J’ai privilégié la **traçabilité testée** (76 tests, SBOM, MLOps sur banc reproductible) plutôt que des brique-à-brac d’outils enterprise non démontrables en 20 minutes. »