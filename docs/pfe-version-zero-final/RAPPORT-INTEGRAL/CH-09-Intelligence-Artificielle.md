# Chapitre 9 — Intelligence artificielle, Machine Learning et agents

## 9.1 Typologie dans ce projet

| Catégorie | Réalisation |
|-----------|-------------|
| Machine Learning classique | Prévision OLS saisonnier `[C]` |
| Business Intelligence | Hors IA — chapitre 8 |
| IA générative | Chatbot, routes `/api/ai/*`, LLM externe |
| Automatisation déterministe | DataOps, recommendChartType, règles anomalies |
| RAG | pgvector, `match_client_memory` SQL |

## 9.2 AgentOps

Les garde-fous (`agentops.ts`) sont la contribution **ingénierie** majeure : registry d'outils en lecture seule, filtrage d'entrée, validation de sortie, journalisation coût/latence. Présenter les agents comme **consommateurs encadrés** des données ERP, non comme décideurs financiers autonomes.

[FIGURE 9.1 — `architecture-multi-agents.mmd`]

## 9.3 Volume des routes IA

Le dépôt contient de nombreuses pages admin IA (exploration). Au mémoire : **sélectionner trois cas** (ex. chatbot client, coordinateur admin, recommandations) et renvoyer le reste en annexe — éviter l'impression de dispersion.

## 9.4 Évaluation

Tests AgentOps `[D]` six scénarios. Pas de métrique F1 inventée sur données réelles.