# Chapitre 3 — Inventaire Fonctionnel Exhaustif du Système d'Information

Cet inventaire recense de manière exhaustive **96 fonctionnalités vérifiées directement dans le code source** (`108` pages, `167` routes API, `52` modules `lib/`, `5` microservices). Chaque fonctionnalité comporte son identifiant unique, son nom, son objectif métier, ses acteurs, sa description détaillée et ses points d'ancrage techniques.

---

## 1. Fonctionnalités orientées Client (`F-CLI`)

| ID | Nom fonctionnel | Objectif métier | Acteurs | Description fonctionnelle & Ancrage code `[CODE VÉRIFIÉ]` |
|---|---|---|---|---|
| **F-CLI-01** | Portail vitrine & identité restaurant | Présenter le restaurant syrien, ses horaires, son adresse et ses réseaux | Visiteur, Client | Page d'accueil `/`, sections À propos/Contact, métadonnées Schema.org JSON-LD (`lib/site-config.ts`), liens WhatsApp/Instagram/Facebook/Google |
| **F-CLI-02** | Consultation du menu public multilingue | Parcourir la carte complète avec prix TTC et descriptions localisées | Visiteur, Client | `/menu`, `/api/menu` (`no-store`), filtrage par catégorie, recherche normalisée sans accents (`NFD`), localisation FR/EN/DE/AR (`lib/menu/menu-i18n.ts`) |
| **F-CLI-03** | Menu QR interactif par table | Commander directement depuis sa table sans attente | Client en salle | `/table/[tableId]`, `/table/[tableId]/menu`, `/table/[tableId]/menu/[category]`, résolution de table `/api/public/table-resolve`, session table `/api/table-sessions/ensure` |
| **F-CLI-04** | Personnalisation produits (variantes & suppléments) | Adapter un plat (taille, cuisson, sauces, extras payants) | Client, Serveur | Modales options/variantes/modificateurs (`components/menu/`, `product_variants`, `product_modifiers`), recalcul temps réel du prix unitaire |
| **F-CLI-05** | Panier & passage de commande QR | Valider une commande avec suivi en direct | Client en salle | `/table/[tableId]/order`, `POST /api/orders/qr` (ou `order-service`), sauvegarde des notes d'options bilingues pour la cuisine |
| **F-CLI-06** | Consultation de l'addition & appel serveur | Consulter la note de table et demander l'encaissement ou de l'aide | Client en salle | `/table/[tableId]/bill`, alertes table `/api/table-alerts`, demande de paiement `/api/caisse/request-payment` |
| **F-CLI-07** | Commande en livraison & paiement Stripe | Commander à domicile avec paiement en ligne sécurisé | Client | `/delivery`, `/delivery/checkout`, `/delivery/orders`, `POST /api/payments/stripe` (EUR, `0,50 €–5 000 €`, `Idempotency-Key`, rate-limit) |
| **F-CLI-08** | Suivi livraison temps réel sur carte | Suivre la position du livreur et l'avancement de la livraison | Client | `/delivery/track/[orderId]`, `/api/deliveries/[id]/position`, composants cartographiques Leaflet (`components/maps/`) |
| **F-CLI-09** | Réservation de table en ligne | Réserver une table et consulter ses réservations | Client | `/reservation`, `/reservation/my-reservations`, `/api/reservations` (et `reservation-service`), rappels `/api/reservations/reminders` |
| **F-CLI-10** | Découverte & réservation d'événements | Participer aux soirées/événements du restaurant avec billet QR | Client | `/events`, `/events/[eventId]/book`, `/events/[eventId]/participate`, `/events/tickets/[code]`, `/api/events/*` |
| **F-CLI-11** | Espace compte client, fidélité & avis | Consulter historique, points fidélité, notifications et laisser un avis | Client authentifié | `/account`, `/account/history`, `/account/loyalty`, `/account/notifications`, `/account/reviews`, `/login`, `/signup`, `/auth/confirm` |
| **F-CLI-12** | Assistant Chatbot IA Client multilingue | Répondre aux questions menu/allergènes/horaires/réservations avec mémoire RAG | Client | Composant `components/chat/`, `POST /api/chatbot` (`role=client`), catalogue live, mémoire client `pgvector`, guardrails AgentOps v2.2 |

