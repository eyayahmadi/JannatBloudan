# 02 — Inventaire Fonctionnel Exhaustif (Spécifications Détaillées)

Cet inventaire couvre l'ensemble des **108 pages Next.js**, **167 routes API**, **52 modules `lib/`** et **5 microservices** du dépôt. Chaque fonctionnalité précise son objectif, les acteurs, le besoin métier, la valeur ajoutée, les règles métier, les pré/postconditions, les scénarios nominaux/alternatifs, l'ancrage frontend/backend/API/SQL, la sécurité, les cas d'erreur, les tests et son statut réel.

---

## 1. Espace Client (`F-CLI-01` à `F-CLI-12`)

### F-CLI-01 — Portail public & présentation multilingue du restaurant
- **Objectif / Besoin métier** : Présenter l'identité de *Jannat Bloudan* (Erfurt), ses horaires, sa localisation et orienter vers le menu, la livraison, les réservations et les événements.
- **Acteurs** : Visiteur anonyme, Client.
- **Fonctionnement & Règles** : Rendu Next.js SSR/CSR, métadonnées JSON-LD Schema.org (`OpeningHoursSpecification`), sélecteur de langue FR/EN/DE/AR (avec bascule automatique `dir="rtl"` en arabe).
- **Frontend / Backend / API / SQL** : `app/page.tsx`, `components/site/*`, `lib/site-config.ts`, `lib/i18n/context.tsx`, `/api/promotions/active`, `/api/i18n/translate`, table `translation_cache`.
- **Sécurité / Erreurs / Tests** : En-têtes CSP + HSTS ; `AbortController` sur `PromoBanner` ; validé par `e2e/pfe-critical-workflows.spec.ts` (Scénarios 1 & 6) et `test:menu-i18n`.
- **Statut** : **Implémenté avec preuve d'exécution disponible**.

### F-CLI-02 — Consultation du menu public, recherche & filtres
- **Objectif / Valeur ajoutée** : Offrir une carte toujours à jour avec les prix et disponibilités réels de l'ERP, sans divergence.
- **Acteurs** : Visiteur, Client.
- **Règles métier** : Seuls les produits listés/actifs sont exposés ; recherche insensible aux accents (normalisation Unicode `NFD` dans `lib/menu/menu-display.ts`) ; cache HTTP désactivé (`Cache-Control: no-store`).
- **Frontend / Backend / API / SQL** : `app/menu/page.tsx`, `components/menu/*`, `app/api/menu/route.ts`, `lib/menu/menu-i18n.ts`, tables `categories`, `products`, `product_variants`, `product_modifiers`.
- **Tests / Statut** : `test:menu-i18n` (7/7 PASS), charge `load-test.mjs` (`/menu` 10–100 VU, 0 % erreur) — **Implémenté avec preuve d'exécution disponible**.

### F-CLI-03 — Menu QR Table, personnalisation & commande sur place
- **Objectif / Besoin métier** : Permettre au client assis à une table de scanner un QR Code, personnaliser variantes/suppléments et commander directement en cuisine/bar/chicha.
- **Acteurs** : Client en salle (`CLIENT`).
- **Préconditions / Postconditions** : Table existante résolue via `/api/public/table-resolve` et session table ouverte (`/api/table-sessions/ensure`). En sortie : commande créée (`orders` + `order_items`), lignes routées automatiquement vers les stations KDS (`auto_dispatch_station`), stock décrémenté.
- **Scénario alternatif / Erreurs** : Table invalide → message dédié ; rupture produit → bouton désactivé ; panne réseau → message d'erreur sans double soumission.
- **Frontend / Backend / API / SQL** : `app/table/[tableId]/menu/page.tsx`, `app/table/[tableId]/order/page.tsx`, `app/api/orders/qr/route.ts`, `services/order-service/src/services/create-qr-order.ts`, tables `restaurant_tables`, `table_sessions`, `orders`, `order_items`.
- **Tests / Statut** : Playwright Scénario 2 (mobile 375 px, 0 px débordement), charge `/table/1/menu` (0 % erreur) — **Implémenté avec preuve d'exécution disponible**.

### F-CLI-04 — Addition à table, appel serveur & demande d'encaissement
- **Objectif** : Consulter la note en cours et notifier la salle ou la caisse.
- **Ancrage** : `app/table/[tableId]/bill/page.tsx`, `/api/table-alerts`, `/api/caisse/request-payment`, tables `invoices`, `table_alerts`.
- **Statut** : **Implémenté et vérifié dans le code**.

