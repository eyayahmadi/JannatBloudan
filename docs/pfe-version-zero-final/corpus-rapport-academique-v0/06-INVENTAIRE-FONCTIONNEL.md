# Inventaire fonctionnel exhaustif (identifiants FUNC-*)

Format : **ID** | **Nom** | **Objectif métier** | **Acteurs** | **Description / preuve**

Les entrées sont dérivées du code ; les numéros secondaires peuvent être regroupés au mémoire.

---

## A. Espace client & site public

| ID | Nom | Objectif | Acteurs | Description |
|----|-----|----------|---------|-------------|
| FUNC-A01 | Page d'accueil restaurant | Présentation, conversion | Client | `app/page.tsx`, promos `PromoBanner` |
| FUNC-A02 | Menu digital public | Consultation carte FR/EN/DE/AR | Client | `/menu`, `GET /api/menu` |
| FUNC-A03 | Recherche & filtres menu | Trouver un produit | Client | `filter-menu-client.ts`, UI menu |
| FUNC-A04 | Fiche produit & options | Personnaliser commande | Client | modificateurs, variants admin/catalog |
| FUNC-A05 | Menu QR par table | Commande autonome table | Client | `/table/[id]/menu` |
| FUNC-A06 | Panier QR | Agréger lignes avant envoi | Client | cart-line, sheet locks mobile |
| FUNC-A07 | Suivi commande table | Statut temps réel | Client | `useRealtimeOrders`, bill page |
| FUNC-A08 | Demande d'aide table | Service humain | Client | `table-alerts`, `service-requests.ts` |
| FUNC-A09 | Demande de paiement table | Déclencher encaissement | Client | `api/caisse/request-payment` |
| FUNC-A10 | Réservation en ligne | Planifier visite | Client | `/reservation`, `api/reservations` |
| FUNC-A11 | Mes réservations | Historique client | Client | `/reservation/my-reservations` |
| FUNC-A12 | Événements publics | Participation, billetterie | Client | `/events`, tickets API |
| FUNC-A13 | Livraison | Commande à domicile | Client, livreur | `/delivery/*`, tracking Leaflet |
| FUNC-A14 | Compte client | Profil, historique | Client | `/account/*`, fidélité |
| FUNC-A15 | Chatbot assistance | FAQ, orientation | Client | `POST /api/chatbot` + AgentOps |
| FUNC-A16 | Auth inscription / login | Accès sécurisé | Tous | Supabase Auth, rôle CLIENT par défaut |
| FUNC-A17 | Traduction page dynamique | Accessibilité linguistique | Client | `api/translate-page` |
| FUNC-A18 | Paiement Stripe en ligne | Encaissement carte | Client | `api/payments/stripe` + hardening |

---

## B. Serveur & salle

| ID | Nom | Objectif | Acteurs | Description |
|----|-----|----------|---------|-------------|
| FUNC-B01 | Plan de salle serveur | Vision tables occupées | Serveur | `ServerFloorPlan.tsx` |
| FUNC-B02 | Prise commande table | Saisie au poste client | Serveur | `/server/[tableId]` |
| FUNC-B03 | Menu serveur par catégorie | Rapidité saisie | Serveur | menu staff providers |
| FUNC-B04 | Walk-in sans table | Commande comptoir | Serveur | `/server/walk-in` |
| FUNC-B05 | Transfert de table | Réaffecter couvert | Serveur | `transferTableNumber` store |
| FUNC-B06 | Annulation ligne / motif | Correction avant cuisine | Serveur | cancel item APIs |
| FUNC-B07 | Split bill (dialogue) | Partage note | Serveur | `SplitBillDialog.tsx` |
| FUNC-B08 | Notifications workflow | Alertes préparation | Serveur | `useWorkflowNotifications` |

---

## C. Stations (KDS) — cuisine, bar, chicha

| ID | Nom | Objectif | Acteurs | Description |
|----|-----|----------|---------|-------------|
| FUNC-C01 | Board station unifié | File d'attente par poste | KITCHEN/BAR/SHISHA | `StationBoard.tsx` |
| FUNC-C02 | Acceptation article | Engagement préparation | Staff station | `stations/items/accept` |
| FUNC-C03 | Avancement statut | Préparé / prêt | Staff | `advance` |
| FUNC-C04 | Refus avec motif | Qualité / rupture | Staff | `refuse`, codes `refusal-reasons` |
| FUNC-C05 | Remplacement article | Proposer alternative | Staff | `replace` |
| FUNC-C06 | Refus bulk | Charge pic | Staff | `refuse-bulk` |
| FUNC-C07 | Impression ticket | Ticket physique | Staff | `print-ticket`, `kitchen-ticket.ts` |
| FUNC-C08 | Disponibilité station | Pause / surcharge | Admin, staff | `stations/availability` |
| FUNC-C09 | Groupement board KDS | Lisibilité | Staff | `kds-board-groups.ts` |
| FUNC-C10 | Sync polling live orders | Fraîcheur sans refresh | Staff | `orders/live`, store |