---

## 2. Fonctionnalités d'Administration & Gestion du Restaurant (`F-ADM`)

| ID | Nom fonctionnel | Objectif métier | Acteurs | Description fonctionnelle & Ancrage code `[CODE VÉRIFIÉ]` |
|---|---|---|---|---|
| **F-ADM-01** | Tableau de bord exécutif Admin | Centraliser les indicateurs globaux et l'accès rapide aux modules | `ADMIN`, `MANAGER` | `/admin`, `/admin/dashboard`, `/api/admin/place-summary`, `/api/admin/ops-insights` |
| **F-ADM-02** | Gestion du catalogue produits (CRUD + duplication + réordonnancement) | Maintenir la source unique de vérité du menu et des stocks | `ADMIN` | `/admin/menu`, `/admin/menu/products`, `/api/admin/products`, `[id]`, `duplicate`, `reorder`, invalidation cache `invalidateMenuCache()` |
| **F-ADM-03** | Gestion des catégories, variantes & extras | Structurer l'arborescence menu et les options tarifées | `ADMIN` | `/admin/menu/categories`, `/admin/menu/variants`, `/admin/menu/extras`, `/api/admin/categories/*`, `/api/admin/variants/*`, `/api/admin/modifiers/*` |
| **F-ADM-04** | Gestion sécurisée des images produits & médias | Téléverser des visuels validés sur Supabase Storage | `ADMIN` | `/api/admin/upload-image`, `/api/admin/products/upload-image` (max 5 Mo, validation magic bytes PNG/JPEG/WebP) |
| **F-ADM-05** | Gestion des recommandations manuelles & merchandising accueil | Mettre en avant des plats phares et des accords | `ADMIN` | `/admin/menu/homepage`, `/admin/menu/recommendations`, `/api/admin/menu-homepage`, `/api/admin/product-recommendations/[productId]` |
| **F-ADM-06** | Gestion des offres promotionnelles & réductions | Piloter remises, coupons, bannières et suivi d'efficacité | `ADMIN`, `MANAGER` | `/admin/promotions`, `/admin/offers`, `/admin/reductions`, `/api/admin/promotional-offers/*`, `/api/admin/promotions-analytics`, `/api/promotions/active` |
| **F-ADM-07** | Gestion des tables physiques & générateur de QR Codes | Administrer le plan de salle et générer les QR Codes par table | `ADMIN` | `/admin/tables-qr`, `/admin/qr`, `/api/admin/restaurant-tables/*`, `/api/qr`, `components/floor-plan/` |
| **F-ADM-08** | Gestion des utilisateurs, personnel & RBAC | Créer comptes, assigner les 8 rôles et gérer les profils staff | `ADMIN` | `/admin/users`, `/admin/staff`, `/admin/hr`, `/api/admin/users/*`, `/api/admin/staff`, `/api/setup/first-admin` |
| **F-ADM-09** | Gestion des stocks & ingrédients (fiches techniques) | Associer ingrédients aux plats, ajuster les stocks et prévenir les ruptures | `ADMIN`, `MANAGER`, `STAFF` | `/admin/inventory`, `/api/admin/ingredients`, `/api/admin/product-ingredients/[productId]`, `/api/stock/adjust`, `/api/stock/alerts` |
| **F-ADM-10** | Gestion des achats & recommandations d'approvisionnement | Planifier les réapprovisionnements et suivre les alertes achats | `ADMIN`, `MANAGER` | `/admin/purchases`, `/api/admin/purchases/recommendations/*`, `notifications`, `reports` |
| **F-ADM-11** | Paramétrage général & fiscalité TVA | Configurer l'établissement et les taux de TVA applicables | `ADMIN` | `/admin/settings`, `/admin/taxes`, `/api/settings`, `/api/admin/finance-tax-settings` |
| **F-ADM-12** | Journal d'audit administratif | Consulter l'historique immuable des actions critiques | `ADMIN` | `/admin/audit-log`, `/api/admin/audit-logs`, `/api/admin/audit-logs/[id]` |