### F-CLI-05 — Commande en livraison, paiement Stripe & suivi GPS temps réel
- **Objectif / Valeur ajoutée** : Digitaliser la livraison de bout en bout (panier, paiement carte sécurisé, suivi livreur sur carte Leaflet).
- **Acteurs** : Client, Livreur (`DRIVER`).
- **Règles métier & Sécurité** : `POST /api/payments/stripe` impose `currency="eur"`, montant `[50 ; 500 000]` centimes (`0,50 €–5 000 €`), rate-limit 15 req/min/IP, `Idempotency-Key` transmis à Stripe, erreur 500 générique sans fuite interne.
- **Ancrage** : `app/delivery/*`, `app/delivery/track/[orderId]/page.tsx`, `components/maps/*`, `/api/deliveries/*`, `/api/payments/stripe`, tables `delivery_zones`, `delivery_trackings`, `drivers`.
- **Tests / Statut** : `test:financial` (RateLimit 5) — **Implémenté et vérifié dans le code (paiement Stripe live non exécuté en prod)**.

### F-CLI-06 — Réservations de tables & rappels
- **Objectif** : Réserver une table en ligne et réduire les *no-show*.
- **Ancrage** : `app/reservation/*`, `/api/reservations`, `/api/reservations/reminders`, `services/reservation-service/src/server.ts`, tables `reservations`, `reservation_reminders`.
- **Tests / Statut** : Playwright Scénario 5 + `test:microservices:fault` — **Implémenté avec preuve d'exécution disponible**.

### F-CLI-07 — Événements publics, billetterie QR & liste d'attente
- **Objectif** : Commercialiser les soirées/événements du restaurant avec contrôle d'accès QR et gestion des places libérées.
- **Ancrage** : `app/events/*`, `/api/events/*`, `/api/event-reservations`, `/api/events/tickets/[code]`, tables `events`, `event_bookings`, `event_tickets`, `event_waitlist`.
- **Statut** : **Implémenté et vérifié dans le code**.

### F-CLI-08 — Compte client, historique, fidélité, notifications & avis
- **Ancrage** : `app/account/*`, `app/login/page.tsx`, `app/signup/page.tsx`, `app/auth/confirm/page.tsx`, tables `profiles`, `loyalty_accounts`, `loyalty_points`, `loyalty_rewards`, `reviews`, `notifications`.
- **Sécurité** : Trigger SQL `enforce_client_role_on_signup` empêchant toute auto-élévation de privilège à l'inscription.
- **Statut** : **Implémenté et vérifié dans le code**.

### F-CLI-09 — Assistant Chatbot IA Client multilingue avec mémoire RAG
- **Objectif** : Guider le client (menu, allergènes, horaires, recommandations) dans sa langue tout en bloquant toute escalade vers les données internes.
- **Ancrage** : `components/chat/*`, `app/api/chatbot/route.ts`, `lib/ai/agentops.ts`, `lib/agent-memory/*`, `lib/redis/chat-session.ts`, tables `client_memory`, `client_memory_embeddings`, `chat_sessions`, `agent_executions`.
- **Sécurité & Tests** : `guardAgentInput` + `sanitizeUntrustedContextData` (anti-injection directe/indirecte) + `validateAgentOutput` + `AGENT_TOOL_REGISTRY` (`read_only`) ; validé par `test:agentops` (6/6) et Playwright live (`guardrail_blocked`).
- **Statut** : **Implémenté avec preuve d'exécution disponible**.

---

## 2. Administration ERP (`F-ADM-01` à `F-ADM-12`)