---

## D. POS & caisse

| ID | Nom | Objectif | Acteurs | Description |
|----|-----|----------|---------|-------------|
| FUNC-D01 | POS vente directe | Encaissement rapide | Caissier | `/pos` |
| FUNC-D02 | POS tables | Vue payments tables | Caissier | `/pos/tables` |
| FUNC-D03 | Dashboard caisse | KPI session | Caissier | `/caisse`, `caisse/dashboard` |
| FUNC-D04 | Paiement mixte | Cash/carte/Stripe | Caissier | `process-payment.ts` |
| FUNC-D05 | Paiement groupé tables | Fermeture multiple | Caissier | `batch-pay` |
| FUNC-D06 | Fermeture table | Cycle de vie table | Caissier | `close-table` |
| FUNC-D07 | Fusion / transfert tables | Gestion erreur placement | Caissier | `merge-tables`, `transfer-table` |
| FUNC-D08 | Facturation hospitalité | Notes spéciales DE | Caissier | `invoice-hospitality` |
| FUNC-D09 | Offres promotionnelles | Application remises | Caissier | `invoice-apply-offer`, `offer-math.ts` |
| FUNC-D10 | Annulation facture / ligne | Conformité & audit | Caissier | `cancel-invoice`, `invoice-items/cancel` |
| FUNC-D11 | Clôture de caisse | Fin de journée | Caissier | `caisse/closing` |
| FUNC-D12 | Sorties de caisse | Dépenses caisse | Admin, caissier | sorties, annuler sortie |
| FUNC-D13 | Revenus externes | Entrées hors ticket | Admin | `external-income` |
| FUNC-D14 | Crédit client | Compte ouvert | Caissier | `credit/*` |
| FUNC-D15 | Relances crédit | Recouvrement | Admin | `credit/remind` |
| FUNC-D16 | Export caisse | Comptabilité | Admin | `caisse/export` |
| FUNC-D17 | Rapports caisse | Pilotage | Admin | `caisse/reports` |
| FUNC-D18 | Vérification paiement en ligne | Cohérence Stripe | Système | `verify-online-payment` |
| FUNC-D19 | TVA 19/7 % | Conformité fiscale | Système | `calculate-tax.ts`, `test:tax` |
| FUNC-D20 | Audit trail paiements | Anti-fraude | Système | `caisse/audit.ts` SHA-256 |

---

## E. Administration & catalogue

| ID | Nom | Objectif | Acteurs | Description |
|----|-----|----------|---------|-------------|
| FUNC-E01 | Dashboard admin | Vue d'ensemble | Admin | `/admin/dashboard` |
| FUNC-E02 | CRUD catégories | Structure carte | Admin | `admin/categories` |
| FUNC-E03 | CRUD produits | Offre commerciale | Admin | `admin/products` |
| FUNC-E04 | Duplication produit | Gain de temps | Admin | `products/[id]/duplicate` |
| FUNC-E05 | Réordonnancement | Merchandising | Admin | `reorder` categories/products |
| FUNC-E06 | Modificateurs & variants | Personnalisation | Admin | `admin/modifiers`, `variants` |
| FUNC-E07 | Ingrédients & fiches | Coûts / allergènes | Admin | `product-ingredients`, `ingredients` |
| FUNC-E08 | Upload images sécurisé | Contenu visuel | Admin | magic bytes `security/hardening` |
| FUNC-E09 | Homepage menu CMS | Mise en avant | Admin | `menu-homepage` |
| FUNC-E10 | Recommandations produit | Upsell configuré | Admin | `product-recommendations` |
| FUNC-E11 | Tables & QR admin | Identifiants tables | Admin | `tables-qr`, `restaurant-tables` |
| FUNC-E12 | Staff & utilisateurs | Gouvernance accès | Admin | `admin/users`, `staff` |
| FUNC-E13 | Paramètres TVA finance | Config légale | Admin | `finance-tax-settings` |
| FUNC-E14 | Promotions & offres | Marketing | Admin | `promotional-offers`, `promotions` |
| FUNC-E15 | Journal d'audit | Traçabilité | Admin | `audit-logs` |
| FUNC-E16 | Inventaire stocks | Anti-rupture | Admin | `/admin/inventory`, `stock/adjust` |
| FUNC-E17 | Achats & fournisseurs | Approvisionnement | Admin | purchases APIs |
| FUNC-E18 | Factures fournisseur | Compta entrante | Admin | `supplier-invoices` |
| FUNC-E19 | RH module page | Personnel | Admin | `/admin/hr` |
| FUNC-E20 | Catalogue microservice | Mode distribué | Admin | `admin/catalog`, menu-service |

