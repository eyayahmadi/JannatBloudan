# 19 — Catalogue Exhaustif des Diagrammes Éditables (89 Diagrammes)

> **Règle de rendu & outils locaux** : sur le poste Windows d'audit, seul `java.exe` est présent ; les binaires `plantuml`, `dot` (Graphviz) et `mmdc` (Mermaid CLI) ne sont **pas installés localement**. Tous les **89 diagrammes** sont donc livrés en **sources éditables propres et vérifiées** (`.puml` PlantUML pour les diagrammes UML formels et `.mmd` Mermaid pour les architectures, ERD, BPMN et pipelines), directement rendables via PlantUML Server / IntelliJ / VS Code / `mermaid.live` pour export SVG/PNG haute définition dans le mémoire final.

---

## 1. Inventaire Complet des 89 Diagrammes

| # | Identifiant | Catégorie | Format | Titre / Légende Académique | Fichier Source | Statut Validation |
|---:|---|---|---|---|---|---|
| 1 | `UML-ACT-01-processus-complexes` | UML Formel (PlantUML) | PlantUML (.puml) | Diagramme d'Activité UML — Pipeline MLOps Prévision des Ventes v2.1 (Split 3-Way, Rolling CV & Champion/Rollback) | `diagrammes/uml/UML-ACT-01-processus-complexes.puml` (31 lig.) | Validé (code source vérifié) |
| 2 | `UML-CL-01-conceptuel-global` | UML Formel (PlantUML) | PlantUML (.puml) | Diagramme de Classes Conceptuel Global — Jannat Bloudan SI (Multiplicités SQL vérifiées) | `diagrammes/uml/UML-CL-01-conceptuel-global.puml` (156 lig.) | Validé (code source vérifié) |
| 3 | `UML-CL-02-catalogue-commandes-kds` | UML Formel (PlantUML) | PlantUML (.puml) | Diagramme de Classes Détaillé — Utilisateurs, Catalogue, Tables, Commandes, KDS & Livraison | `diagrammes/uml/UML-CL-02-catalogue-commandes-kds.puml` (124 lig.) | Validé (code source vérifié) |
| 4 | `UML-CL-03-finance-caisse-achats-events` | UML Formel (PlantUML) | PlantUML (.puml) | Diagramme de Classes Détaillé — Caisse, Finance, Crédits, Stocks, OCR Fournisseurs & Événements | `diagrammes/uml/UML-CL-03-finance-caisse-achats-events.puml` (130 lig.) | Validé (code source vérifié) |
| 5 | `UML-CL-04-bi-dataops-mlops-ia` | UML Formel (PlantUML) | PlantUML (.puml) | Diagramme de Classes Logiciel (TypeScript) — BI Studio, DataOps, MLOps & AgentOps | `diagrammes/uml/UML-CL-04-bi-dataops-mlops-ia.puml` (93 lig.) | Validé (code source vérifié) |
| 6 | `UML-CMP-DEP-01-composants-deploiement` | UML Formel (PlantUML) | PlantUML (.puml) | Diagramme de Composants & Déploiement — Production (Vercel/Supabase) vs Microservices (Docker/Render) | `diagrammes/uml/UML-CMP-DEP-01-composants-deploiement.puml` (67 lig.) | Validé (code source vérifié) |
| 7 | `UML-DSO-01-auth-sync-catalogue` | UML Formel (PlantUML) | PlantUML (.puml) | Diagramme de Séquence Objet (DSO) — Authentification RBAC & Synchronisation Temps Réel Catalogue | `diagrammes/uml/UML-DSO-01-auth-sync-catalogue.puml` (48 lig.) | Validé (code source vérifié) |
| 8 | `UML-DSO-02-commande-qr-kds-ticket` | UML Formel (PlantUML) | PlantUML (.puml) | Diagramme de Séquence Objet (DSO) — Commande QR -> RPC Atomique -> KDS 3 Stations -> Ticket Bilingue | `diagrammes/uml/UML-DSO-02-commande-qr-kds-ticket.puml` (46 lig.) | Validé (code source vérifié) |
| 9 | `UML-DSO-03-caisse-split-tva-audit` | UML Formel (PlantUML) | PlantUML (.puml) | Diagramme de Séquence Objet (DSO) — Encaissement Fractionné Idempotent, TVA Centimes & Audit SHA-256 | `diagrammes/uml/UML-DSO-03-caisse-split-tva-audit.puml` (51 lig.) | Validé (code source vérifié) |
| 10 | `UML-DSO-04-livraison-ocr-events` | UML Formel (PlantUML) | PlantUML (.puml) | Diagramme de Séquence Objet (DSO) — Livraison Stripe/GPS, OCR Facture Fournisseur & Scan Billet | `diagrammes/uml/UML-DSO-04-livraison-ocr-events.puml` (40 lig.) | Validé (code source vérifié) |
| 11 | `UML-DSO-05-bi-dataops-mlops-multiagent` | UML Formel (PlantUML) | PlantUML (.puml) | Diagramme de Séquence Objet (DSO) — Chaîne Décisionnelle (DataOps -> BI -> MLOps -> Multi-Agents/AgentOps) | `diagrammes/uml/UML-DSO-05-bi-dataops-mlops-multiagent.puml` (48 lig.) | Validé (code source vérifié) |
| 12 | `UML-DSO-06-microservices-rabbitmq-fault` | UML Formel (PlantUML) | PlantUML (.puml) | Diagramme de Séquence Objet (DSO) — Microservices Fastify, RabbitMQ (DLQ) & Isolation de Panne 503 | `diagrammes/uml/UML-DSO-06-microservices-rabbitmq-fault.puml` (34 lig.) | Validé (code source vérifié) |
| 13 | `UML-DSS-01-scenarios-cles` | UML Formel (PlantUML) | PlantUML (.puml) | Diagramme de Séquence Système (DSS) — Flux Boutique bout-en-bout (QR -> KDS -> Caisse -> BI) | `diagrammes/uml/UML-DSS-01-scenarios-cles.puml` (27 lig.) | Validé (code source vérifié) |
| 14 | `UML-STM-01-etats-transitions` | UML Formel (PlantUML) | PlantUML (.puml) | Diagrammes d'États-Transitions Réels — Entités Clés (Extraits SQL CHECK & Code TypeScript) | `diagrammes/uml/UML-STM-01-etats-transitions.puml` (51 lig.) | Validé (code source vérifié) |
| 15 | `UML-UC-01-global` | UML Formel (PlantUML) | PlantUML (.puml) | Diagramme de Cas d'Utilisation Global — Système d'Information Jannat Bloudan | `diagrammes/uml/UML-UC-01-global.puml` (74 lig.) | Validé (code source vérifié) |
| 16 | `UML-UC-02-client-qr-livraison` | UML Formel (PlantUML) | PlantUML (.puml) | Cas d'Utilisation Détaillé — Parcours Client (Public, QR Table, Livraison, Réservations & IA) | `diagrammes/uml/UML-UC-02-client-qr-livraison.puml` (49 lig.) | Validé (code source vérifié) |
| 17 | `UML-UC-03-salle-kds-caisse` | UML Formel (PlantUML) | PlantUML (.puml) | Cas d'Utilisation Détaillé — Exploitation Salle, KDS 3 Stations, Caisse & Livraison | `diagrammes/uml/UML-UC-03-salle-kds-caisse.puml` (58 lig.) | Validé (code source vérifié) |
| 18 | `UML-UC-04-admin-bi-dataops-mlops-ia` | UML Formel (PlantUML) | PlantUML (.puml) | Cas d'Utilisation Détaillé — Administration, BI Studio, DataOps, MLOps & IA Multi-Agents | `diagrammes/uml/UML-UC-04-admin-bi-dataops-mlops-ia.puml` (51 lig.) | Validé (code source vérifié) |
| 19 | `activity-cloture-caisse` | UML Formel (PlantUML) | PlantUML (.puml) | ACT-CLOSE-001 — Clôture caisse (simplifié) | `diagrammes/uml/activity-cloture-caisse.puml` (16 lig.) | Validé (code source vérifié) |
| 20 | `class-catalogue-commande` | UML Formel (PlantUML) | PlantUML (.puml) | CLS-CAT-ORD-001 — Modèle conceptuel catalogue & commande (extrait vérifié) | `diagrammes/uml/class-catalogue-commande.puml` (54 lig.) | Validé (code source vérifié) |
| 21 | `class-finance-caisse` | UML Formel (PlantUML) | PlantUML (.puml) | CLS-FIN-001 — Concepts financiers (implémentation) | `diagrammes/uml/class-finance-caisse.puml` (29 lig.) | Validé (code source vérifié) |
| 22 | `component-deployment-001` | UML Formel (PlantUML) | PlantUML (.puml) | CMP-DEP-001 — Déploiement (production vs local option) | `diagrammes/uml/component-deployment-001.puml` (25 lig.) | Validé (code source vérifié) |
| 23 | `seq-auth-001` | UML Formel (PlantUML) | PlantUML (.puml) | SEQ-AUTH-001 — Session staff + accès route protégée | `diagrammes/uml/seq-auth-001.puml` (22 lig.) | Validé (code source vérifié) |
| 24 | `seq-caisse-paiement-001` | UML Formel (PlantUML) | PlantUML (.puml) | SEQ-PAY-001 — Paiement caisse + TVA | `diagrammes/uml/seq-caisse-paiement-001.puml` (20 lig.) | Validé (code source vérifié) |
| 25 | `seq-commande-qr-001` | UML Formel (PlantUML) | PlantUML (.puml) | SEQ-QR-001 — Commande QR table (preuve : app/api/orders/qr, RPC SQL) | `diagrammes/uml/seq-commande-qr-001.puml` (21 lig.) | Validé (code source vérifié) |
| 26 | `seq-station-advance-001` | UML Formel (PlantUML) | PlantUML (.puml) | SEQ-KDS-001 — Avancement statut article station | `diagrammes/uml/seq-station-advance-001.puml` (18 lig.) | Validé (code source vérifié) |
| 27 | `sequence-commande-qr-paiement` | UML Formel (PlantUML) | Mermaid (.mmd) | sequence commande qr paiement | `diagrammes/uml/sequence-commande-qr-paiement.mmd` (25 lig.) | Validé (code source vérifié) |
| 28 | `state-order-item-001` | UML Formel (PlantUML) | PlantUML (.puml) | STM-ITEM-001 — États article commande (station_status) | `diagrammes/uml/state-order-item-001.puml` (24 lig.) | Validé (code source vérifié) |
| 29 | `state-order-item` | UML Formel (PlantUML) | Mermaid (.mmd) | state order item | `diagrammes/uml/state-order-item.mmd` (11 lig.) | Validé (code source vérifié) |
| 30 | `use-case-acteur-admin` | UML Formel (PlantUML) | Mermaid (.mmd) | use case acteur admin | `diagrammes/uml/use-case-acteur-admin.mmd` (10 lig.) | Validé (code source vérifié) |
| 31 | `use-case-acteur-caisse` | UML Formel (PlantUML) | PlantUML (.puml) | UC-CAISSIER-001 — Espace caissier | `diagrammes/uml/use-case-acteur-caisse.puml` (25 lig.) | Validé (code source vérifié) |
| 32 | `use-case-bi-ia` | UML Formel (PlantUML) | PlantUML (.puml) | UC-BI-IA-001 — Décisionnel et assistants (ADMIN) | `diagrammes/uml/use-case-bi-ia.puml` (20 lig.) | Validé (code source vérifié) |
| 33 | `use-case-domaine-finance` | UML Formel (PlantUML) | Mermaid (.mmd) | use case domaine finance | `diagrammes/uml/use-case-domaine-finance.mmd` (8 lig.) | Validé (code source vérifié) |
| 34 | `use-case-global` | UML Formel (PlantUML) | Mermaid (.mmd) | use case global | `diagrammes/uml/use-case-global.mmd` (41 lig.) | Validé (code source vérifié) |
| 35 | `use-case-global` | UML Formel (PlantUML) | PlantUML (.puml) | UC-GLOBAL-001 — Système ERP restaurant Jannat Bloudan (vue globale) | `diagrammes/uml/use-case-global.puml` (37 lig.) | Validé (code source vérifié) |
| 36 | `ARCH-01-metier` | Architecture Système (Mermaid) | Mermaid (.mmd) | ARCH 01 metier | `diagrammes/architecture/ARCH-01-metier.mmd` (29 lig.) | Validé (code source vérifié) |
| 37 | `ARCH-02-fonctionnelle` | Architecture Système (Mermaid) | Mermaid (.mmd) | ARCH 02 fonctionnelle | `diagrammes/architecture/ARCH-02-fonctionnelle.mmd` (30 lig.) | Validé (code source vérifié) |
| 38 | `ARCH-03-logique` | Architecture Système (Mermaid) | Mermaid (.mmd) | ARCH 03 logique | `diagrammes/architecture/ARCH-03-logique.mmd` (16 lig.) | Validé (code source vérifié) |
| 39 | `ARCH-04-applicative` | Architecture Système (Mermaid) | Mermaid (.mmd) | ARCH 04 applicative | `diagrammes/architecture/ARCH-04-applicative.mmd` (27 lig.) | Validé (code source vérifié) |
| 40 | `ARCH-05-frontend` | Architecture Système (Mermaid) | Mermaid (.mmd) | ARCH 05 frontend | `diagrammes/architecture/ARCH-05-frontend.mmd` (17 lig.) | Validé (code source vérifié) |
| 41 | `ARCH-06-backend` | Architecture Système (Mermaid) | Mermaid (.mmd) | ARCH 06 backend | `diagrammes/architecture/ARCH-06-backend.mmd` (18 lig.) | Validé (code source vérifié) |
| 42 | `ARCH-07-microservices` | Architecture Système (Mermaid) | Mermaid (.mmd) | ARCH 07 microservices | `diagrammes/architecture/ARCH-07-microservices.mmd` (23 lig.) | Validé (code source vérifié) |
| 43 | `ARCH-08-donnees` | Architecture Système (Mermaid) | Mermaid (.mmd) | ARCH 08 donnees | `diagrammes/architecture/ARCH-08-donnees.mmd` (26 lig.) | Validé (code source vérifié) |
| 44 | `ARCH-09-decisionnelle` | Architecture Système (Mermaid) | Mermaid (.mmd) | ARCH 09 decisionnelle | `diagrammes/architecture/ARCH-09-decisionnelle.mmd` (21 lig.) | Validé (code source vérifié) |
| 45 | `ARCH-10-intelligente` | Architecture Système (Mermaid) | Mermaid (.mmd) | ARCH 10 intelligente | `diagrammes/architecture/ARCH-10-intelligente.mmd` (29 lig.) | Validé (code source vérifié) |
| 46 | `ARCH-11-securite` | Architecture Système (Mermaid) | Mermaid (.mmd) | ARCH 11 securite | `diagrammes/architecture/ARCH-11-securite.mmd` (26 lig.) | Validé (code source vérifié) |
| 47 | `ARCH-12-physique-deploiement` | Architecture Système (Mermaid) | Mermaid (.mmd) | ARCH 12 physique deploiement | `diagrammes/architecture/ARCH-12-physique-deploiement.mmd` (24 lig.) | Validé (code source vérifié) |
| 48 | `ARCH-13-devops-devsecops` | Architecture Système (Mermaid) | Mermaid (.mmd) | ARCH 13 devops devsecops | `diagrammes/architecture/ARCH-13-devops-devsecops.mmd` (13 lig.) | Validé (code source vérifié) |
| 49 | `architecture-bi` | Architecture Système (Mermaid) | Mermaid (.mmd) | architecture bi | `diagrammes/architecture/architecture-bi.mmd` (10 lig.) | Validé (code source vérifié) |
| 50 | `architecture-multi-agents` | Architecture Système (Mermaid) | Mermaid (.mmd) | architecture multi agents | `diagrammes/architecture/architecture-multi-agents.mmd` (11 lig.) | Validé (code source vérifié) |
| 51 | `bpmn-asis-hypothese` | Architecture Système (Mermaid) | Mermaid (.mmd) | bpmn asis hypothese | `diagrammes/architecture/bpmn-asis-hypothese.mmd` (10 lig.) | Validé (code source vérifié) |
| 52 | `bpmn-tobe-commande` | Architecture Système (Mermaid) | Mermaid (.mmd) | bpmn tobe commande | `diagrammes/architecture/bpmn-tobe-commande.mmd` (15 lig.) | Validé (code source vérifié) |
| 53 | `components-nextjs` | Architecture Système (Mermaid) | Mermaid (.mmd) | components nextjs | `diagrammes/architecture/components-nextjs.mmd` (17 lig.) | Validé (code source vérifié) |
| 54 | `deployment` | Architecture Système (Mermaid) | Mermaid (.mmd) | deployment | `diagrammes/architecture/deployment.mmd` (43 lig.) | Validé (code source vérifié) |
| 55 | `mcd-erp-core` | Architecture Système (Mermaid) | Mermaid (.mmd) | mcd erp core | `diagrammes/architecture/mcd-erp-core.mmd` (45 lig.) | Validé (code source vérifié) |
| 56 | `pipeline-dataops` | Architecture Système (Mermaid) | Mermaid (.mmd) | pipeline dataops | `diagrammes/architecture/pipeline-dataops.mmd` (30 lig.) | Validé (code source vérifié) |
| 57 | `pipeline-devops-devsecops` | Architecture Système (Mermaid) | Mermaid (.mmd) | pipeline devops devsecops | `diagrammes/architecture/pipeline-devops-devsecops.mmd` (11 lig.) | Validé (code source vérifié) |
| 58 | `pipeline-mlops` | Architecture Système (Mermaid) | Mermaid (.mmd) | pipeline mlops | `diagrammes/architecture/pipeline-mlops.mmd` (16 lig.) | Validé (code source vérifié) |
| 59 | `rabbitmq-flux` | Architecture Système (Mermaid) | Mermaid (.mmd) | rabbitmq flux | `diagrammes/architecture/rabbitmq-flux.mmd` (7 lig.) | Validé (code source vérifié) |
| 60 | `sequence-commande-qr-paiement` | Architecture Système (Mermaid) | Mermaid (.mmd) | sequence commande qr paiement | `diagrammes/architecture/sequence-commande-qr-paiement.mmd` (25 lig.) | Validé (code source vérifié) |
| 61 | `state-order-item` | Architecture Système (Mermaid) | Mermaid (.mmd) | state order item | `diagrammes/architecture/state-order-item.mmd` (11 lig.) | Validé (code source vérifié) |
| 62 | `use-case-acteur-admin` | Architecture Système (Mermaid) | Mermaid (.mmd) | use case acteur admin | `diagrammes/architecture/use-case-acteur-admin.mmd` (10 lig.) | Validé (code source vérifié) |
| 63 | `use-case-domaine-finance` | Architecture Système (Mermaid) | Mermaid (.mmd) | use case domaine finance | `diagrammes/architecture/use-case-domaine-finance.mmd` (8 lig.) | Validé (code source vérifié) |
| 64 | `use-case-global` | Architecture Système (Mermaid) | Mermaid (.mmd) | use case global | `diagrammes/architecture/use-case-global.mmd` (41 lig.) | Validé (code source vérifié) |
| 65 | `DB-01-mcd-global` | Modélisation Données MCD/ERD (Mermaid) | Mermaid (.mmd) | DB 01 mcd global | `diagrammes/database/DB-01-mcd-global.mmd` (18 lig.) | Validé (code source vérifié) |
| 66 | `DB-02-erd-catalogue-commandes-kds` | Modélisation Données MCD/ERD (Mermaid) | Mermaid (.mmd) | DB 02 erd catalogue commandes kds | `diagrammes/database/DB-02-erd-catalogue-commandes-kds.mmd` (65 lig.) | Validé (code source vérifié) |
| 67 | `DB-03-erd-caisse-finance-achats-events` | Modélisation Données MCD/ERD (Mermaid) | Mermaid (.mmd) | DB 03 erd caisse finance achats events | `diagrammes/database/DB-03-erd-caisse-finance-achats-events.mmd` (74 lig.) | Validé (code source vérifié) |
| 68 | `DB-04-erd-bi-ia-rag-audit` | Modélisation Données MCD/ERD (Mermaid) | Mermaid (.mmd) | DB 04 erd bi ia rag audit | `diagrammes/database/DB-04-erd-bi-ia-rag-audit.mmd` (45 lig.) | Validé (code source vérifié) |
| 69 | `mcd-erp-core` | Modélisation Données MCD/ERD (Mermaid) | Mermaid (.mmd) | mcd erp core | `diagrammes/database/mcd-erp-core.mmd` (45 lig.) | Validé (code source vérifié) |
| 70 | `mpd-notes.md` | Modélisation Données MCD/ERD (Mermaid) | Mermaid (.mmd) | mpd notes.md | `diagrammes/database/mpd-notes.md` (32 lig.) | Validé (code source vérifié) |
| 71 | `BPMN-01-as-is-vs-to-be-commande-service` | Processus Métier BPMN (Mermaid) | Mermaid (.mmd) | BPMN 01 as is vs to be commande service | `diagrammes/bpmn/BPMN-01-as-is-vs-to-be-commande-service.mmd` (19 lig.) | Validé (code source vérifié) |
| 72 | `BPMN-02-to-be-caisse-cloture-reconciliation` | Processus Métier BPMN (Mermaid) | Mermaid (.mmd) | BPMN 02 to be caisse cloture reconciliation | `diagrammes/bpmn/BPMN-02-to-be-caisse-cloture-reconciliation.mmd` (19 lig.) | Validé (code source vérifié) |
| 73 | `BPMN-03-to-be-decisionnel-bi-mlops-agents` | Processus Métier BPMN (Mermaid) | Mermaid (.mmd) | BPMN 03 to be decisionnel bi mlops agents | `diagrammes/bpmn/BPMN-03-to-be-decisionnel-bi-mlops-agents.mmd` (20 lig.) | Validé (code source vérifié) |
| 74 | `bpmn-asis-hypothese` | Processus Métier BPMN (Mermaid) | Mermaid (.mmd) | bpmn asis hypothese | `diagrammes/bpmn/bpmn-asis-hypothese.mmd` (10 lig.) | Validé (code source vérifié) |
| 75 | `bpmn-tobe-commande` | Processus Métier BPMN (Mermaid) | Mermaid (.mmd) | bpmn tobe commande | `diagrammes/bpmn/bpmn-tobe-commande.mmd` (15 lig.) | Validé (code source vérifié) |
| 76 | `FIN-01-tva-centimes-split-audit` | Ingénierie Financière (Mermaid) | Mermaid (.mmd) | FIN 01 tva centimes split audit | `diagrammes/finance/FIN-01-tva-centimes-split-audit.mmd` (14 lig.) | Validé (code source vérifié) |
| 77 | `FIN-02-reconciliation-derive-cumulee` | Ingénierie Financière (Mermaid) | Mermaid (.mmd) | FIN 02 reconciliation derive cumulee | `diagrammes/finance/FIN-02-reconciliation-derive-cumulee.mmd` (19 lig.) | Validé (code source vérifié) |
| 78 | `tva-decomposition` | Ingénierie Financière (Mermaid) | Mermaid (.mmd) | tva decomposition | `diagrammes/finance/tva-decomposition.mmd` (5 lig.) | Validé (code source vérifié) |
| 79 | `BI-01-dataops-lignage-14-noeuds` | DataOps & Business Intelligence (Mermaid) | Mermaid (.mmd) | BI 01 dataops lignage 14 noeuds | `diagrammes/data-bi/BI-01-dataops-lignage-14-noeuds.mmd` (31 lig.) | Validé (code source vérifié) |
| 80 | `BI-02-bi-studio-bcg-nlg` | DataOps & Business Intelligence (Mermaid) | Mermaid (.mmd) | BI 02 bi studio bcg nlg | `diagrammes/data-bi/BI-02-bi-studio-bcg-nlg.mmd` (14 lig.) | Validé (code source vérifié) |
| 81 | `architecture-bi` | DataOps & Business Intelligence (Mermaid) | Mermaid (.mmd) | architecture bi | `diagrammes/data-bi/architecture-bi.mmd` (10 lig.) | Validé (code source vérifié) |
| 82 | `pipeline-dataops` | DataOps & Business Intelligence (Mermaid) | Mermaid (.mmd) | pipeline dataops | `diagrammes/data-bi/pipeline-dataops.mmd` (30 lig.) | Validé (code source vérifié) |
| 83 | `AI-01-multi-agent-orchestrator-14` | IA Multi-Agents & MLOps (Mermaid) | Mermaid (.mmd) | AI 01 multi agent orchestrator 14 | `diagrammes/ai-mlops/AI-01-multi-agent-orchestrator-14.mmd` (24 lig.) | Validé (code source vérifié) |
| 84 | `ML-01-seasonal-ols-3way-rolling-cv` | IA Multi-Agents & MLOps (Mermaid) | Mermaid (.mmd) | ML 01 seasonal ols 3way rolling cv | `diagrammes/ai-mlops/ML-01-seasonal-ols-3way-rolling-cv.mmd` (21 lig.) | Validé (code source vérifié) |
| 85 | `architecture-multi-agents` | IA Multi-Agents & MLOps (Mermaid) | Mermaid (.mmd) | architecture multi agents | `diagrammes/ai-mlops/architecture-multi-agents.mmd` (11 lig.) | Validé (code source vérifié) |
| 86 | `pipeline-mlops` | IA Multi-Agents & MLOps (Mermaid) | Mermaid (.mmd) | pipeline mlops | `diagrammes/ai-mlops/pipeline-mlops.mmd` (16 lig.) | Validé (code source vérifié) |
| 87 | `OPS-01-cicd-jenkins-github-gates` | DevOps CI/CD & Sécurité (Mermaid) | Mermaid (.mmd) | OPS 01 cicd jenkins github gates | `diagrammes/devops-security/OPS-01-cicd-jenkins-github-gates.mmd` (11 lig.) | Validé (code source vérifié) |
| 88 | `SEC-01-rbac-rls-trust-boundaries` | DevOps CI/CD & Sécurité (Mermaid) | Mermaid (.mmd) | SEC 01 rbac rls trust boundaries | `diagrammes/devops-security/SEC-01-rbac-rls-trust-boundaries.mmd` (14 lig.) | Validé (code source vérifié) |
| 89 | `pipeline-devops-devsecops` | DevOps CI/CD & Sécurité (Mermaid) | Mermaid (.mmd) | pipeline devops devsecops | `diagrammes/devops-security/pipeline-devops-devsecops.mmd` (11 lig.) | Validé (code source vérifié) |