| ID | Fonctionnalité | Acteurs | Routes & Modules vérifiés | Tables SQL | Sécurité / Tests | Statut |
|---|---|---|---|---|---|---|
| **F-ADM-01** | Tableau de bord Admin & synthèse établissement | `ADMIN`, `MANAGER` | `/admin`, `/admin/dashboard`, `/api/admin/place-summary`, `/api/admin/ops-insights` | `orders`, `reservations`, `products` | `requireRoles` · `test:security` | Implémenté & vérifié |
| **F-ADM-02** | CRUD Produits, duplication, réordonnancement & stock défaut 100 | `ADMIN` | `/admin/menu/products`, `/api/admin/products/*`, `services/menu-service` | `products`, `audit_logs` | `requireAdmin`, allowlist SQL · `test:menu-i18n` | Implémenté avec preuve |
| **F-ADM-03** | CRUD Catégories, variantes & extras/modificateurs | `ADMIN` | `/admin/menu/{categories,variants,extras}`, `/api/admin/{categories,variants,modifiers}/*` | `categories`, `product_variants`, `product_modifiers` | `requireAdmin` · `test:security` | Implémenté & vérifié |
| **F-ADM-04** | Upload sécurisé images (magic bytes PNG/JPEG/WebP, ≤ 5 Mo) | `ADMIN` | `/api/admin/upload-image`, `/api/admin/products/upload-image`, `lib/security/hardening.ts` | Bucket `menu-product-images` | `requireAdmin`, magic bytes · `test:financial` | Implémenté avec preuve |
| **F-ADM-05** | Merchandising homepage & recommandations manuelles | `ADMIN` | `/admin/menu/{homepage,recommendations}`, `/api/admin/{menu-homepage,product-recommendations}` | `menu_homepage_sections`, `product_recommendations` | `requireAdmin` | Implémenté & vérifié |
| **F-ADM-06** | Promotions, offres, réductions & analytics campagnes | `ADMIN`, `MANAGER` | `/admin/{promotions,offers,reductions}`, `/api/admin/promotional-offers/*`, `promotions-analytics` | `promotional_offers`, `promotions`, `coupons` | `requireRoles` | Implémenté & vérifié |
| **F-ADM-07** | Gestion des tables physiques, plan de salle & génération QR | `ADMIN` | `/admin/tables-qr`, `/admin/qr`, `/api/admin/restaurant-tables/*`, `/api/qr`, `components/floor-plan/` | `restaurant_tables` | `requireAdmin` | Implémenté & vérifié |
| **F-ADM-08** | Gestion utilisateurs, personnel, RH & RBAC (8 rôles) | `ADMIN` | `/admin/{users,staff,hr}`, `/api/admin/{users,staff}/*`, `/api/setup/first-admin` | `users`, `user_roles`, `staff`, `shifts`, `attendance` | `requireAdmin` · `test:security` (15/15) | Implémenté avec preuve |
| **F-ADM-09** | Inventaire, ingrédients, fiches techniques & alertes stock | `ADMIN`, `MANAGER`, `STAFF` | `/admin/inventory`, `/api/admin/{ingredients,product-ingredients}`, `/api/stock/{adjust,alerts}` | `ingredients`, `product_ingredients`, `stock_movements`, `inventory_items` | `requireRoles` · Playwright 401 | Implémenté & vérifié |
| **F-ADM-10** | Achats, réapprovisionnements & recommandations auto | `ADMIN`, `MANAGER` | `/admin/purchases`, `/api/admin/purchases/*`, RPC `generate_purchase_recommendations` | `purchases`, `reorder_requests`, `purchase_recommendation_log` | `requireRoles` | Implémenté & vérifié |
| **F-ADM-11** | **OCR IA factures fournisseurs & matching ingrédients** | `ADMIN` | `/admin/supplier-invoices`, `/admin/supplier-intelligence`, `lib/supplier-invoices/{extract,match}.ts` | `suppliers`, `supplier_invoices`, `supplier_invoice_items` | `requireAdmin` | Implémenté & vérifié |
| **F-ADM-12** | Paramètres établissement, TVA & consultation `audit_logs` | `ADMIN` | `/admin/{settings,taxes,audit-log}`, `/api/settings`, `/api/admin/{finance-tax-settings,audit-logs}` | `restaurant_settings`, `finance_tax_settings`, `audit_logs` | `requireAdmin` · Playwright 401 | Implémenté avec preuve |

---

## 3. Opérations Salle, POS, KDS & Livraison (`F-OPS-01` à `F-OPS-08`)

- **F-OPS-01 — Prise de commande Serveur & Walk-in** : `/server`, `/server/tables`, `/server/[tableId]/menu`, `/server/walk-in`, `/api/orders/server`, `/api/orders/walk-in` (`AUTH/RBAC`).
- **F-OPS-02 — Terminal POS & synthèse journalière** : `/pos`, `/pos/tables`, `/api/pos/daily-summary` (`AUTH/RBAC`, Playwright 401).
- **F-OPS-03 — KDS 3 stations (Cuisine, Bar, Chicha)** : `/kitchen`, `/bar`, `/shisha`, `/api/stations/[station]`, routage automatique par trigger SQL `auto_dispatch_station`.
- **F-OPS-04 — Cycle de vie ligne de commande (Accept / Advance / Refuse / Refuse-Bulk / Replace)** : `/api/stations/items/[id]/{accept,advance,refuse,replace}`, `/api/stations/[station]/refuse-bulk`, RPC `refuse_order_items_bulk`, table `order_item_refusals`.
- **F-OPS-05 — Disponibilité dynamique par station** : `/api/stations/availability/[station]`, table `station_availability` & `station_availability_log`.
- **F-OPS-06 — Tickets thermiques bilingues FR/AR sans prix** : `/api/stations/print-ticket`, `lib/print/kitchen-ticket.ts` (`test:prep-ticket` **7/7 PASS**).
- **F-OPS-07 — Cycle de vie tables (Fusion, Transfert, Clôture, Nettoyage, Sous-sessions convives)** : `/api/caisse/{merge-tables,transfer-table,close-table,mark-table-cleaned,guest-sessions,tables-overview}`, `lib/table-lifecycle.ts`.
- **F-OPS-08 — Portail Livreur & télémétrie GPS** : `/driver`, `/driver/[orderId]`, `/delivery/dashboard`, `/api/deliveries/[id]/position`.

