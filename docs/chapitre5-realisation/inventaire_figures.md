# Inventaire Exhaustif des Figures — Chapitre 5 : Réalisation

> Tous les diagrammes sont fournis en **PNG haute résolution (2x)** et en **SVG vectoriel** dans `figures/` (préfixe `ch5_`), accompagnés de leurs **sources éditables PlantUML (`.puml`)** dans `sources_diagrammes/`. Tous partagent une charte graphique académique ESPRIT homogène.

| ID | Section | Type | Fichier PNG (`figures/`) | Source éditable (`sources_diagrammes/`) | Sujet modélisé |
|---|---|---|---|---|---|
| `FIG-5.01` | `5.1` | Architecture | `ch5_01_org_applicative.png` | `ch5_01_org_applicative.puml` | Organisation applicative en couches et séparation des responsabilités |
| `FIG-5.02` | `5.2` | Cas d'utilisation | `ch5_02_uc_client.png` | `ch5_02_uc_client.puml` | Portail public, menu multilingue et espace personnel client |
| `FIG-5.03` | `5.2` | Classes | `ch5_03_cl_client.png` | `ch5_03_cl_client.puml` | Catalogue multilingue, variantes, promotions, fidélité et avis |
| `FIG-5.04` | `5.2` | Séquence | `ch5_04_seq_auth_i18n.png` | `ch5_04_seq_auth_i18n.puml` | Inscription/authentification SSR et consultation multilingue (RTL) |
| `FIG-5.05` | `5.2` | Activité | `ch5_05_act_client.png` | `ch5_05_act_client.puml` | Parcours client sur le portail public |
| `FIG-5.06` | `5.3` | Cas d'utilisation | `ch5_06_uc_commande.png` | `ch5_06_uc_commande.puml` | Commande omnicanale (QR Table, Serveur, Comptoir) |
| `FIG-5.07` | `5.3` | Classes | `ch5_07_cl_commande.png` | `ch5_07_cl_commande.puml` | Commandes, lignes d'articles, produits, tables et sessions |
| `FIG-5.08` | `5.3` | Séquence | `ch5_08_seq_commande_qr.png` | `ch5_08_seq_commande_qr.puml` | Commande QR complète avec recalcul serveur et RPC atomique |
| `FIG-5.09` | `5.3` | Activité | `ch5_09_act_commande.png` | `ch5_09_act_commande.puml` | Validation et persistance transactionnelle d'une commande |
| `FIG-5.10` | `5.4` | Cas d'utilisation | `ch5_10_uc_salle.png` | `ch5_10_uc_salle.puml` | Espace Salle et Service (plan de salle, fusion, transfert, addition) |
| `FIG-5.11` | `5.4` | États-transitions | `ch5_11_stm_table.png` | `ch5_11_stm_table.puml` | Cycle de vie d'une table physique (`free` → `occupied` → `billing` → `needs_cleaning`) |
| `FIG-5.12` | `5.4` | Séquence | `ch5_12_seq_salle_fusion.png` | `ch5_12_seq_salle_fusion.puml` | Fusion/transfert de tables et déclenchement d'addition |
| `FIG-5.13` | `5.5` | Cas d'utilisation | `ch5_13_uc_kds.png` | `ch5_13_uc_kds.puml` | Production multi-stations KDS (Cuisine, Bar, Chicha) |
| `FIG-5.14` | `5.5` | Séquence | `ch5_14_seq_kds_refus.png` | `ch5_14_seq_kds_refus.puml` | Routage parallèle KDS, ticket bilingue FR/AR et refus/remplacement |
| `FIG-5.15` | `5.5` | États-transitions | `ch5_15_stm_kds_item.png` | `ch5_15_stm_kds_item.puml` | Cycle d'états d'un article KDS et gestion des refus |
| `FIG-5.16` | `5.6` | Cas d'utilisation | `ch5_16_uc_caisse.png` | `ch5_16_uc_caisse.puml` | Encaissement, caisse, crédits clients et gouvernance financière |
| `FIG-5.17` | `5.6`–`5.7` | Classes | `ch5_17_cl_finance.png` | `ch5_17_cl_finance.puml` | Factures, paiements, crédits, dépenses, clôtures et audit |
| `FIG-5.18` | `5.6` | Séquence | `ch5_18_seq_paiement_split.png` | `ch5_18_seq_paiement_split.puml` | Paiement fractionné idempotent, TVA centimes et audit SHA-256 |
| `FIG-5.19` | `5.6`–`5.7` | Activité | `ch5_19_act_finance_audit.png` | `ch5_19_act_finance_audit.puml` | Calcul fiscal, réconciliation paiement, synthèse financière et matrice DE |
| `FIG-5.20` | `5.8` | Cas d'utilisation | `ch5_20_uc_livraison.png` | `ch5_20_uc_livraison.puml` | Livraison en ligne et suivi géolocalisé |
| `FIG-5.21` | `5.8` | Séquence | `ch5_21_seq_livraison_stripe.png` | `ch5_21_seq_livraison_stripe.puml` | Paiement Stripe durci (rate-limit FIFO + webhook) et suivi GPS Leaflet |
| `FIG-5.22` | `5.9` | Cas d'utilisation | `ch5_22_uc_events.png` | `ch5_22_uc_events.puml` | Réservations de tables, billetterie événements et privatisations |
| `FIG-5.23` | `5.9` | Séquence | `ch5_23_seq_event_qr.png` | `ch5_23_seq_event_qr.puml` | Billetterie QR, liste d'attente FIFO et scan anti-double entrée |
| `FIG-5.24` | `5.10` | Séquence | `ch5_24_seq_admin_sync.png` | `ch5_24_seq_admin_sync.puml` | Administration catalogue, upload magic bytes et synchronisation `BroadcastChannel` |
| `FIG-5.25` | `5.11` | Classes | `ch5_25_cl_stocks.png` | `ch5_25_cl_stocks.puml` | Produits, recettes (`ProductIngredient`), ingrédients, mouvements et fournisseurs |
| `FIG-5.26` | `5.11` | Activité | `ch5_26_act_stocks.png` | `ch5_26_act_stocks.puml` | Cycle ventes → consommation → seuils critiques → réapprovisionnement validé |
| `FIG-5.27` | `5.12` | Séquence | `ch5_27_seq_ocr.png` | `ch5_27_seq_ocr.puml` | Numérisation intelligente OCR des factures fournisseurs et appariement |
| `FIG-5.28` | `5.13` | Architecture | `ch5_28_arch_bi.png` | `ch5_28_arch_bi.puml` | Moteur décisionnel BI Studio (8 sources → 5 KPI × 8 dim. × 10 graphiques) |
| `FIG-5.29` | `5.13` | Activité | `ch5_29_act_menu_eng.png` | `ch5_29_act_menu_eng.puml` | Segmentation Menu Engineering (Stars, Plowhorses, Puzzles, Dogs) et recommandation |
| `FIG-5.30` | `5.14` | Architecture | `ch5_30_arch_dataops.png` | `ch5_30_arch_dataops.puml` | Gouvernance DataOps : lignage 14 nœuds / 13 flux, qualité 4D et Feature Store |
| `FIG-5.31` | `5.15` | Pipeline ML | `ch5_31_arch_ml.png` | `ch5_31_arch_ml.puml` | Modèle prédictif Seasonal OLS Ridge v2.1, découpage 3-way et Rolling-Origin CV |
| `FIG-5.32` | `5.16` | Activité MLOps | `ch5_32_act_mlops.png` | `ch5_32_act_mlops.puml` | Cycle MLOps : sélection Champion/Rollback, dérive et export MLflow JSON |
| `FIG-5.33` | `5.17` | Architecture RAG | `ch5_33_arch_rag.png` | `ch5_33_arch_rag.puml` | Architecture différenciée Chatbot Client (RAG `pgvector`) vs Copilot Administrateur |
| `FIG-5.34` | `5.18` | Architecture | `ch5_34_arch_multiagent.png` | `ch5_34_arch_multiagent.puml` | Orchestration centralisée du Coordinateur et des 14 agents (8 `live` / 6 `poc`) |
| `FIG-5.35` | `5.19` | Séquence | `ch5_35_seq_agentops.png` | `ch5_35_seq_agentops.puml` | Gouvernance AgentOps v2.2 : garde entrée, Tool Registry `read_only` et blocage |
| `FIG-5.36` | `5.20` | Séquence | `ch5_36_seq_microservices.png` | `ch5_36_seq_microservices.puml` | Architecture microservices complémentaire : API Gateway, RabbitMQ, DLQ et `503` isolé |
| `FIG-5.37` | `5.21` | Sécurité | `ch5_37_arch_security.png` | `ch5_37_arch_security.puml` | Défense en profondeur : HTTP, Auth SSR, RBAC 8 rôles, Hardening et RLS |
| `FIG-5.38` | `5.22`–`5.23` | Architecture | `ch5_38_arch_devops.png` | `ch5_38_arch_devops.puml` | Chaîne DevOps/DevSecOps et séparation production active vs configurations prêtes |