---

## 2. Correspondance Diagrammes ↔ Fichiers du Dépôt

- **UML Cas d'utilisation (`UML-UC-01..04`)** : `lib/auth/roles.ts`, `lib/auth/admin-api.ts`, `app/**/page.tsx`, `app/api/**/route.ts`.
- **UML Classes (`UML-CL-01..04`)** : `supabase/**/*.sql`, `scripts/*.sql`, `lib/bi/bi-engine.ts`, `lib/dataops/lineage.ts`, `lib/ml/sales-forecast-model.ts`, `lib/ai/agentops.ts`.
- **UML Séquences DSS & DSO (`UML-DSS-01`, `UML-DSO-01..06`)** : `lib/realtime/bus.ts`, `lib/orders/create-table-order.ts`, `lib/print/kitchen-ticket.ts`, `lib/caisse/process-payment.ts`, `lib/caisse/audit.ts`, `app/api/payments/stripe/route.ts`, `app/api/chatbot/route.ts`, `services/*/src/*`.
- **UML Activité & États-Transitions (`UML-ACT-01`, `UML-STM-01`)** : `lib/ml/sales-forecast-model.ts`, `lib/table-lifecycle.ts`, contraintes `CHECK` des migrations SQL.
- **UML Composants & Déploiement + 13 Architectures (`UML-CMP-DEP-01`, `ARCH-01..13`)** : `next.config.mjs`, `docker-compose.yml`, `Jenkinsfile`, `.github/workflows/ci-cd.yml`, `render.yaml`, `services/*`.
- **Données MCD/ERD (`DB-01..04`)** : `preuves/sql-schema-inventory.json` (114 tables, 212 FKs).
- **BPMN AS-IS / TO-BE (`BPMN-01..03`)** : AS-IS basé sur les faits déclarés par l'étudiante (Excel/WhatsApp/papier) ; TO-BE 100 % aligné sur le code implémenté.