---

## 3. Fonctionnalités Opérationnelles : Salle, POS, KDS & Livraison (`F-OPS`)

| ID | Nom fonctionnel | Objectif métier | Acteurs | Description fonctionnelle & Ancrage code `[CODE VÉRIFIÉ]` |
|---|---|---|---|---|
| **F-OPS-01** | Interface Serveur par table | Prendre et suivre les commandes directement à table sur mobile/tablette | `SERVER`, `STAFF` | `/server`, `/server/tables`, `/server/[tableId]`, `/server/[tableId]/menu`, `POST /api/orders/server` |
| **F-OPS-02** | Vente au comptoir (*Walk-in*) | Enregistrer rapidement une commande à emporter ou au comptoir | `SERVER`, `CASHIER` | `/server/walk-in`, `POST /api/orders/walk-in` |
| **F-OPS-03** | Terminal POS (Point of Sale) | Centraliser la prise de commande et le suivi journalier comptoir | `CASHIER`, `STAFF`, `ADMIN` | `/pos`, `/pos/tables`, `/api/pos/daily-summary` |
| **F-OPS-04** | Écrans KDS multi-stations (Cuisine, Bar, Chicha) | Router chaque ligne vers sa station dédiée en temps réel | `KITCHEN`, `STAFF` | `/kitchen`, `/kitchen/orders`, `/bar`, `/bar/orders`, `/shisha`, `/shisha/orders`, `/api/stations/[station]` |
| **F-OPS-05** | Workflow cycle de vie préparation (Accept / Advance / Refuse / Replace) | Gérer finement les préparations, ruptures en direct et substitutions | `KITCHEN`, `STAFF` | `/api/stations/items/[id]/accept`, `advance`, `refuse`, `replace`, `/api/stations/[station]/refuse-bulk` |
| **F-OPS-06** | Disponibilité dynamique par station | Ouvrir/fermer temporairement une station (ex. Chicha ou Bar) | `KITCHEN`, `MANAGER`, `ADMIN` | `/api/stations/availability`, `/api/stations/availability/[station]` |
| **F-OPS-07** | Impression de tickets thermiques bilingues KDS | Fournir aux cuisiniers un ticket clair FR/AR sans prix | `KITCHEN`, `SERVER` | `/api/stations/print-ticket`, `lib/print/kitchen-ticket.ts`, `lib/print/ticket-notes.ts` (`test:prep-ticket` 7/7) |
| **F-OPS-08** | Portail Livreur & dispatch livraisons | Assigner les livraisons et mettre à jour la position GPS en cours de tournée | `DRIVER`, `STAFF`, `ADMIN` | `/driver`, `/driver/[orderId]`, `/delivery/dashboard`, `/api/deliveries/*` |

---

## 4. Gestion des Tables & Sessions (`F-TAB`)

| ID | Nom fonctionnel | Objectif métier | Acteurs | Description fonctionnelle & Ancrage code `[CODE VÉRIFIÉ]` |
|---|---|---|---|---|
| **F-TAB-01** | Cycle de vie des sessions de table & sous-sessions convives | Suivre l'occupation réelle d'une table et séparer les convives | `SERVER`, `CASHIER`, `CLIENT` | `/api/table-sessions/ensure`, `/api/caisse/guest-sessions`, `/api/caisse/tables-overview` |
| **F-TAB-02** | Transfert de table | Déplacer une session ouverte et ses commandes vers une autre table | `SERVER`, `CASHIER` | `/api/caisse/transfer-table`, table `table_session_transfers` |
| **F-TAB-03** | Fusion de tables | Regrouper plusieurs tables d'un même groupe sur une addition commune | `SERVER`, `CASHIER` | `/api/caisse/merge-tables`, table `table_session_merges` |
| **F-TAB-04** | Clôture & cycle de nettoyage table | Marquer une table à nettoyer après encaissement puis la libérer | `CASHIER`, `SERVER` | `/api/caisse/close-table`, `/api/caisse/mark-table-cleaned`, `lib/table-lifecycle.ts` |
| **F-TAB-05** | Alertes de table temps réel | Remonter les appels serveur / demandes d'addition | `CLIENT`, `SERVER` | `/api/table-alerts`, table `table_alerts` |
| **F-TAB-06** | Synthèse financière de session | Visualiser le reste à payer par table et par convive | `CASHIER`, `SERVER` | `/api/caisse/session-financials`, `lib/caisse/invoice-remaining.ts` (`test:invoice-remaining` 5/5) |