---

## 4. Gestion Financière & Caisse (`F-FIN-01` à `F-FIN-11`)

- **F-FIN-01 — Encaissement unitaire, fractionné (*split*) et par lot (*batch*)** : `/caisse`, `/cashier/dashboard`, `/api/caisse/payment`, `/api/caisse/batch-pay`, `lib/caisse/process-payment.ts` (idempotent sur facture `paid`, rejet `409` sur `cancelled`/`refunded`).
- **F-FIN-02 — Calcul fiscal HT/TVA/TTC en centimes exacts** : `lib/tax/calculate-tax.ts` (`19 %` / `7 %`, `test:tax` **3/3**, `test:financial` **6/6**, V8 **100 %**).
- **F-FIN-03 — Reste à payer & paiements partiels** : `lib/caisse/invoice-remaining.ts` (`test:invoice-remaining` **5/5 PASS**).
- **F-FIN-04 — Remises plafonnées & hospitalité/offert** : `/api/caisse/invoice-apply-offer`, `/api/caisse/invoice-hospitality`.
- **F-FIN-05 — Annulation facture ou ligne avec audit obligatoire** : `/api/caisse/cancel-invoice`, `/api/caisse/invoice-items/cancel`, `/api/invoices/[id]` (`PATCH`/`DELETE` `requireRoles`).
- **F-FIN-06 — Sorties de caisse, pièces jointes, achats urgents & avances employés** : `/admin/cash-sorties`, `/api/staff/cash-register-movements`, `/api/caisse/{movement-attachment,sortie/annuler,urgent-purchases,employee-advance}`.
- **F-FIN-07 — Revenus externes & billetterie en caisse** : `/api/caisse/{external-income,event-tickets}`.
- **F-FIN-08 — Comptes clients à crédit (plafonds, factures, règlements, relances)** : `/api/caisse/credit/*`, `lib/credit/process-credit.ts`, RPC `recompute_invoice_credit_state` & `mark_overdue_credit_invoices`.
- **F-FIN-09 — Dépenses, budgets & synthèse financière** : `/admin/finance`, `/api/expenses`, `/api/expenses/summary` (`AUTH/RBAC`).
- **F-FIN-10 — Clôture journalière, rapports & exports caisse** : `/api/caisse/{closing,reports,export,revenue/daily,session-financials}`.
- **F-FIN-11 — Matrice fiscale allemande & Audit Trail SHA-256** : `lib/compliance/de-fiscal-readiness.ts`, `lib/caisse/audit.ts`, `lib/security/hardening.ts`.

---

## 5. Événements Privés, BI, DataOps, MLOps, IA & Transversal (`F-EVT`, `F-BI`, `F-IA`, `F-TEC`)

- **Événements privés** : `/admin/events/private`, `/admin/events/[id]/scan`, `/api/admin/private-events/*`, devis `/api/events/private/[id]/quotes`, check-lists de préparation et cron rappels `/api/cron/private-event-reminders`.
- **Business Intelligence** : `/admin/bi` (`lib/bi/bi-engine.ts` — 5 KPI × 8 dimensions × 10 graphiques, BCG, NLG), `/admin/reports`, `/admin/insights`, `/admin/ops-hub` (`lib/ops/devops-dataops-mlops.ts`), `/admin/ai/analytics`, `/admin/ai/menu-engineering`.
- **DataOps & MLOps** : `lib/dataops/lineage.ts` v2.1, `scripts/run-dataops-audit.mjs`, `lib/ml/sales-forecast-model.ts` v2.1 (`/admin/ai/forecast`, `/api/ai/forecast`), `lib/mlops/mlflow-compatible.ts` (`/api/admin/mlops-experiment`).
- **Système Multi-Agents & AgentOps** : 24 pages `/admin/ai/*`, `/admin/copilot`, `/admin/agents`, `/api/ai/coordinator`, `/api/chatbot`, `lib/ai/agentops.ts` v2.2, `lib/ai/observability.ts`.
- **Transversal** : i18n 4 langues + RTL (`lib/i18n/`), sync temps réel (`BroadcastChannel` + Supabase Realtime), RBAC/RLS, DevSecOps + SBOM CycloneDX 1.5, CI/CD (`Jenkinsfile` + GitHub Actions).