---

## F. Business Intelligence

| ID | Nom | Objectif | Acteurs | Description |
|----|-----|----------|---------|-------------|
| FUNC-F01 | BI Studio dashboard | Décision visuelle | Admin | `/admin/bi`, `BiStudioDashboard` |
| FUNC-F02 | Sélection période KPI | Comparaisons | Admin | `BiPeriod` today→90d |
| FUNC-F03 | Métriques CA, panier, marge | Pilotage | Admin | `BI_METRICS` |
| FUNC-F04 | Dimensions temporelles | Analyse affluence | Admin | heure, jour semaine |
| FUNC-F05 | Dimensions catalogue | Performance produits | Admin | catégorie, produit |
| FUNC-F06 | Dimensions opérations | Canaux & stations | Admin | channel, station |
| FUNC-F07 | Recommandation type graphe | UX analyste | Admin | moteur chart meta |
| FUNC-F08 | Heatmap affluence | Staffing | Admin | grille jour×heure |
| FUNC-F09 | Menu engineering matrix | Prix/volume | Admin | scatter BCG-like |
| FUNC-F10 | Décisions opérationnelles | Actions prioritaires | Admin | moteur décision BI |
| FUNC-F11 | API BI agrégée | Alimentation UI | Système | `GET /api/admin/bi` |
| FUNC-F12 | Rapports admin | Export analytique | Admin | `/admin/reports`, `reports-data` |
| FUNC-F13 | Insights & place summary | Synthèse lieu | Admin | `ops-insights`, `place-summary` |

---

## G. DataOps, MLOps, Ops Hub

| ID | Nom | Objectif | Acteurs | Description |
|----|-----|----------|---------|-------------|
| FUNC-G01 | Ops Hub unifié | Supervision ingénierie | Admin | `/admin/ops-hub` |
| FUNC-G02 | Score qualité données 4D | Fiabilité BI | Admin | `devops-dataops-mlops.ts` |
| FUNC-G03 | Feature Store | Features agents/ML | Système | extraction normalisée |
| FUNC-G04 | Réconciliation financière | Détecter écarts | Système | lineage reconcile |
| FUNC-G05 | Ingestion embeddings RAG | Mémoire sémantique | Système | `dataops:ingest` |
| FUNC-G06 | Prévision ventes OLS saisonnier | Anticipation CA | Admin | `sales-forecast-model.ts` |
| FUNC-G07 | Split 3-way & rolling CV | Méthodologie rigoureuse | Système | types `RollingOriginEvaluation` |
| FUNC-G08 | Registre champion/naïf | Gouvernance modèle | Système | `mlops/registry.ts` |
| FUNC-G09 | Export MLflow-compatible | Traçabilité modèle | Admin | `mlflow-compatible.ts`, onglet Ops |
| FUNC-G10 | Prévision UI admin | Visualisation | Admin | `/admin/ai/forecast` |
| FUNC-G11 | Rapports production RO | Données réelles | Admin | scripts readonly (Supabase requis) |
| FUNC-G12 | Conformité caisse DE | Préparation TSE | Admin | `FiscalCompliancePanel`, onglet fiscal |

---

## H. Intelligence artificielle & agents