---

## 5. Fonctionnalités Financières & Caisse (`F-FIN`)

| ID | Nom fonctionnel | Objectif métier | Acteurs | Description fonctionnelle & Ancrage code `[CODE VÉRIFIÉ]` |
|---|---|---|---|---|
| **F-FIN-01** | Tableau de bord Caisse & Caissier | Piloter les encaissements, tables ouvertes et soldes en direct | `CASHIER`, `ADMIN` | `/caisse`, `/cashier/dashboard`, `/api/caisse/dashboard`, `/api/caisse/revenue/daily` |
| **F-FIN-02** | Encaissement unitaire, partiel et multi-moyens (*split*) | Régler une facture par espèces, carte, en ligne ou portefeuille de manière idempotente | `CASHIER`, `ADMIN` | `/api/caisse/payment`, `/api/caisse/batch-pay`, `lib/caisse/process-payment.ts` |
| **F-FIN-03** | Facturation & calcul HT/TVA/TTC en centimes exacts | Garantir l'invariant `HT + TVA === TTC` (19 % / 7 %) sans erreur flottante | `CASHIER`, `ADMIN` | `/api/invoices`, `/api/invoices/[id]`, `/api/caisse/invoices`, `lib/tax/calculate-tax.ts` (`test:tax` 3/3, `test:financial` 6/6) |
| **F-FIN-04** | Application d'offres & facturation hospitalité/offert | Appliquer des remises plafonnées ou comptabiliser un repas offert | `CASHIER`, `ADMIN` | `/api/caisse/invoice-apply-offer`, `/api/caisse/invoice-hospitality` |
| **F-FIN-05** | Annulation de facture ou de ligne d'article | Corriger une erreur de facturation avec traçabilité audit obligatoire | `CASHIER`, `ADMIN` | `/api/caisse/cancel-invoice`, `/api/caisse/invoice-items/cancel` |
| **F-FIN-06** | Vérification paiement en ligne | Confirmer un règlement en ligne côté caisse | `CASHIER` | `/api/caisse/verify-online-payment`, `lib/payments/online-provider.ts` |
| **F-FIN-07** | Gestion des sorties de caisse & pièces jointes | Tracer chaque décaissement espèces (avec justificatif et annulation contrôlée) | `CASHIER`, `ADMIN` | `/admin/cash-sorties`, `/api/staff/cash-register-movements`, `/api/caisse/movement-attachment`, `/api/caisse/sortie/annuler` |
| **F-FIN-08** | Achats urgents & avances sur salaire employés | Suivre les sorties exceptionnelles caisse et avances du personnel | `CASHIER`, `ADMIN` | `/api/caisse/urgent-purchases`, `/api/caisse/employee-advance`, `/api/caisse/staff-list` |
| **F-FIN-09** | Revenus externes en caisse | Enregistrer les encaissements hors commandes classiques (ex. billetterie) | `CASHIER`, `ADMIN` | `/api/caisse/external-income`, `/api/caisse/event-tickets` |
| **F-FIN-10** | Gestion des dépenses & synthèse financière | Suivre les charges par catégorie et la marge globale | `ADMIN`, `MANAGER` | `/admin/finance`, `/api/expenses`, `/api/expenses/summary` |
| **F-FIN-11** | Gestion des comptes clients à crédit | Suivre plafonds de crédit, factures différées, règlements et relances | `CASHIER`, `ADMIN` | `/api/caisse/credit/clients`, `[clientId]`, `invoice`, `payment`, `remind`, `lib/credit/process-credit.ts` |
| **F-FIN-12** | Clôture journalière de caisse (Z-closing interne) | Arrêter la caisse quotidienne et archiver les totaux | `CASHIER`, `ADMIN` | `/api/caisse/closing`, table `cash_day_closings` |
| **F-FIN-13** | Rapports & exports comptables caisse | Exporter les journaux de recettes/mouvements | `ADMIN`, `CASHIER` | `/api/caisse/reports`, `/api/caisse/export` |
| **F-FIN-14** | Préparation conformité fiscale allemande & audit SHA-256 | Évaluer objectivement la conformité UStG/GoBD/KassenSichV/TSE/DSFinV-K et chaîner les audits | `ADMIN` | `lib/compliance/de-fiscal-readiness.ts`, `lib/caisse/audit.ts`, `lib/security/hardening.ts` |

---

## 6. Gestion Commerciale, Événements & Relation Client (`F-CRM`)

| ID | Nom fonctionnel | Objectif métier | Acteurs | Description fonctionnelle & Ancrage code `[CODE VÉRIFIÉ]` |
|---|---|---|---|---|
| **F-CRM-01** | Administration d'événements publics & calendrier | Planifier soirées/concerts/repas spéciaux avec jauge | `ADMIN`, `MANAGER` | `/admin/events`, `/admin/events/new`, `/admin/events/calendar`, `/events/create`, `/api/events/*` |
| **F-CRM-02** | Billetterie QR, liste d'attente & contrôle d'accès | Vendre billets, gérer liste d'attente/annulations et scanner les billets à l'entrée | `ADMIN`, `STAFF`, `CLIENT` | `/admin/events/[id]/participants`, `/admin/events/[id]/scan`, `/api/events/[id]/availability`, `waiting-list`, `release-seat`, `cancel`, `payment`, `/api/events/tickets/*` |
| **F-CRM-03** | Gestion des événements privés, devis & check-list préparation | Piloter privatisations/traiteur avec devis et liste de préparation | `ADMIN`, `MANAGER` | `/admin/events/private`, `/api/events/private/*`, `quotes`, `/api/admin/private-events/*`, `preparation-items`, `/api/cron/private-event-reminders` |
| **F-CRM-04** | Réservations de tables & rappels automatisés | Réduire les *no-show* par rappels planifiés | `STAFF`, `ADMIN`, `CLIENT` | `/api/reservations`, `/api/reservations/reminders`, `reservation-service` |
| **F-CRM-05** | Programme fidélité & parcours client | Suivre points, récompenses, avis et historique d'achats | `CLIENT`, `ADMIN` | `/account/loyalty`, `/admin/ai/loyalty`, `/admin/ai/customer-journey`, tables `loyalty_*` |
| **F-CRM-06** | Campagnes marketing & A/B testing | Mesurer l'impact des offres promotionnelles | `ADMIN` | `/admin/ai/marketing`, `/api/admin/promotions-analytics`, tables `ab_tests`, `coupons` |

---

## 7. Business Intelligence & Aide à la Décision (`F-BI`)