| ID | Nom | Objectif | Acteurs | Description |
|----|-----|----------|---------|-------------|
| FUNC-H01 | Coordinateur multi-agents | Routage intentions | Admin | `/api/ai/coordinator` |
| FUNC-H02 | Agent stock | Ruptures, achats | Admin | `/api/ai/stock` |
| FUNC-H03 | Agent cuisine | Charge, délais | Admin | `/api/ai/kitchen` |
| FUNC-H04 | Agent anomalies | Fraude, incohérences | Admin | `/api/ai/anomalies` |
| FUNC-H05 | Agent réservation | Planning | Admin | `/api/ai/reservation` |
| FUNC-H06 | Agent pricing | Tarification | Admin | `/api/ai/pricing` |
| FUNC-H07 | Agent sentiment | Avis clients | Admin | `/api/ai/sentiment` |
| FUNC-H08 | Agent qualité | Contrôle qualité | Admin | `/api/ai/quality` |
| FUNC-H09 | Agent vision | Images plats | Admin | `/api/ai/vision` |
| FUNC-H10 | Recommandations IA | Menu personnalisé | Client/Admin | `ai/recommendations` |
| FUNC-H11 | Menu engineering IA | Carte optimisée | Admin | `menu-engineering` |
| FUNC-H12 | Customer journey | Parcours client | Admin | `customer-journey` |
| FUNC-H13 | Event planner | Organisation événements | Admin | `event-planner` |
| FUNC-H14 | Realtime ops agent | Supervision live | Admin | `realtime-ops` |
| FUNC-H15 | Mémoire client RAG | Contexte long | Système | `ai/memory` |
| FUNC-H16 | AgentOps RBAC outils | Sécurité LLM | Système | `AGENT_TOOL_REGISTRY` |
| FUNC-H17 | Garde-fous entrée/sortie | Anti-injection | Système | `guardAgentInput`, `validateAgentOutput` |
| FUNC-H18 | Observabilité agents | Coût, latence | Admin | `observability.ts` |
| FUNC-H19 | Copilot admin | Assistance direction | Admin | `/admin/copilot` |
| FUNC-H20 | Statistiques agents | KPI IA | Admin | `/api/agents/stats` |

---

## I. Événements, livraison, commerce

| ID | Nom | Objectif | Acteurs | Description |
|----|-----|----------|---------|-------------|
| FUNC-I01 | Création événement privé | Devis, préparation | Admin | `private-events` |
| FUNC-I02 | Billets & scan | Contrôle entrée | Staff | scan page, tickets API |
| FUNC-I03 | Liste d'attente événement | Surbooking géré | Client | `waiting-list` |
| FUNC-I04 | Rappels événements cron | Automatisation | Système | `cron/private-event-reminders` |
| FUNC-I05 | Suivi livraison GPS | Transparence | Client, livreur | `deliveries/[id]/position` |
| FUNC-I06 | Dashboard livreur | Tournées | Livreur | `/driver` |

---

## J. Transversal technique

| ID | Nom | Objectif | Acteurs | Description |
|----|-----|----------|---------|-------------|
| FUNC-J01 | RBAC 8 rôles | Séparation pouvoirs | Système | `roles.ts`, middleware |
| FUNC-J02 | Cache menu invalidation | Cohérence multicanal | Système | BroadcastChannel tests |
| FUNC-J03 | Realtime orders store | Perf KDS | Système | singleton store |
| FUNC-J04 | Correlation ID microservices | Debug distribué | Système | gateway |
| FUNC-J05 | Healthchecks | Supervision | DevOps | `/health`, menu health |
| FUNC-J06 | CSP & headers sécurité | OWASP | Système | `next.config.mjs` |
| FUNC-J07 | Rate limiting sensibles | Anti-abus | Système | stripe, chatbot |
| FUNC-J08 | i18n admin/caisse packs | UX staff multilingue | Staff | messages/workspace |
| FUNC-J09 | Accessibility Radix | Inclusion | Tous | composants ui |
| FUNC-J10 | Mode microservices primaire | Bascule archi | Système | `primary-mode.ts` |

---

## K. Fonctionnalités découvertes additionnelles

| ID | Nom | Objectif | Acteurs | Description |
|----|-----|----------|---------|-------------|
| FUNC-K01 | Shisha commandes dédiées | Activité fumoir | SHISHA | `/shisha/orders` |
| FUNC-K02 | Marks table cleaned | Hygiène salle | Staff | `mark-table-cleaned` |
| FUNC-K03 | Guest sessions caisse | Clients sans compte | Caissier | `guest-sessions` |
| FUNC-K04 | Employee advance | Avances salariés | Admin | `employee-advance` |
| FUNC-K05 | Urgent purchases | Alerte appro rapide | Admin | `urgent-purchases` |
| FUNC-K06 | Supplier intelligence | Analyse fournisseurs | Admin | `/admin/supplier-intelligence` |
| FUNC-K07 | Promotions analytics | ROI promos | Admin | `promotions-analytics` |
| FUNC-K08 | Learning / loyalty AI pages | Modules IA étendus | Admin | pages under `/admin/ai/*` |
| FUNC-K09 | Setup first admin | Bootstrap instance | Dev | `setup/first-admin` |
| FUNC-K10 | QR generator API | Génération codes | Admin | `api/qr` |

**Total recensé** : **110+** entrées fonctionnelles nommées (regroupements possibles au mémoire).

Pour la liste brute des endpoints et pages : voir [06b-INVENTAIRE-API-ET-PAGES.md](./06b-INVENTAIRE-API-ET-PAGES.md).