| ID | Nom fonctionnel | Objectif métier | Acteurs | Description fonctionnelle & Ancrage code `[CODE VÉRIFIÉ]` |
|---|---|---|---|---|
| **F-BI-01** | BI Studio interactif multi-KPI / multi-dimensions | Choisir dynamiquement KPI, axe d'analyse et type de graphique optimal | `ADMIN`, `STAFF` | `/admin/bi`, `/api/admin/bi`, `lib/bi/bi-engine.ts` (5 KPI × 8 dimensions × 10 types de graphiques + `recommendChartType()`, `test:bi` 5/5) |
| **F-BI-02** | Matrice BCG *Menu Engineering* | Classer les plats en *Stars*, *Plowhorses*, *Puzzles* et *Dogs* (popularité × marge/CA) | `ADMIN`, `STAFF` | `classifyMenuEngineering()` dans `lib/bi/bi-engine.ts`, `/admin/ai/menu-engineering`, `/api/ai/menu-engineering` |
| **F-BI-03** | Synthèse narrative automatique (NLG) & décisions temps réel | Traduire les chiffres en recommandations managériales immédiatement exploitables | `ADMIN`, `STAFF` | `generateBiDecisions()` & narratif NLG dans `lib/bi/bi-engine.ts`, `/admin/insights` |
| **F-BI-04** | Rapports opérationnels et financiers consolidés | Consulter synthèses CA, commandes, canaux et marges | `ADMIN`, `MANAGER` | `/admin/reports`, `/api/admin/reports-data` |
| **F-BI-05** | Analytique IA avancée | Croiser tendances ventes, comportements et performances | `ADMIN`, `STAFF` | `/admin/ai/analytics`, `/api/ai/analytics` |
| **F-BI-06** | Console unifiée DevOps · DataOps · MLOps (`Ops Hub`) | Superviser qualité 4D, Feature Store, registre ML, santé services et pipeline live | `ADMIN`, `STAFF` | `/admin/ops-hub`, `/api/admin/ops-hub`, `lib/ops/devops-dataops-mlops.ts` (`test:ops` 4/4) |
| **F-BI-07** | Audit DataOps reproductible & réconciliation financière | Mesurer volumes, doublons, intégrité référentielle et écarts commandes/paiements | `ADMIN` | `lib/dataops/lineage.ts` v2.1, `scripts/run-dataops-audit.mjs`, `docs/reports/dataops-execution-report.json` (`test:dataops` 7/7) |
| **F-BI-08** | Intelligence fournisseurs & statistiques achats | Analyser l'évolution des prix fournisseurs et les volumes achetés | `ADMIN` | `/admin/supplier-intelligence`, `/api/admin/supplier-stats` |

---

## 8. Intelligence Artificielle, MLOps & Multi-Agents (`F-IA`)

| ID | Nom fonctionnel | Objectif métier | Acteurs | Description fonctionnelle & Ancrage code `[CODE VÉRIFIÉ]` |
|---|---|---|---|---|
| **F-IA-01** | Prévision des ventes MLOps (`Seasonal OLS v2.1`) | Anticiper CA et commandes à 7/14/30 j avec validation 3-way, Rolling CV & Drift | `ADMIN`, `STAFF` | `/admin/ai/forecast`, `/api/ai/forecast`, `lib/ml/sales-forecast-model.ts`, `data/ml-artifacts/` (`test:mlops` 5/5) |
| **F-IA-02** | Export d'expériences MLflow-compatible | Exporter paramètres, métriques et lignage ML au format standard sans serveur MLflow | `ADMIN` | `/api/admin/mlops-experiment`, `lib/mlops/mlflow-compatible.ts`, `lib/mlops/registry.ts` |
| **F-IA-03** | Coordinateur Multi-Agents & Auto-Décisions | Orchestrer les signaux Stock, Finance, Anomalies, Réservations et Cuisine | `ADMIN`, `STAFF` | `/admin/ai/coordinator`, `/admin/ai/auto-decisions`, `/admin/agents`, `/api/ai/coordinator`, `/api/ai/auto-decisions`, `/api/agents/stats` |
| **F-IA-04** | Copilote Exécutif Admin | Interroger les KPI live, stocks et audits en langage naturel sécurisé | `ADMIN` | `/admin/copilot`, `POST /api/chatbot` (`role=admin`, strict `requireAdmin()`, `PROMPT_REGISTRY v2.2.0`) |
| **F-IA-05** | Détection d'anomalies (Z-score & audit) | Repérer montants aberrants, annulations et remises anormales | `ADMIN` | `/admin/ai/anomalies`, `/api/ai/anomalies`, `lib/ops/devops-dataops-mlops.ts` |
| **F-IA-06** | Agents spécialisés opérationnels (Stock, Cuisine, Réservation, Qualité, Temps réel) | Fournir des recommandations dédiées par domaine métier | `ADMIN`, `STAFF` | `/admin/ai/stock`, `kitchen`, `reservation`, `quality`, `realtime-ops` et routes `/api/ai/*` correspondantes |
| **F-IA-07** | Agents commerciaux (Pricing, Recommandations, Upsell, Event Planner, Sentiment) | Optimiser panier moyen, tarification dynamique et satisfaction | `ADMIN`, `CLIENT` | `/admin/ai/pricing`, `recommendations`, `upsell`, `event-planner`, `sentiment` + `/api/ai/*` |
| **F-IA-08** | Mémoire vectorielle RAG & apprentissage continu | Personnaliser les interactions clients via `pgvector` (1536d) et feedback RL | `CLIENT`, `ADMIN` | `/admin/ai/memory`, `/admin/ai/learning`, `lib/agent-memory/*`, `scripts/ingest-embeddings.mjs`, `agent_feedback` |
| **F-IA-09** | Agent Vision & modules avancés | Explorer analyse visuelle/next-gen | `ADMIN` | `/admin/ai/vision`, `/admin/ai/next-gen`, `/api/ai/vision`, `/api/ai/next-gen` |
| **F-IA-10** | Gouvernance AgentOps (RBAC Outils, Guardrails directs/indirects & Observabilité) | Sécuriser toutes les interactions IA et journaliser latence/coût/blocages | `ADMIN`, `CLIENT` | `lib/ai/agentops.ts`, `lib/ai/observability.ts`, table `agent_executions` (`test:agentops` 6/6) |

---

## 9. Fonctionnalités Techniques & Transversales (`F-TEC`)

| ID | Nom fonctionnel | Objectif métier | Acteurs | Description fonctionnelle & Ancrage code `[CODE VÉRIFIÉ]` |
|---|---|---|---|---|
| **F-TEC-01** | Authentification & contrôle d'accès RBAC/RLS | Protéger strictement chaque espace et API selon 8 rôles | Tous | `lib/auth/admin-api.ts`, `lib/auth/roles.ts`, `components/auth/RequireAuth.tsx`, 70 politiques RLS (`test:security` 15/15) |
| **F-TEC-02** | Internationalisation 4 langues (FR/EN/DE/AR) & RTL | Offrir une expérience fluide à une clientèle allemande, francophone, anglophone et arabophone | Tous | `lib/i18n/` (32 fichiers), direction automatique `dir="rtl"` pour l'arabe, cache anti-empoisonnement `i18n_mt_ui_v3` |
| **F-TEC-03** | Synchronisation temps réel catalogue & commandes | Refléter immédiatement toute mutation sans rechargement manuel | Tous | `lib/realtime/bus.ts` (`BroadcastChannel` + `storage`), `lib/hooks/useRealtimeOrders.ts`, Supabase Realtime (`36-realtime-publications.sql`) |
| **F-TEC-04** | Architecture 5 Microservices + API Gateway + RabbitMQ | Découpler Auth, Menu, Commandes et Réservations avec isolation de panne | Système | `services/*`, `x-correlation-id`, `/health`, `/ready`, `503 UPSTREAM_UNAVAILABLE`, topic `jannat.orders` + DLQ (`test:microservices:fault`) |
| **F-TEC-05** | Sécurité périmétrique OWASP & Supply Chain | Durcir HTTP (CSP/HSTS), uploads, paiements, logs et dépendances | Système | `next.config.mjs`, `lib/security/hardening.ts`, `scripts/devsecops-scan.mjs`, `scripts/generate-sbom.mjs`, `.github/dependabot.yml` |
| **F-TEC-06** | Responsive multi-écrans & accessibilité | Garantir utilisabilité sur smartphone 375px, tablette et desktop | Tous | Tailwind CSS + Radix UI (primitives accessibles clavier/ARIA), vérifié Playwright Chromium/Mobile Chrome/WebKit |
| **F-TEC-07** | Gestion des erreurs, états de chargement & pages dédiées | Éviter les écrans blancs et fuites techniques | Tous | `/403`, `_not-found`, `AbortController` navigation, repli déterministe IA |
| **F-TEC-08** | Industrialisation CI/CD & Conteneurisation | Reproduire builds, tests et déploiements | DevOps | `Jenkinsfile`, `.github/workflows/ci-cd.yml`, `Dockerfile` × 6, `docker-compose.yml`/`prod.yml`, `render.yaml` |

---

## 10. Fonctionnalités Additionnelles Découvertes dans le Code Source (`F-DEC`)

*(Inventaire dédié aux fonctionnalités réelles découvertes lors de l'inspection approfondie du code et souvent invisibles en navigation superficielle.)*

| ID | Nom fonctionnel découvert | Objectif métier | Acteurs | Preuve exacte dans le dépôt `[CODE VÉRIFIÉ]` |
|---|---|---|---|---|
| **F-DEC-01** | **OCR IA de factures fournisseurs & matching ingrédients** | Extraire automatiquement fournisseur, lignes, HT/TVA/TTC et score de confiance depuis une facture PDF/photo | `ADMIN` | `/admin/supplier-invoices`, `/api/admin/supplier-invoices/[id]/upload`, `validate`, `lib/supplier-invoices/extract.ts`, `match.ts` |
| **F-DEC-02** | **Gestion complète des clients à crédit (comptes ouverts)** | Autoriser certains clients fidèles à régler en différé avec plafond, paiements partiels et relances | `CASHIER`, `ADMIN` | `/api/caisse/credit/*`, `lib/credit/process-credit.ts`, tables `client_credit_limits`, `client_credit_payments`, `client_credit_reminders` |
| **F-DEC-03** | **Refus groupé & remplacement d'articles en cuisine** | Permettre à une station saturée de refuser en masse ou proposer un plat de substitution tracé | `KITCHEN`, `SERVER` | `/api/stations/[station]/refuse-bulk`, `/api/stations/items/[id]/replace`, table `order_item_refusals` |
| **F-DEC-04** | **Traduction automatique multi-niveaux (DeepL / Google Cloud) avec cache BDD & anti-empoisonnement** | Traduire dynamiquement les textes non statiques tout en protégeant les dictionnaires natifs | Tous | `/api/i18n/translate`, `/api/translate`, `/api/translate-page`, table `translation_cache`, `lib/i18n/context.tsx` |
| **F-DEC-05** | **Devis & check-lists de préparation d'événements privés + cron rappels** | Gérer de bout en bout les privatisations (devis, articles à préparer, rappels automatisés) | `ADMIN`, `MANAGER` | `/api/events/private/[id]/quotes`, `/api/admin/private-events/[id]/preparation-items/*`, `/api/cron/private-event-reminders` |
| **F-DEC-06** | **Liste d'attente & libération de siège sur événements** | Optimiser le taux de remplissage des soirées complètes | `CLIENT`, `ADMIN` | `/api/events/[id]/waiting-list`, `/api/events/[id]/release-seat`, table `event_waitlist` |
| **F-DEC-07** | **Session de chat Redis + mémoire vectorielle multi-backend** | Persister l'historique conversationnel et le profil gustatif client | `CLIENT` | `lib/redis/chat-session.ts`, `lib/agent-memory/pinecone.ts`, `store.ts`, `tag-extract.ts` |
| **F-DEC-08** | **Export d'expériences MLflow-compatible sans serveur MLflow** | Produire un JSON standardisé importable dans MLflow Tracking (`mlflow-run-export-v1`) | `ADMIN`, Data Scientist | `lib/mlops/mlflow-compatible.ts`, `/api/admin/mlops-experiment` |
| **F-DEC-09** | **Matrice de préparation fiscale allemande & aperçu DSFinV-K v0** | Évaluer de manière transparente l'écart vers la conformité BSI TSE/DSFinV-K | `ADMIN` | `lib/compliance/de-fiscal-readiness.ts` (score, grade, `tseSignature: null` explicite) |
| **F-DEC-10** | **Avances sur salaire employés & revenus externes en caisse** | Intégrer les flux espèces périphériques dans la clôture journalière sans fausser le CA restaurant | `CASHIER`, `ADMIN` | `/api/caisse/employee-advance`, `/api/caisse/external-income`, tables `employee_advances`, `external_cash_incomes` |
| **F-DEC-11** | **Plan de salle réel numéroté & tables Jannat Bloudan** | Modéliser les vraies tables physiques du restaurant (incluant table `T41 / N15`) | `ADMIN`, `SERVER` | `scripts/32-jannat-real-tables.sql`, `scripts/33-add-t41-n15.sql`, `components/floor-plan/` |
| **F-DEC-12** | **Bootstrap sécurisé du premier administrateur** | Initialiser le premier compte `ADMIN` sur un déploiement vierge sans ouvrir de brèche permanente | `ADMIN` | `/api/setup/first-admin` |
