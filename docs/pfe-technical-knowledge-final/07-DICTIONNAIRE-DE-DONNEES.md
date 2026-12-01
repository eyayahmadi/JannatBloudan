# 07 — Dictionnaire de Données Exhaustif (PostgreSQL / Supabase)

> **Source vérifiée en lecture seule** : `96` scripts SQL analysés chronologiquement avec déduplication complète (`main` @ `85398e9`).  
> **Avertissement de rigueur** : ce schéma est reconstruit depuis l'ensemble des migrations SQL du dépôt ; la base Supabase distante n'étant pas joignable localement (`NXDOMAIN` sur `cddqfgiffgaztgkrcyep.supabase.co`), toute divergence manuelle appliquée hors migrations (ex. via le Studio Supabase) est signalée dans `21-CONTRADICTIONS-ET-LIMITES.md`.

---

## 1. Réconciliation des comptages SQL (Brut vs Dédupliqué Net)

| Objet PostgreSQL | Occurrences brutes dans 96 scripts SQL | **Comptage net dédupliqué vérifié** | Explication de l'écart |
|---|---:|---:|---|
| **Tables (`CREATE TABLE`)** | 134 | **114** (`0` supprimée) | Ré-exécutions idempotentes `IF NOT EXISTS` dans les scripts de consolidation |
| **Clés étrangères (`REFERENCES`)** | — | **212** | Dédupliquées par couple `(table.colonne -> table_cible.colonne)` |
| **Types énumérés (`CREATE TYPE ... ENUM`)** | 9 | **4** | Redéfinitions idempotentes |
| **Fonctions SQL / RPC** | 41 | **27** | Remplacements `CREATE OR REPLACE FUNCTION` |
| **Triggers** | 64 | **50** | Dédupliqués par couple `(table, nom_trigger)` |
| **Vues (`VIEW`)** | 26 | **18** | Remplacements `CREATE OR REPLACE VIEW` |
| **Index (`CREATE INDEX`)** | 226 | **194** | Index `IF NOT EXISTS` répétés entre migrations |
| **Tables avec RLS activé** | — | **35** | `ALTER TABLE ... ENABLE ROW LEVEL SECURITY` |
| **Politiques RLS (`CREATE POLICY`)** | 63 | **60** | Dédupliquées par `(table, nom_politique)` |

---

## 2. Types Énumérés SQL (4 uniques)

| Enum SQL | Valeurs exactes | Scripts sources |
|---|---|---|
| `station_type` | `KITCHEN`, `BAR`, `SHISHA` | `scripts/10-stations.sql`, `scripts/APPLY-TODAY.sql` |
| `station_item_status` | `new`, `preparing`, `ready`, `served`, `accepted`, `refused`, `replacement_requested`, `replaced`, `cancelled`, `waste` | `scripts/10-stations.sql`, `scripts/29-station-acceptance-and-availability.sql`, `scripts/APPLY-TODAY.sql` |
| `delivery_status` | `pending`, `assigned`, `picked_up`, `en_route`, `arrived`, `delivered`, `cancelled`, `problem` | `scripts/11-delivery-tracking.sql`, `scripts/APPLY-TODAY.sql` |
| `payment_status_type` | `pending`, `paid`, `cash_on_delivery`, `refunded` | `scripts/11-delivery-tracking.sql`, `scripts/APPLY-TODAY.sql` |

---

## 3. Catalogue Exhaustif des 114 Tables

| # | Table | Nb Col. | Clé Primaire | Nb FK | RLS | Créée / Modifiée dans |
|---:|---|---:|---|---:|:---:|---|
| 1 | `ab_test_results` | 9 | `id` | 3 | Non | `scripts/08-advanced.sql` |
| 2 | `ab_test_variants` | 5 | `id` | 1 | Non | `scripts/08-advanced.sql` |
| 3 | `ab_tests` | 14 | `id` | 1 | Non | `scripts/08-advanced.sql` |
| 4 | `agent_decisions` | 6 | `id` | 0 | Non | `scripts/04-qr-flow-and-ai-schema.sql, scripts/APPLY-ALL-NEW.sql` |
| 5 | `agent_executions` | 13 | `id` | 2 | Oui | `scripts/08-advanced.sql, scripts/08-advanced.sql` |
| 6 | `agent_feedback` | 9 | `id` | 2 | Oui | `scripts/08-advanced.sql, scripts/08-advanced.sql` |
| 7 | `ai_recommendations` | 6 | `id` | 2 | Non | `docs/DATABASE_SCHEMA.sql` |
| 8 | `anomalies_detected` | 16 | `id` | 1 | Oui | `scripts/08-advanced.sql, scripts/08-advanced.sql` |
| 9 | `attendance` | 10 | `id` | 2 | Oui | `scripts/08-advanced.sql, scripts/08-advanced.sql` |
| 10 | `audit_logs` | 12 | `id` | 1 | Oui | `scripts/08-advanced.sql, scripts/08-advanced.sql` |
| 11 | `budgets` | 6 | `id` | 1 | Non | `scripts/08-advanced.sql` |
| 12 | `caisse_intelligence_alerts` | 10 | `id` | 1 | Non | `scripts/14-caisse-intelligence-complete.sql` |
| 13 | `cash_day_closings` | 22 | `id` | 2 | Non | `scripts/14-caisse-intelligence-complete.sql` |
| 14 | `cash_register_movements` | 16 | `id` | 5 | Non | `scripts/13-cash-register-movements.sql, scripts/14-caisse-intelligence-complete.sql, scripts/17-sortie-caisse-trace.sql` |
| 15 | `categories` | 14 | `id` | 1 | Non | `docs/DATABASE_SCHEMA.sql, scripts/01-create-database-schema.sql, scripts/13-digital-menu-and-stock.sql` |
| 16 | `chat_sessions` | 7 | `session_id` | 0 | Oui | `scripts/04-qr-flow-and-ai-schema.sql, scripts/APPLY-ALL-NEW.sql, scripts/06-commercial-ready.sql` |
| 17 | `client_credit_limits` | 6 | `client_id` | 2 | Oui | `scripts/31-client-credit-and-station-revenue.sql, scripts/31-client-credit-and-station-revenue.sql` |
| 18 | `client_credit_payments` | 9 | `id` | 4 | Oui | `scripts/31-client-credit-and-station-revenue.sql, scripts/31-client-credit-and-station-revenue.sql` |
| 19 | `client_credit_reminders` | 9 | `id` | 3 | Oui | `scripts/31-client-credit-and-station-revenue.sql, scripts/31-client-credit-and-station-revenue.sql` |
| 20 | `client_memory` | 7 | `client_id` | 0 | Oui | `scripts/04-qr-flow-and-ai-schema.sql, scripts/APPLY-ALL-NEW.sql, scripts/06-commercial-ready.sql` |
| 21 | `client_memory_embeddings` | 8 | `id` | 1 | Oui | `scripts/08-advanced.sql, scripts/08-advanced.sql` |
| 22 | `coupons` | 9 | `code` | 3 | Non | `scripts/06-commercial-ready.sql` |
| 23 | `customer_journey_events` | 9 | `id` | 1 | Oui | `scripts/08-advanced.sql, scripts/08-advanced.sql` |
| 24 | `daily_metrics` | 12 | `day` | 1 | Non | `scripts/08-advanced.sql` |
| 25 | `delivery_trackings` | 28 | `id` | 2 | Non | `scripts/11-delivery-tracking.sql, scripts/APPLY-TODAY.sql` |
| 26 | `delivery_zones` | 8 | `id` | 1 | Non | `docs/DATABASE_SCHEMA.sql` |
| 27 | `drivers` | 13 | `id` | 1 | Non | `scripts/11-delivery-tracking.sql, scripts/APPLY-TODAY.sql` |
| 28 | `employee_advances` | 12 | `id` | 4 | Non | `scripts/14-caisse-intelligence-complete.sql` |
| 29 | `event_assignments` | 6 | `id` | 2 | Non | `scripts/08-advanced.sql` |
| 30 | `event_bookings` | 14 | `id` | 2 | Non | `docs/DATABASE_SCHEMA.sql` |
| 31 | `event_notification_log` | 6 | `id` | 2 | Non | `scripts/20-events-professional.sql` |
| 32 | `event_packages` | 13 | `id` | 0 | Non | `scripts/08-advanced.sql` |
| 33 | `event_preparation_items` | 11 | `id` | 2 | Oui | `scripts/19-private-events-calendar.sql, scripts/19-private-events-calendar.sql` |
| 34 | `event_quotes` | 18 | `id` | 1 | Oui | `scripts/08-advanced.sql, scripts/08-advanced.sql` |
| 35 | `event_reminder_log` | 7 | `id` | 1 | Oui | `scripts/19-private-events-calendar.sql, scripts/19-private-events-calendar.sql` |
| 36 | `event_requests` | 20 | `id` | 3 | Oui | `scripts/08-advanced.sql, scripts/08-advanced.sql` |
| 37 | `event_reservations` | 10 | `id` | 2 | Non | `scripts/01-create-database-schema.sql` |
| 38 | `event_tickets` | 24 | `code` | 1 | Oui | `scripts/04-qr-flow-and-ai-schema.sql, scripts/APPLY-ALL-NEW.sql, scripts/06-commercial-ready.sql` |
| 39 | `event_waitlist` | 13 | `id` | 1 | Non | `scripts/20-events-professional.sql` |
| 40 | `events` | 33 | `id` | 1 | Non | `docs/DATABASE_SCHEMA.sql, scripts/01-create-database-schema.sql, scripts/20-events-professional.sql` |
| 41 | `expense_categories` | 6 | `id` | 0 | Non | `scripts/08-advanced.sql` |
| 42 | `expenses` | 18 | `id` | 4 | Oui | `scripts/08-advanced.sql, scripts/08-advanced.sql, scripts/12-supplier-invoices.sql` |
| 43 | `external_cash_incomes` | 13 | `id` | 2 | Non | `scripts/28-external-cash-incomes.sql` |
| 44 | `finance_tax_settings` | 5 | `id` | 1 | Non | `scripts/14-caisse-intelligence-complete.sql` |
| 45 | `guest_sessions` | 7 | `id` | 1 | Non | `scripts/18-advanced-table-pos.sql` |
| 46 | `ingredients` | 13 | `id` | 0 | Non | `scripts/06-commercial-ready.sql` |
| 47 | `integrations` | 9 | `id` | 0 | Oui | `scripts/08-advanced.sql, scripts/08-advanced.sql` |
| 48 | `inventory_items` | 14 | `id` | 1 | Non | `docs/DATABASE_SCHEMA.sql` |
| 49 | `inventory_transactions` | 8 | `id` | 2 | Non | `docs/DATABASE_SCHEMA.sql` |
| 50 | `invoice_items` | 19 | `id` | 4 | Oui | `scripts/06-commercial-ready.sql, scripts/06-commercial-ready.sql, scripts/18-advanced-table-pos.sql` |
| 51 | `invoice_offer_redemptions` | 7 | `id` | 3 | Non | `scripts/18-advanced-table-pos.sql` |
| 52 | `invoices` | 41 | `id` | 6 | Oui | `scripts/06-commercial-ready.sql, scripts/06-commercial-ready.sql, scripts/14-caisse-intelligence-complete.sql` |
| 53 | `loyalty_accounts` | 8 | `user_id` | 1 | Oui | `scripts/06-commercial-ready.sql, scripts/06-commercial-ready.sql` |
| 54 | `loyalty_points` | 4 | `user_id` | 1 | Non | `docs/DATABASE_SCHEMA.sql` |
| 55 | `loyalty_rewards` | 10 | `id` | 1 | Non | `scripts/06-commercial-ready.sql` |
| 56 | `loyalty_transactions` | 9 | `id` | 2 | Oui | `docs/DATABASE_SCHEMA.sql, scripts/06-commercial-ready.sql, scripts/06-commercial-ready.sql` |
| 57 | `menu_homepage_sections` | 6 | `id` | 1 | Non | `scripts/58-menu-homepage-sections.sql` |
| 58 | `menu_item_addons` | 5 | `id` | 1 | Non | `docs/DATABASE_SCHEMA.sql` |
| 59 | `menu_item_variants` | 5 | `id` | 1 | Non | `docs/DATABASE_SCHEMA.sql` |
| 60 | `menu_items` | 17 | `id` | 2 | Non | `docs/DATABASE_SCHEMA.sql` |
| 61 | `model_registry` | 8 | `id` | 0 | Non | `scripts/08-advanced.sql` |
| 62 | `model_versions` | 13 | `id` | 3 | Non | `scripts/08-advanced.sql` |
| 63 | `notifications` | 13 | `id` | 2 | Oui | `docs/DATABASE_SCHEMA.sql, scripts/06-commercial-ready.sql, scripts/06-commercial-ready.sql` |
| 64 | `order_item_refusals` | 10 | `id` | 3 | Non | `scripts/29-station-acceptance-and-availability.sql` |
| 65 | `order_items` | 29 | `id` | 8 | Non | `docs/DATABASE_SCHEMA.sql, scripts/01-create-database-schema.sql, scripts/10-stations.sql` |
| 66 | `order_tracking` | 6 | `id` | 1 | Non | `docs/DATABASE_SCHEMA.sql` |
| 67 | `orders` | 38 | `id` | 7 | Non | `docs/DATABASE_SCHEMA.sql, scripts/01-create-database-schema.sql, scripts/04-qr-flow-and-ai-schema.sql` |
| 68 | `payments` | 19 | `id` | 5 | Oui | `scripts/06-commercial-ready.sql, scripts/06-commercial-ready.sql, scripts/18-advanced-table-pos.sql` |
| 69 | `private_event_status_history` | 7 | `id` | 2 | Oui | `scripts/19-private-events-calendar.sql, scripts/19-private-events-calendar.sql` |
| 70 | `product_analytics` | 7 | `product_id` | 1 | Non | `scripts/04-qr-flow-and-ai-schema.sql, scripts/APPLY-ALL-NEW.sql` |
| 71 | `product_ingredients` | 3 | `product_id, ingredient_id` | 2 | Non | `scripts/06-commercial-ready.sql` |
| 72 | `product_modifier_groups` | 8 | `id` | 1 | Non | `scripts/33-jannat-bloudan-menu.sql` |
| 73 | `product_modifiers` | 10 | `id` | 1 | Non | `scripts/33-jannat-bloudan-menu.sql, scripts/34-menu-cms.sql` |
| 74 | `product_recommendations` | 5 | `id` | 2 | Non | `scripts/34-menu-cms.sql` |
| 75 | `product_variant_groups` | 8 | `id` | 1 | Non | `scripts/33-jannat-bloudan-menu.sql` |
| 76 | `product_variants` | 9 | `id` | 1 | Non | `scripts/33-jannat-bloudan-menu.sql` |
| 77 | `products` | 31 | `id` | 1 | Non | `scripts/01-create-database-schema.sql, scripts/10-stations.sql, scripts/13-digital-menu-and-stock.sql` |
| 78 | `profiles` | 8 | `id` | 1 | Oui | `scripts/23-client-profiles-confirm.sql, scripts/23-client-profiles-confirm.sql` |
| 79 | `promotional_offers` | 27 | `id` | 1 | Non | `scripts/18-advanced-table-pos.sql, scripts/21-promotions-module.sql` |
| 80 | `promotions` | 19 | `id` | 2 | Non | `scripts/06-commercial-ready.sql` |
| 81 | `purchase_notification_seen` | 7 | `id` | 0 | Non | `scripts/30-purchases-to-plan.sql` |
| 82 | `purchase_recommendation_log` | 6 | `id` | 2 | Non | `scripts/30-purchases-to-plan.sql` |
| 83 | `purchases` | 10 | `id` | 2 | Non | `scripts/01-create-database-schema.sql` |
| 84 | `reorder_requests` | 34 | `id` | 10 | Non | `scripts/06-commercial-ready.sql, scripts/30-purchases-to-plan.sql` |
| 85 | `reservation_reminders` | 8 | `id` | 1 | Non | `scripts/06-commercial-ready.sql` |
| 86 | `reservations` | 18 | `id` | 3 | Non | `docs/DATABASE_SCHEMA.sql` |
| 87 | `restaurant_settings` | 6 | `key` | 1 | Oui | `scripts/08-advanced.sql, scripts/08-advanced.sql` |
| 88 | `restaurant_tables` | 17 | `id` | 0 | Non | `scripts/04-qr-flow-and-ai-schema.sql, scripts/APPLY-ALL-NEW.sql, scripts/24-restaurant-tables-qr-admin.sql` |
| 89 | `restaurants` | 13 | `id` | 0 | Non | `docs/DATABASE_SCHEMA.sql` |
| 90 | `reviews` | 17 | `id` | 4 | Oui | `scripts/06-commercial-ready.sql, scripts/06-commercial-ready.sql` |
| 91 | `sales_reports` | 12 | `id` | 1 | Non | `docs/DATABASE_SCHEMA.sql` |
| 92 | `schema_migrations` | 2 | `filename` | 0 | Non | `scripts/APPLY-MENU-MIGRATIONS-69-79.sql` |
| 93 | `shifts` | 10 | `id` | 1 | Oui | `scripts/08-advanced.sql, scripts/08-advanced.sql` |
| 94 | `staff` | 18 | `id` | 2 | Non | `docs/DATABASE_SCHEMA.sql, scripts/06-commercial-ready.sql` |
| 95 | `staff_profiles` | 12 | `id` | 1 | Non | `scripts/05-roles-and-auth-alignment.sql, scripts/APPLY-ALL-NEW.sql` |
| 96 | `station_availability` | 7 | `station` | 1 | Non | `scripts/29-station-acceptance-and-availability.sql` |
| 97 | `station_availability_log` | 8 | `id` | 1 | Non | `scripts/29-station-acceptance-and-availability.sql` |
| 98 | `stock_movements` | 11 | `id` | 3 | Non | `scripts/06-commercial-ready.sql` |
| 99 | `supplier_invoice_items` | 13 | `id` | 2 | Oui | `scripts/12-supplier-invoices.sql, scripts/12-supplier-invoices.sql` |
| 100 | `supplier_invoices` | 20 | `id` | 2 | Oui | `scripts/12-supplier-invoices.sql, scripts/12-supplier-invoices.sql` |
| 101 | `suppliers` | 8 | `id` | 0 | Oui | `scripts/12-supplier-invoices.sql, scripts/12-supplier-invoices.sql` |
| 102 | `table_alerts` | 11 | `id` | 5 | Oui | `scripts/04-qr-flow-and-ai-schema.sql, scripts/APPLY-ALL-NEW.sql, scripts/06-commercial-ready.sql` |
| 103 | `table_reservations` | 11 | `id` | 1 | Non | `scripts/01-create-database-schema.sql` |
| 104 | `table_session_merges` | 9 | `id` | 5 | Non | `scripts/27-table-session-merges.sql` |
| 105 | `table_session_transfers` | 7 | `id` | 4 | Non | `scripts/18-advanced-table-pos.sql` |
| 106 | `table_sessions` | 14 | `id` | 5 | Non | `docs/DATABASE_SCHEMA.sql, scripts/04-qr-flow-and-ai-schema.sql, scripts/APPLY-ALL-NEW.sql` |
| 107 | `table_transfers` | 7 | `id` | 4 | Non | `docs/DATABASE_SCHEMA.sql` |
| 108 | `tables` | 12 | `id` | 1 | Non | `docs/DATABASE_SCHEMA.sql` |
| 109 | `translation_cache` | 7 | `lookup_hash` | 0 | Oui | `scripts/16-translation-cache.sql, scripts/16-translation-cache.sql` |
| 110 | `user_addresses` | 11 | `id` | 1 | Non | `docs/DATABASE_SCHEMA.sql` |
| 111 | `user_interactions` | 5 | `id` | 2 | Non | `docs/DATABASE_SCHEMA.sql` |
| 112 | `user_preferences` | 8 | `user_id` | 1 | Non | `docs/DATABASE_SCHEMA.sql` |
| 113 | `user_roles` | 6 | `id` | 0 | Non | `scripts/01-create-database-schema.sql, scripts/05-roles-and-auth-alignment.sql, scripts/APPLY-ALL-NEW.sql` |
| 114 | `users` | 19 | `id` | 1 | Non | `docs/DATABASE_SCHEMA.sql, scripts/01-create-database-schema.sql, scripts/05-roles-and-auth-alignment.sql` |

### 3.1 Détail des colonnes par table (114 tables)

#### `public.ab_test_results` (9 colonnes · RLS : Non activé dans migrations)
- **Sources** : `scripts/08-advanced.sql`

| Colonne | Type | NOT NULL | PK / UK | Référence FK | Défaut |
|---|---|:---:|:---:|---|---|
| `id` | `UUID` | Oui | PK | — | — |
| `test_id` | `UUID` | Non | — | `ab_tests(id)` | — |
| `variant_id` | `UUID` | Non | — | `ab_test_variants(id)` | — |
| `user_id` | `UUID` | Non | — | `users(id)` | — |
| `session_id` | `VARCHAR(100)` | Non | — | — | — |
| `exposed_at` | `TIMESTAMP WITH TIME ZONE` | Non | — | — | — |
| `converted` | `BOOLEAN` | Non | — | — | — |
| `metric_value` | `DECIMAL(12,4)` | Non | — | — | — |
| `metadata` | `JSONB` | Non | — | — | — |

#### `public.ab_test_variants` (5 colonnes · RLS : Non activé dans migrations)
- **Sources** : `scripts/08-advanced.sql`

| Colonne | Type | NOT NULL | PK / UK | Référence FK | Défaut |
|---|---|:---:|:---:|---|---|
| `id` | `UUID` | Oui | PK | — | — |
| `test_id` | `UUID` | Non | — | `ab_tests(id)` | — |
| `name` | `VARCHAR(50)` | Oui | — | — | — |
| `config` | `JSONB` | Non | — | — | — |
| `created_at` | `TIMESTAMP WITH TIME ZONE` | Non | — | — | — |

#### `public.ab_tests` (14 colonnes · RLS : Non activé dans migrations)
- **Sources** : `scripts/08-advanced.sql`

| Colonne | Type | NOT NULL | PK / UK | Référence FK | Défaut |
|---|---|:---:|:---:|---|---|
| `id` | `UUID` | Oui | PK | — | — |
| `name` | `VARCHAR(150)` | Oui | UK | — | — |
| `description` | `TEXT` | Non | — | — | — |
| `hypothesis` | `TEXT` | Non | — | — | — |
| `metric` | `VARCHAR(100)` | Non | — | — | — |
| `traffic_split` | `JSONB` | Non | — | — | — |
| `status` | `VARCHAR(20)` | Non | — | — | — |
| `starts_at` | `TIMESTAMP WITH TIME ZONE` | Non | — | — | — |
| `ends_at` | `TIMESTAMP WITH TIME ZONE` | Non | — | — | — |
| `winner` | `VARCHAR(50)` | Non | — | — | — |
| `confidence` | `DECIMAL(5,4)` | Non | — | — | — |
| `created_by` | `UUID` | Non | — | `users(id)` | — |
| `created_at` | `TIMESTAMP WITH TIME ZONE` | Non | — | — | — |
| `updated_at` | `TIMESTAMP WITH TIME ZONE` | Non | — | — | — |

#### `public.agent_decisions` (6 colonnes · RLS : Non activé dans migrations)
- **Sources** : `scripts/04-qr-flow-and-ai-schema.sql`, `scripts/APPLY-ALL-NEW.sql`

| Colonne | Type | NOT NULL | PK / UK | Référence FK | Défaut |
|---|---|:---:|:---:|---|---|
| `id` | `UUID` | Oui | PK | — | — |
| `agent` | `VARCHAR(50)` | Oui | — | — | — |
| `action` | `VARCHAR(100)` | Oui | — | — | — |
| `payload` | `JSONB` | Non | — | — | — |
| `applied` | `BOOLEAN` | Non | — | — | — |
| `created_at` | `TIMESTAMP WITH TIME ZONE` | Non | — | — | — |

#### `public.agent_executions` (13 colonnes · RLS : Activé)
- **Sources** : `scripts/08-advanced.sql` · Altérée : `scripts/08-advanced.sql`

| Colonne | Type | NOT NULL | PK / UK | Référence FK | Défaut |
|---|---|:---:|:---:|---|---|
| `id` | `UUID` | Oui | PK | — | — |
| `agent_name` | `VARCHAR(100)` | Oui | — | — | — |
| `model_version_id` | `UUID` | Non | — | `model_versions(id)` | — |
| `input` | `JSONB` | Non | — | — | — |
| `output` | `JSONB` | Non | — | — | — |
| `latency_ms` | `INTEGER` | Non | — | — | — |
| `tokens_used` | `INTEGER` | Non | — | — | — |
| `cost_usd` | `DECIMAL(10,6)` | Non | — | — | — |
| `status` | `VARCHAR(20)` | Non | — | — | — |
| `error_message` | `TEXT` | Non | — | — | — |
| `user_id` | `UUID` | Non | — | `users(id)` | — |
| `trace_id` | `VARCHAR(100)` | Non | — | — | — |
| `created_at` | `TIMESTAMP WITH TIME ZONE` | Non | — | — | — |

#### `public.agent_feedback` (9 colonnes · RLS : Activé)
- **Sources** : `scripts/08-advanced.sql` · Altérée : `scripts/08-advanced.sql`

| Colonne | Type | NOT NULL | PK / UK | Référence FK | Défaut |
|---|---|:---:|:---:|---|---|
| `id` | `UUID` | Oui | PK | — | — |
| `execution_id` | `UUID` | Non | — | `agent_executions(id)` | — |
| `agent_name` | `VARCHAR(100)` | Non | — | — | — |
| `user_id` | `UUID` | Non | — | `users(id)` | — |
| `reward` | `DECIMAL(5,3)` | Non | — | — | — |
| `feedback_type` | `VARCHAR(30)` | Non | — | — | — |
| `signal_source` | `VARCHAR(30)` | Non | — | — | — |
| `metadata` | `JSONB` | Non | — | — | — |
| `created_at` | `TIMESTAMP WITH TIME ZONE` | Non | — | — | — |

#### `public.ai_recommendations` (6 colonnes · RLS : Non activé dans migrations)
- **Sources** : `docs/DATABASE_SCHEMA.sql`

| Colonne | Type | NOT NULL | PK / UK | Référence FK | Défaut |
|---|---|:---:|:---:|---|---|
| `id` | `UUID` | Oui | PK | — | — |
| `user_id` | `UUID` | Non | — | `users(id)` | — |
| `menu_item_id` | `UUID` | Non | — | `menu_items(id)` | — |
| `score` | `DECIMAL(5, 4)` | Non | — | — | — |
| `reason` | `TEXT` | Non | — | — | — |
| `created_at` | `TIMESTAMP` | Non | — | — | — |

#### `public.anomalies_detected` (16 colonnes · RLS : Activé)
- **Sources** : `scripts/08-advanced.sql` · Altérée : `scripts/08-advanced.sql`

| Colonne | Type | NOT NULL | PK / UK | Référence FK | Défaut |
|---|---|:---:|:---:|---|---|
| `id` | `UUID` | Oui | PK | — | — |
| `anomaly_type` | `VARCHAR(50)` | Oui | — | — | — |
| `severity` | `VARCHAR(20)` | Oui | — | — | — |
| `entity_type` | `VARCHAR(50)` | Non | — | — | — |
| `entity_id` | `VARCHAR(100)` | Non | — | — | — |
| `description` | `TEXT` | Non | — | — | — |
| `detection_agent` | `VARCHAR(100)` | Non | — | — | — |
| `detection_score` | `DECIMAL(5,4)` | Non | — | — | — |
| `suggested_action` | `TEXT` | Non | — | — | — |
| `status` | `VARCHAR(20)` | Non | — | — | — |
| `resolved_by` | `UUID` | Non | — | `users(id)` | — |
| `resolved_at` | `TIMESTAMP WITH TIME ZONE` | Non | — | — | — |
| `resolution_notes` | `TEXT` | Non | — | — | — |
| `metadata` | `JSONB` | Non | — | — | — |
| `created_at` | `TIMESTAMP WITH TIME ZONE` | Non | — | — | — |
| `updated_at` | `TIMESTAMP WITH TIME ZONE` | Non | — | — | — |

#### `public.attendance` (10 colonnes · RLS : Activé)
- **Sources** : `scripts/08-advanced.sql` · Altérée : `scripts/08-advanced.sql`

| Colonne | Type | NOT NULL | PK / UK | Référence FK | Défaut |
|---|---|:---:|:---:|---|---|
| `id` | `UUID` | Oui | PK | — | — |
| `staff_id` | `UUID` | Non | — | `users(id)` | — |
| `shift_id` | `UUID` | Non | — | `shifts(id)` | — |
| `check_in_at` | `TIMESTAMP WITH TIME ZONE` | Non | — | — | — |
| `check_out_at` | `TIMESTAMP WITH TIME ZONE` | Non | — | — | — |
| `break_minutes` | `INTEGER` | Non | — | — | — |
| `total_hours` | `DECIMAL(5,2)` | Non | — | — | — |
| `status` | `VARCHAR(20)` | Non | — | — | — |
| `notes` | `TEXT` | Non | — | — | — |
| `created_at` | `TIMESTAMP WITH TIME ZONE` | Non | — | — | — |

#### `public.audit_logs` (12 colonnes · RLS : Activé)
- **Sources** : `scripts/08-advanced.sql` · Altérée : `scripts/08-advanced.sql`

| Colonne | Type | NOT NULL | PK / UK | Référence FK | Défaut |
|---|---|:---:|:---:|---|---|
| `id` | `BIGSERIAL` | Oui | PK | — | — |
| `user_id` | `UUID` | Non | — | `users(id)` | — |
| `user_email` | `VARCHAR(255)` | Non | — | — | — |
| `action` | `VARCHAR(50)` | Oui | — | — | — |
| `entity_type` | `VARCHAR(50)` | Non | — | — | — |
| `entity_id` | `VARCHAR(100)` | Non | — | — | — |
| `old_values` | `JSONB` | Non | — | — | — |
| `new_values` | `JSONB` | Non | — | — | — |
| `ip_address` | `INET` | Non | — | — | — |
| `user_agent` | `TEXT` | Non | — | — | — |
| `metadata` | `JSONB` | Non | — | — | — |
| `created_at` | `TIMESTAMP WITH TIME ZONE` | Non | — | — | — |

#### `public.budgets` (6 colonnes · RLS : Non activé dans migrations)
- **Sources** : `scripts/08-advanced.sql`

| Colonne | Type | NOT NULL | PK / UK | Référence FK | Défaut |
|---|---|:---:|:---:|---|---|
| `id` | `UUID` | Oui | PK | — | — |
| `category_id` | `UUID` | Non | — | `expense_categories(id)` | — |
| `month` | `DATE` | Oui | — | — | — |
| `planned_amount` | `DECIMAL(12,2)` | Oui | — | — | — |
| `notes` | `TEXT` | Non | — | — | — |
| `created_at` | `TIMESTAMP WITH TIME ZONE` | Non | — | — | — |

#### `public.caisse_intelligence_alerts` (10 colonnes · RLS : Non activé dans migrations)
- **Sources** : `scripts/14-caisse-intelligence-complete.sql`
- **Contraintes CHECK** : `severity: CHECK (severity IN ('info', 'warning', 'critical'))`

| Colonne | Type | NOT NULL | PK / UK | Référence FK | Défaut |
|---|---|:---:|:---:|---|---|
| `id` | `UUID` | Oui | PK | — | — |
| `severity` | `VARCHAR(12)` | Oui | — | — | `'warning'` |
| `code` | `VARCHAR(64)` | Oui | — | — | — |
| `message` | `TEXT` | Oui | — | — | — |
| `payload` | `JSONB` | Non | — | — | — |
| `business_date` | `DATE` | Non | — | — | — |
| `resolved` | `BOOLEAN` | Non | — | — | — |
| `resolved_by` | `UUID` | Non | — | `users(id)` | — |
| `resolved_at` | `TIMESTAMPTZ` | Non | — | — | — |
| `created_at` | `TIMESTAMPTZ` | Oui | — | — | — |

#### `public.cash_day_closings` (22 colonnes · RLS : Non activé dans migrations)
- **Sources** : `scripts/14-caisse-intelligence-complete.sql`

| Colonne | Type | NOT NULL | PK / UK | Référence FK | Défaut |
|---|---|:---:|:---:|---|---|
| `id` | `UUID` | Oui | PK | — | — |
| `business_date` | `DATE` | Oui | UK | — | — |
| `total_sales` | `NUMERIC(14, 2)` | Oui | — | — | — |
| `total_cash_payments` | `NUMERIC(14, 2)` | Oui | — | — | — |
| `total_card_payments` | `NUMERIC(14, 2)` | Oui | — | — | — |
| `total_online_payments` | `NUMERIC(14, 2)` | Oui | — | — | — |
| `total_sorties_caisse` | `NUMERIC(14, 2)` | Oui | — | — | — |
| `total_avances_salaires` | `NUMERIC(14, 2)` | Oui | — | — | — |
| `open_invoices_count` | `INTEGER` | Non | — | — | — |
| `paid_invoices_count` | `INTEGER` | Non | — | — | — |
| `cancelled_invoices_count` | `INTEGER` | Non | — | — | — |
| `cash_expected_system` | `NUMERIC(14, 2)` | Non | — | — | — |
| `cash_counted_physical` | `NUMERIC(14, 2)` | Non | — | — | — |
| `cash_declared_official` | `NUMERIC(14, 2)` | Non | — | — | — |
| `cash_internal_residual` | `NUMERIC(14, 2)` | Non | — | — | — |
| `counted_vs_expected_gap` | `NUMERIC(14, 2)` | Non | — | — | — |
| `declaration_comment` | `TEXT` | Non | — | — | — |
| `declared_entered_by` | `UUID` | Non | — | `users(id)` | — |
| `declared_entered_at` | `TIMESTAMPTZ` | Non | — | — | — |
| `closed_by` | `UUID` | Non | — | `users(id)` | — |
| `closed_at` | `TIMESTAMPTZ` | Oui | — | — | — |
| `finalized` | `BOOLEAN` | Non | — | — | — |

#### `public.cash_register_movements` (16 colonnes · RLS : Non activé dans migrations)
- **Sources** : `scripts/13-cash-register-movements.sql` · Altérée : `scripts/14-caisse-intelligence-complete.sql`, `scripts/17-sortie-caisse-trace.sql`, `scripts/28-external-cash-incomes.sql`
- **Contraintes CHECK** : `kind: CHECK (kind IN ( 'sortie_caisse', 'avance_client', 'ajustement' )) ; amount: CHECK (amount > 0) ; kind IN ( 'sortie_caisse', 'avance_client', 'ajustement', 'avance_salaire' ) ; kind IN ( 'sortie_caisse', 'avance_client', 'ajustement', 'avance_salaire', 'annulation_sortie' )`

| Colonne | Type | NOT NULL | PK / UK | Référence FK | Défaut |
|---|---|:---:|:---:|---|---|
| `id` | `UUID` | Oui | PK | — | — |
| `kind` | `VARCHAR(32)` | Oui | — | — | — |
| `amount` | `DECIMAL(12, 2)` | Oui | — | — | — |
| `currency` | `VARCHAR(6)` | Non | — | — | — |
| `description` | `TEXT` | Oui | — | — | — |
| `attachment_url` | `TEXT` | Non | — | — | — |
| `meta` | `JSONB` | Non | — | — | — |
| `performed_by` | `UUID` | Non | — | `users(id)` | — |
| `created_at` | `TIMESTAMP WITH TIME ZONE` | Non | — | — | — |
| `validated_by` | `UUID` | Non | — | `users(id)` | — |
| `beneficiary_user_id` | `UUID` | Non | — | `users(id)` | — |
| `linked_expense_id` | `UUID` | Non | — | `expenses(id)` | — |
| `movement_at` | `TIMESTAMPTZ` | Non | — | — | — |
| `beneficiary_display_name` | `TEXT` | Non | — | — | — |
| `beneficiary_role_label` | `TEXT` | Non | — | — | — |
| `reverses_movement_id` | `UUID` | Non | — | `cash_register_movements(id)` | — |

#### `public.categories` (14 colonnes · RLS : Non activé dans migrations)
- **Sources** : `docs/DATABASE_SCHEMA.sql`, `scripts/01-create-database-schema.sql` · Altérée : `scripts/13-digital-menu-and-stock.sql`, `scripts/22-categories-menu-columns.sql`, `scripts/69-menu-unified-catalog.sql`, `scripts/APPLY-MENU-MIGRATIONS-69-79.sql`

| Colonne | Type | NOT NULL | PK / UK | Référence FK | Défaut |
|---|---|:---:|:---:|---|---|
| `id` | `UUID` | Oui | PK | — | — |
| `restaurant_id` | `UUID` | Non | — | `restaurants(id)` | — |
| `name` | `VARCHAR(100)` | Oui | UK | — | — |
| `description` | `TEXT` | Non | — | — | — |
| `display_order` | `INT` | Oui | — | — | — |
| `is_active` | `BOOLEAN` | Oui | — | — | — |
| `created_at` | `TIMESTAMP WITH TIME ZONE` | Non | — | — | — |
| `slug` | `VARCHAR(100)` | Oui | UK | — | — |
| `section` | `VARCHAR(32)` | Oui | — | — | — |
| `name_ar` | `VARCHAR(200)` | Non | — | — | — |
| `icon_emoji` | `VARCHAR(20)` | Non | — | — | — |
| `deleted_at` | `TIMESTAMPTZ` | Non | — | — | — |
| `nav_group` | `VARCHAR(50)` | Non | — | — | — |
| `card_gradient` | `VARCHAR(200)` | Non | — | — | — |

#### `public.chat_sessions` (7 colonnes · RLS : Activé)
- **Sources** : `scripts/04-qr-flow-and-ai-schema.sql`, `scripts/APPLY-ALL-NEW.sql` · Altérée : `scripts/06-commercial-ready.sql`

| Colonne | Type | NOT NULL | PK / UK | Référence FK | Défaut |
|---|---|:---:|:---:|---|---|
| `session_id` | `TEXT` | Oui | PK | — | — |
| `client_id` | `TEXT` | Non | — | — | — |
| `messages` | `JSONB` | Oui | — | — | — |
| `lang` | `VARCHAR(10)` | Non | — | — | — |
| `last_intent` | `VARCHAR(50)` | Non | — | — | — |
| `sentiment` | `DECIMAL(4,2)` | Non | — | — | — |
| `updated_at` | `TIMESTAMP WITH TIME ZONE` | Non | — | — | — |

#### `public.client_credit_limits` (6 colonnes · RLS : Activé)
- **Sources** : `scripts/31-client-credit-and-station-revenue.sql` · Altérée : `scripts/31-client-credit-and-station-revenue.sql`

| Colonne | Type | NOT NULL | PK / UK | Référence FK | Défaut |
|---|---|:---:|:---:|---|---|
| `client_id` | `UUID` | Oui | PK | `users(id)` | — |
| `credit_limit` | `DECIMAL(10,2)` | Oui | — | — | — |
| `blocked` | `BOOLEAN` | Oui | — | — | — |
| `reason` | `TEXT` | Non | — | — | — |
| `updated_by` | `UUID` | Non | — | `users(id)` | — |
| `updated_at` | `TIMESTAMPTZ` | Oui | — | — | — |

#### `public.client_credit_payments` (9 colonnes · RLS : Activé)
- **Sources** : `scripts/31-client-credit-and-station-revenue.sql` · Altérée : `scripts/31-client-credit-and-station-revenue.sql`
- **Contraintes CHECK** : `amount: CHECK (amount > 0) ; method: CHECK (method IN ('cash', 'card', 'online', 'bank_transfer', 'wallet', 'other'))`

| Colonne | Type | NOT NULL | PK / UK | Référence FK | Défaut |
|---|---|:---:|:---:|---|---|
| `id` | `UUID` | Oui | PK | — | — |
| `invoice_id` | `VARCHAR(40)` | Oui | — | `invoices(id)` | — |
| `client_id` | `UUID` | Non | — | `users(id)` | — |
| `amount` | `DECIMAL(10,2)` | Oui | — | — | — |
| `method` | `VARCHAR(30)` | Oui | — | — | — |
| `payment_id` | `UUID` | Non | — | `payments(id)` | — |
| `note` | `TEXT` | Non | — | — | — |
| `recorded_by` | `UUID` | Non | — | `users(id)` | — |
| `recorded_at` | `TIMESTAMPTZ` | Oui | — | — | — |

#### `public.client_credit_reminders` (9 colonnes · RLS : Activé)
- **Sources** : `scripts/31-client-credit-and-station-revenue.sql` · Altérée : `scripts/31-client-credit-and-station-revenue.sql`
- **Contraintes CHECK** : `channel: CHECK (channel IN ('manual', 'email', 'sms', 'whatsapp', 'phone'))`

| Colonne | Type | NOT NULL | PK / UK | Référence FK | Défaut |
|---|---|:---:|:---:|---|---|
| `id` | `UUID` | Oui | PK | — | — |
| `invoice_id` | `VARCHAR(40)` | Non | — | `invoices(id)` | — |
| `client_id` | `UUID` | Non | — | `users(id)` | — |
| `channel` | `VARCHAR(20)` | Oui | — | — | `'manual'` |
| `message` | `TEXT` | Non | — | — | — |
| `sent_by` | `UUID` | Non | — | `users(id)` | — |
| `sent_at` | `TIMESTAMPTZ` | Oui | — | — | — |
| `success` | `BOOLEAN` | Non | — | — | — |
| `error` | `TEXT` | Non | — | — | — |

#### `public.client_memory` (7 colonnes · RLS : Activé)
- **Sources** : `scripts/04-qr-flow-and-ai-schema.sql`, `scripts/APPLY-ALL-NEW.sql` · Altérée : `scripts/06-commercial-ready.sql`

| Colonne | Type | NOT NULL | PK / UK | Référence FK | Défaut |
|---|---|:---:|:---:|---|---|
| `client_id` | `TEXT` | Oui | PK | — | — |
| `taste_vector` | `JSONB` | Non | — | — | — |
| `order_summaries` | `JSONB` | Non | — | — | — |
| `reactions` | `JSONB` | Non | — | — | — |
| `chunks` | `JSONB` | Non | — | — | — |
| `learning_score` | `DECIMAL(5,2)` | Non | — | — | — |
| `updated_at` | `TIMESTAMP WITH TIME ZONE` | Non | — | — | — |

#### `public.client_memory_embeddings` (8 colonnes · RLS : Activé)
- **Sources** : `scripts/08-advanced.sql` · Altérée : `scripts/08-advanced.sql`

| Colonne | Type | NOT NULL | PK / UK | Référence FK | Défaut |
|---|---|:---:|:---:|---|---|
| `id` | `UUID` | Oui | PK | — | — |
| `user_id` | `UUID` | Non | — | `users(id)` | — |
| `chunk_text` | `TEXT` | Oui | — | — | — |
| `embedding` | `vector(1536)` | Non | — | — | — |
| `source` | `VARCHAR(50)` | Non | — | — | — |
| `source_id` | `VARCHAR(100)` | Non | — | — | — |
| `metadata` | `JSONB` | Non | — | — | — |
| `created_at` | `TIMESTAMP WITH TIME ZONE` | Non | — | — | — |

#### `public.coupons` (9 colonnes · RLS : Non activé dans migrations)
- **Sources** : `scripts/06-commercial-ready.sql`

| Colonne | Type | NOT NULL | PK / UK | Référence FK | Défaut |
|---|---|:---:|:---:|---|---|
| `code` | `VARCHAR(50)` | Oui | PK | — | — |
| `promotion_id` | `UUID` | Non | — | `promotions(id)` | — |
| `user_id` | `UUID` | Non | — | `users(id)` | — |
| `discount_type` | `VARCHAR(20)` | Non | — | — | — |
| `discount_value` | `DECIMAL(10,2)` | Oui | — | — | — |
| `valid_until` | `TIMESTAMP WITH TIME ZONE` | Non | — | — | — |
| `used_at` | `TIMESTAMP WITH TIME ZONE` | Non | — | — | — |
| `used_on_order` | `UUID` | Non | — | `orders(id)` | — |
| `created_at` | `TIMESTAMP WITH TIME ZONE` | Non | — | — | — |

#### `public.customer_journey_events` (9 colonnes · RLS : Activé)
- **Sources** : `scripts/08-advanced.sql` · Altérée : `scripts/08-advanced.sql`

| Colonne | Type | NOT NULL | PK / UK | Référence FK | Défaut |
|---|---|:---:|:---:|---|---|
| `id` | `BIGSERIAL` | Oui | PK | — | — |
| `user_id` | `UUID` | Non | — | `users(id)` | — |
| `session_id` | `VARCHAR(100)` | Non | — | — | — |
| `event_name` | `VARCHAR(100)` | Oui | — | — | — |
| `event_category` | `VARCHAR(50)` | Non | — | — | — |
| `source` | `VARCHAR(50)` | Non | — | — | — |
| `device` | `VARCHAR(30)` | Non | — | — | — |
| `properties` | `JSONB` | Non | — | — | — |
| `created_at` | `TIMESTAMP WITH TIME ZONE` | Non | — | — | — |

#### `public.daily_metrics` (12 colonnes · RLS : Non activé dans migrations)
- **Sources** : `scripts/08-advanced.sql`

| Colonne | Type | NOT NULL | PK / UK | Référence FK | Défaut |
|---|---|:---:|:---:|---|---|
| `day` | `DATE` | Oui | PK | — | — |
| `orders_count` | `INTEGER` | Non | — | — | — |
| `revenue` | `DECIMAL(12,2)` | Non | — | — | — |
| `new_customers` | `INTEGER` | Non | — | — | — |
| `avg_order_value` | `DECIMAL(10,2)` | Non | — | — | — |
| `avg_prep_time` | `INTEGER` | Non | — | — | — |
| `top_product_id` | `UUID` | Non | — | `products(id)` | — |
| `cancelled_count` | `INTEGER` | Non | — | — | — |
| `rush_hours` | `JSONB` | Non | — | — | — |
| `satisfaction` | `DECIMAL(3,2)` | Non | — | — | — |
| `waste_amount` | `DECIMAL(10,2)` | Non | — | — | — |
| `computed_at` | `TIMESTAMP WITH TIME ZONE` | Non | — | — | — |

#### `public.delivery_trackings` (28 colonnes · RLS : Non activé dans migrations)
- **Sources** : `scripts/11-delivery-tracking.sql`, `scripts/APPLY-TODAY.sql`

| Colonne | Type | NOT NULL | PK / UK | Référence FK | Défaut |
|---|---|:---:|:---:|---|---|
| `id` | `uuid` | Oui | PK | — | — |
| `order_id` | `uuid` | Non | — | `orders(id)` | — |
| `order_number` | `text` | Oui | — | — | — |
| `driver_id` | `uuid` | Non | — | `drivers(id)` | — |
| `customer_name` | `text` | Oui | — | — | — |
| `customer_phone` | `text` | Non | — | — | — |
| `delivery_address` | `text` | Oui | — | — | — |
| `delivery_notes` | `text` | Non | — | — | — |
| `pickup_lat` | `double precision` | Oui | — | — | — |
| `pickup_lng` | `double precision` | Oui | — | — | — |
| `delivery_lat` | `double precision` | Oui | — | — | — |
| `delivery_lng` | `double precision` | Oui | — | — | — |
| `driver_lat` | `double precision` | Non | — | — | — |
| `driver_lng` | `double precision` | Non | — | — | — |
| `status` | `delivery_status` | Oui | — | — | — |
| `payment_status` | `payment_status_type` | Oui | — | — | — |
| `total_amount` | `numeric(10,2)` | Oui | — | — | — |
| `estimated_minutes` | `integer` | Non | — | — | — |
| `assigned_at` | `timestamptz` | Non | — | — | — |
| `picked_up_at` | `timestamptz` | Non | — | — | — |
| `en_route_at` | `timestamptz` | Non | — | — | — |
| `arrived_at` | `timestamptz` | Non | — | — | — |
| `delivered_at` | `timestamptz` | Non | — | — | — |
| `cancelled_at` | `timestamptz` | Non | — | — | — |
| `problem_at` | `timestamptz` | Non | — | — | — |
| `position_updated_at` | `timestamptz` | Non | — | — | — |
| `created_at` | `timestamptz` | Oui | — | — | — |
| `updated_at` | `timestamptz` | Oui | — | — | — |

#### `public.delivery_zones` (8 colonnes · RLS : Non activé dans migrations)
- **Sources** : `docs/DATABASE_SCHEMA.sql`

| Colonne | Type | NOT NULL | PK / UK | Référence FK | Défaut |
|---|---|:---:|:---:|---|---|
| `id` | `UUID` | Oui | PK | — | — |
| `restaurant_id` | `UUID` | Non | — | `restaurants(id)` | — |
| `name` | `VARCHAR(100)` | Non | — | — | — |
| `polygon` | `GEOGRAPHY(POLYGON, 4326)` | Non | — | — | — |
| `delivery_fee` | `DECIMAL(10, 2)` | Non | — | — | — |
| `min_order_amount` | `DECIMAL(10, 2)` | Non | — | — | — |
| `estimated_delivery_time` | `INT` | Non | — | — | — |
| `is_active` | `BOOLEAN` | Non | — | — | — |

#### `public.drivers` (13 colonnes · RLS : Non activé dans migrations)
- **Sources** : `scripts/11-delivery-tracking.sql`, `scripts/APPLY-TODAY.sql`

| Colonne | Type | NOT NULL | PK / UK | Référence FK | Défaut |
|---|---|:---:|:---:|---|---|
| `id` | `uuid` | Oui | PK | — | — |
| `user_id` | `uuid` | Non | — | `auth.users(id)` | — |
| `full_name` | `text` | Oui | — | — | — |
| `phone` | `text` | Non | — | — | — |
| `photo_url` | `text` | Non | — | — | — |
| `vehicle_type` | `text` | Non | — | — | — |
| `is_online` | `boolean` | Non | — | — | — |
| `current_lat` | `double precision` | Non | — | — | — |
| `current_lng` | `double precision` | Non | — | — | — |
| `rating` | `numeric(3,2)` | Non | — | — | — |
| `total_deliveries` | `integer` | Non | — | — | — |
| `created_at` | `timestamptz` | Oui | — | — | — |
| `updated_at` | `timestamptz` | Oui | — | — | — |

#### `public.employee_advances` (12 colonnes · RLS : Non activé dans migrations)
- **Sources** : `scripts/14-caisse-intelligence-complete.sql`
- **Contraintes CHECK** : `amount: CHECK (amount > 0) ; status: CHECK (status IN ('pending', 'approved', 'rejected', 'deducted', 'cancelled'))`

| Colonne | Type | NOT NULL | PK / UK | Référence FK | Défaut |
|---|---|:---:|:---:|---|---|
| `id` | `UUID` | Oui | PK | — | — |
| `staff_id` | `UUID` | Oui | — | `staff(id)` | — |
| `amount` | `NUMERIC(12, 2)` | Oui | — | — | — |
| `reason` | `TEXT` | Oui | — | — | — |
| `advance_date` | `DATE` | Oui | — | — | — |
| `status` | `VARCHAR(20)` | Oui | — | — | `'pending'` |
| `approved_by` | `UUID` | Non | — | `users(id)` | — |
| `approved_at` | `TIMESTAMPTZ` | Non | — | — | — |
| `cash_movement_id` | `UUID` | Non | — | `cash_register_movements(id)` | — |
| `notes` | `TEXT` | Non | — | — | — |
| `created_at` | `TIMESTAMPTZ` | Oui | — | — | — |
| `created_by` | `UUID` | Non | — | `users(id)` | — |

#### `public.event_assignments` (6 colonnes · RLS : Non activé dans migrations)
- **Sources** : `scripts/08-advanced.sql`

| Colonne | Type | NOT NULL | PK / UK | Référence FK | Défaut |
|---|---|:---:|:---:|---|---|
| `id` | `UUID` | Oui | PK | — | — |
| `request_id` | `UUID` | Non | — | `event_requests(id)` | — |
| `staff_id` | `UUID` | Non | — | `users(id)` | — |
| `role` | `VARCHAR(30)` | Non | — | — | — |
| `notes` | `TEXT` | Non | — | — | — |
| `created_at` | `TIMESTAMP WITH TIME ZONE` | Non | — | — | — |

#### `public.event_bookings` (14 colonnes · RLS : Non activé dans migrations)
- **Sources** : `docs/DATABASE_SCHEMA.sql`

| Colonne | Type | NOT NULL | PK / UK | Référence FK | Défaut |
|---|---|:---:|:---:|---|---|
| `id` | `UUID` | Oui | PK | — | — |
| `event_id` | `UUID` | Non | — | `events(id)` | — |
| `user_id` | `UUID` | Non | — | `users(id)` | — |
| `guest_count` | `INT` | Oui | — | — | — |
| `total_amount` | `DECIMAL(10, 2)` | Oui | — | — | — |
| `status` | `VARCHAR(50)` | Non | — | — | — |
| `customer_name` | `VARCHAR(255)` | Non | — | — | — |
| `customer_email` | `VARCHAR(255)` | Non | — | — | — |
| `customer_phone` | `VARCHAR(20)` | Non | — | — | — |
| `special_requests` | `TEXT` | Non | — | — | — |
| `payment_status` | `VARCHAR(50)` | Non | — | — | — |
| `payment_intent_id` | `VARCHAR(255)` | Non | — | — | — |
| `confirmed_at` | `TIMESTAMP` | Non | — | — | — |
| `created_at` | `TIMESTAMP` | Non | — | — | — |

#### `public.event_notification_log` (6 colonnes · RLS : Non activé dans migrations)
- **Sources** : `scripts/20-events-professional.sql`

| Colonne | Type | NOT NULL | PK / UK | Référence FK | Défaut |
|---|---|:---:|:---:|---|---|
| `id` | `UUID` | Oui | PK | — | — |
| `event_id` | `UUID` | Non | — | `events(id)` | — |
| `waitlist_id` | `UUID` | Non | — | `event_waitlist(id)` | — |
| `channel` | `VARCHAR(30)` | Oui | — | — | — |
| `payload` | `JSONB` | Non | — | — | — |
| `created_at` | `TIMESTAMPTZ` | Non | — | — | — |

#### `public.event_packages` (13 colonnes · RLS : Non activé dans migrations)
- **Sources** : `scripts/08-advanced.sql`

| Colonne | Type | NOT NULL | PK / UK | Référence FK | Défaut |
|---|---|:---:|:---:|---|---|
| `id` | `UUID` | Oui | PK | — | — |
| `name` | `VARCHAR(150)` | Oui | UK | — | — |
| `description` | `TEXT` | Non | — | — | — |
| `event_type` | `VARCHAR(30)` | Oui | — | — | — |
| `base_price` | `DECIMAL(10,2)` | Oui | — | — | — |
| `price_per_guest` | `DECIMAL(10,2)` | Non | — | — | — |
| `min_guests` | `INTEGER` | Non | — | — | — |
| `max_guests` | `INTEGER` | Non | — | — | — |
| `includes` | `JSONB` | Non | — | — | — |
| `image_url` | `TEXT` | Non | — | — | — |
| `active` | `BOOLEAN` | Non | — | — | — |
| `created_at` | `TIMESTAMP WITH TIME ZONE` | Non | — | — | — |
| `updated_at` | `TIMESTAMP WITH TIME ZONE` | Non | — | — | — |

#### `public.event_preparation_items` (11 colonnes · RLS : Activé)
- **Sources** : `scripts/19-private-events-calendar.sql` · Altérée : `scripts/19-private-events-calendar.sql`
- **Contraintes CHECK** : `status: CHECK (status IN ('to_buy', 'purchased', 'cancelled'))`

| Colonne | Type | NOT NULL | PK / UK | Référence FK | Défaut |
|---|---|:---:|:---:|---|---|
| `id` | `UUID` | Oui | PK | — | — |
| `request_id` | `UUID` | Oui | — | `event_requests(id)` | — |
| `label` | `VARCHAR(280)` | Oui | — | — | — |
| `quantity` | `NUMERIC(12, 2)` | Non | — | — | — |
| `unit` | `VARCHAR(32)` | Non | — | — | — |
| `assignee_id` | `UUID` | Non | — | `users(id)` | — |
| `deadline` | `DATE` | Non | — | — | — |
| `status` | `VARCHAR(20)` | Oui | — | — | `'to_buy'` |
| `notes` | `TEXT` | Non | — | — | — |
| `created_at` | `TIMESTAMPTZ` | Oui | — | — | — |
| `updated_at` | `TIMESTAMPTZ` | Oui | — | — | — |

#### `public.event_quotes` (18 colonnes · RLS : Activé)
- **Sources** : `scripts/08-advanced.sql` · Altérée : `scripts/08-advanced.sql`

| Colonne | Type | NOT NULL | PK / UK | Référence FK | Défaut |
|---|---|:---:|:---:|---|---|
| `id` | `UUID` | Oui | PK | — | — |
| `request_id` | `UUID` | Non | — | `event_requests(id)` | — |
| `quote_number` | `VARCHAR(30)` | Oui | UK | — | — |
| `line_items` | `JSONB` | Oui | — | — | — |
| `subtotal` | `DECIMAL(10,2)` | Oui | — | — | — |
| `tva_rate` | `DECIMAL(5,4)` | Non | — | — | — |
| `tva_amount` | `DECIMAL(10,2)` | Non | — | — | — |
| `discount_amount` | `DECIMAL(10,2)` | Non | — | — | — |
| `total` | `DECIMAL(10,2)` | Oui | — | — | — |
| `deposit_amount` | `DECIMAL(10,2)` | Non | — | — | — |
| `deposit_paid` | `BOOLEAN` | Non | — | — | — |
| `deposit_paid_at` | `TIMESTAMP WITH TIME ZONE` | Non | — | — | — |
| `valid_until` | `DATE` | Non | — | — | — |
| `status` | `VARCHAR(20)` | Non | — | — | — |
| `pdf_url` | `TEXT` | Non | — | — | — |
| `notes` | `TEXT` | Non | — | — | — |
| `created_at` | `TIMESTAMP WITH TIME ZONE` | Non | — | — | — |
| `updated_at` | `TIMESTAMP WITH TIME ZONE` | Non | — | — | — |

#### `public.event_reminder_log` (7 colonnes · RLS : Activé)
- **Sources** : `scripts/19-private-events-calendar.sql` · Altérée : `scripts/19-private-events-calendar.sql`

| Colonne | Type | NOT NULL | PK / UK | Référence FK | Défaut |
|---|---|:---:|:---:|---|---|
| `id` | `UUID` | Oui | PK | — | — |
| `request_id` | `UUID` | Oui | — | `event_requests(id)` | — |
| `reminder_key` | `VARCHAR(64)` | Oui | — | — | — |
| `channel` | `VARCHAR(24)` | Oui | — | — | — |
| `recipient` | `VARCHAR(255)` | Non | — | — | — |
| `payload` | `JSONB` | Oui | — | — | — |
| `sent_at` | `TIMESTAMPTZ` | Oui | — | — | — |

#### `public.event_requests` (20 colonnes · RLS : Activé)
- **Sources** : `scripts/08-advanced.sql` · Altérée : `scripts/08-advanced.sql`

| Colonne | Type | NOT NULL | PK / UK | Référence FK | Défaut |
|---|---|:---:|:---:|---|---|
| `id` | `UUID` | Oui | PK | — | — |
| `request_number` | `VARCHAR(30)` | Oui | UK | — | — |
| `user_id` | `UUID` | Non | — | `users(id)` | — |
| `guest_name` | `VARCHAR(200)` | Oui | — | — | — |
| `guest_email` | `VARCHAR(255)` | Non | — | — | — |
| `guest_phone` | `VARCHAR(30)` | Non | — | — | — |
| `event_type` | `VARCHAR(30)` | Oui | — | — | — |
| `event_date` | `DATE` | Oui | — | — | — |
| `event_time` | `TIME` | Non | — | — | — |
| `guests_count` | `INTEGER` | Oui | — | — | — |
| `estimated_budget` | `DECIMAL(10,2)` | Non | — | — | — |
| `package_id` | `UUID` | Non | — | `event_packages(id)` | — |
| `custom_menu` | `JSONB` | Non | — | — | — |
| `options` | `JSONB` | Non | — | — | — |
| `special_requests` | `TEXT` | Non | — | — | — |
| `status` | `VARCHAR(20)` | Oui | — | — | — |
| `internal_notes` | `TEXT` | Non | — | — | — |
| `assigned_manager_id` | `UUID` | Non | — | `users(id)` | — |
| `created_at` | `TIMESTAMP WITH TIME ZONE` | Non | — | — | — |
| `updated_at` | `TIMESTAMP WITH TIME ZONE` | Non | — | — | — |

#### `public.event_reservations` (10 colonnes · RLS : Non activé dans migrations)
- **Sources** : `scripts/01-create-database-schema.sql`

| Colonne | Type | NOT NULL | PK / UK | Référence FK | Défaut |
|---|---|:---:|:---:|---|---|
| `id` | `UUID` | Oui | PK | — | — |
| `event_id` | `UUID` | Non | — | `events(id)` | — |
| `user_id` | `UUID` | Non | — | `users(id)` | — |
| `guest_name` | `VARCHAR(200)` | Oui | — | — | — |
| `guest_email` | `VARCHAR(255)` | Oui | — | — | — |
| `guest_phone` | `VARCHAR(20)` | Non | — | — | — |
| `number_of_guests` | `INTEGER` | Non | — | — | — |
| `status` | `VARCHAR(50)` | Non | — | — | — |
| `special_requests` | `TEXT` | Non | — | — | — |
| `created_at` | `TIMESTAMP WITH TIME ZONE` | Non | — | — | — |

#### `public.event_tickets` (24 colonnes · RLS : Activé)
- **Sources** : `scripts/04-qr-flow-and-ai-schema.sql`, `scripts/APPLY-ALL-NEW.sql` · Altérée : `scripts/06-commercial-ready.sql`, `scripts/20-events-professional.sql`

| Colonne | Type | NOT NULL | PK / UK | Référence FK | Défaut |
|---|---|:---:|:---:|---|---|
| `code` | `VARCHAR(40)` | Oui | PK | — | — |
| `event_id` | `UUID` | Oui | — | `events(id)` | — |
| `event_title` | `VARCHAR(200)` | Non | — | — | — |
| `guest_name` | `VARCHAR(200)` | Oui | — | — | — |
| `guest_email` | `VARCHAR(255)` | Oui | — | — | — |
| `guest_phone` | `VARCHAR(20)` | Non | — | — | — |
| `adults` | `INTEGER` | Oui | — | — | — |
| `children` | `INTEGER` | Oui | — | — | — |
| `unit_price_adult` | `DECIMAL(10,2)` | Oui | — | — | — |
| `unit_price_child` | `DECIMAL(10,2)` | Oui | — | — | — |
| `total_amount` | `DECIMAL(10,2)` | Oui | — | — | — |
| `paid` | `BOOLEAN` | Oui | — | — | — |
| `status` | `VARCHAR(20)` | Oui | — | — | — |
| `special_requests` | `TEXT` | Non | — | — | — |
| `checked_in_at` | `TIMESTAMP WITH TIME ZONE` | Non | — | — | — |
| `created_at` | `TIMESTAMP WITH TIME ZONE` | Non | — | — | — |
| `updated_at` | `TIMESTAMP WITH TIME ZONE` | Non | — | — | — |
| `payment_method` | `VARCHAR(30)` | Non | — | — | — |
| `payment_status` | `VARCHAR(30)` | Non | — | — | — |
| `hold_expires_at` | `TIMESTAMPTZ` | Non | — | — | — |
| `vip_seats` | `INTEGER` | Oui | — | — | — |
| `group_packages` | `INTEGER` | Oui | — | — | — |
| `linked_table_session_id` | `UUID` | Non | — | — | — |
| `cancelled_at` | `TIMESTAMPTZ` | Non | — | — | — |

#### `public.event_waitlist` (13 colonnes · RLS : Non activé dans migrations)
- **Sources** : `scripts/20-events-professional.sql`
- **Contraintes CHECK** : `party_size: CHECK (party_size >= 1)`

| Colonne | Type | NOT NULL | PK / UK | Référence FK | Défaut |
|---|---|:---:|:---:|---|---|
| `id` | `UUID` | Oui | PK | — | — |
| `event_id` | `UUID` | Oui | — | `events(id)` | — |
| `guest_name` | `VARCHAR(200)` | Oui | — | — | — |
| `guest_email` | `VARCHAR(255)` | Oui | — | — | — |
| `guest_phone` | `VARCHAR(40)` | Non | — | — | — |
| `party_size` | `INTEGER` | Oui | — | — | `1` |
| `status` | `VARCHAR(30)` | Oui | — | — | — |
| `offered_at` | `TIMESTAMPTZ` | Non | — | — | — |
| `offer_expires_at` | `TIMESTAMPTZ` | Non | — | — | — |
| `notification_sent_at` | `TIMESTAMPTZ` | Non | — | — | — |
| `notification_channel` | `VARCHAR(30)` | Non | — | — | — |
| `created_at` | `TIMESTAMPTZ` | Non | — | — | — |
| `updated_at` | `TIMESTAMPTZ` | Non | — | — | — |

#### `public.events` (33 colonnes · RLS : Non activé dans migrations)
- **Sources** : `docs/DATABASE_SCHEMA.sql`, `scripts/01-create-database-schema.sql` · Altérée : `scripts/20-events-professional.sql`

| Colonne | Type | NOT NULL | PK / UK | Référence FK | Défaut |
|---|---|:---:|:---:|---|---|
| `id` | `UUID` | Oui | PK | — | — |
| `restaurant_id` | `UUID` | Non | — | `restaurants(id)` | — |
| `title` | `VARCHAR(200)` | Oui | — | — | — |
| `description` | `TEXT` | Non | — | — | — |
| `event_type` | `VARCHAR(50)` | Non | — | — | — |
| `event_date` | `DATE` | Oui | — | — | — |
| `start_time` | `TIME` | Oui | — | — | — |
| `end_time` | `TIME` | Non | — | — | — |
| `capacity` | `INT` | Non | — | — | — |
| `price_per_person` | `DECIMAL(10, 2)` | Non | — | — | — |
| `min_guests` | `INT` | Non | — | — | — |
| `max_guests` | `INT` | Non | — | — | — |
| `status` | `VARCHAR(50)` | Non | — | — | — |
| `image_url` | `TEXT` | Non | — | — | — |
| `images` | `JSONB` | Non | — | — | — |
| `menu_details` | `JSONB` | Non | — | — | — |
| `amenities` | `JSONB` | Non | — | — | — |
| `created_at` | `TIMESTAMP WITH TIME ZONE` | Non | — | — | — |
| `updated_at` | `TIMESTAMP` | Non | — | — | — |
| `location` | `VARCHAR(200)` | Non | — | — | — |
| `max_attendees` | `INTEGER` | Non | — | — | — |
| `current_attendees` | `INTEGER` | Non | — | — | — |
| `price` | `DECIMAL(10, 2)` | Non | — | — | — |
| `is_available` | `BOOLEAN` | Non | — | — | — |
| `price_adult` | `DECIMAL(10, 2)` | Non | — | — | — |
| `price_child` | `DECIMAL(10, 2)` | Non | — | — | — |
| `price_vip` | `DECIMAL(10, 2)` | Non | — | — | — |
| `price_group` | `DECIMAL(10, 2)` | Non | — | — | — |
| `group_party_size` | `INTEGER` | Non | — | — | — |
| `payment_hold_minutes` | `INTEGER` | Non | — | — | — |
| `waitlist_offer_minutes` | `INTEGER` | Non | — | — | — |
| `allow_online_pay` | `BOOLEAN` | Non | — | — | — |
| `allow_pay_at_venue` | `BOOLEAN` | Non | — | — | — |

#### `public.expense_categories` (6 colonnes · RLS : Non activé dans migrations)
- **Sources** : `scripts/08-advanced.sql`

| Colonne | Type | NOT NULL | PK / UK | Référence FK | Défaut |
|---|---|:---:|:---:|---|---|
| `id` | `UUID` | Oui | PK | — | — |
| `name` | `VARCHAR(100)` | Oui | UK | — | — |
| `description` | `TEXT` | Non | — | — | — |
| `color` | `VARCHAR(20)` | Non | — | — | — |
| `active` | `BOOLEAN` | Non | — | — | — |
| `created_at` | `TIMESTAMP WITH TIME ZONE` | Non | — | — | — |

#### `public.expenses` (18 colonnes · RLS : Activé)
- **Sources** : `scripts/08-advanced.sql` · Altérée : `scripts/08-advanced.sql`, `scripts/12-supplier-invoices.sql`, `scripts/14-caisse-intelligence-complete.sql`

| Colonne | Type | NOT NULL | PK / UK | Référence FK | Défaut |
|---|---|:---:|:---:|---|---|
| `id` | `UUID` | Oui | PK | — | — |
| `category_id` | `UUID` | Non | — | `expense_categories(id)` | — |
| `label` | `VARCHAR(200)` | Oui | — | — | — |
| `amount` | `DECIMAL(12,2)` | Oui | — | — | — |
| `currency` | `VARCHAR(10)` | Non | — | — | — |
| `expense_date` | `DATE` | Oui | — | — | — |
| `payment_method` | `VARCHAR(30)` | Non | — | — | — |
| `vendor` | `VARCHAR(200)` | Non | — | — | — |
| `invoice_ref` | `VARCHAR(100)` | Non | — | — | — |
| `invoice_url` | `TEXT` | Non | — | — | — |
| `recurring` | `BOOLEAN` | Non | — | — | — |
| `frequency` | `VARCHAR(20)` | Non | — | — | — |
| `notes` | `TEXT` | Non | — | — | — |
| `recorded_by` | `UUID` | Non | — | `users(id)` | — |
| `created_at` | `TIMESTAMP WITH TIME ZONE` | Non | — | — | — |
| `updated_at` | `TIMESTAMP WITH TIME ZONE` | Non | — | — | — |
| `supplier_invoice_id` | `UUID` | Non | — | `supplier_invoices(id)` | — |
| `cash_movement_id` | `UUID` | Non | — | `cash_register_movements(id)` | — |

#### `public.external_cash_incomes` (13 colonnes · RLS : Non activé dans migrations)
- **Sources** : `scripts/28-external-cash-incomes.sql`
- **Contraintes CHECK** : `source: CHECK (source IN ( 'lieferando', 'wolt', 'uber_eats', 'just_eat', 'glovo', 'deliveroo', 'bank_transfer', 'platform_payout', 'other' )) ; amount: CHECK (amount > 0) ; payment_method: CHECK (payment_method IN ('cash', 'card', 'online', 'bank_transfer', 'platform_payout'))`

| Colonne | Type | NOT NULL | PK / UK | Référence FK | Défaut |
|---|---|:---:|:---:|---|---|
| `id` | `UUID` | Oui | PK | — | — |
| `source` | `VARCHAR(40)` | Oui | — | — | — |
| `source_label` | `TEXT` | Non | — | — | — |
| `amount` | `NUMERIC(12, 2)` | Oui | — | — | — |
| `currency` | `VARCHAR(6)` | Oui | — | — | — |
| `payment_method` | `VARCHAR(32)` | Oui | — | — | — |
| `business_date` | `DATE` | Oui | — | — | — |
| `reference_number` | `TEXT` | Non | — | — | — |
| `note` | `TEXT` | Non | — | — | — |
| `attachment_url` | `TEXT` | Non | — | — | — |
| `cash_movement_id` | `UUID` | Non | — | `cash_register_movements(id)` | — |
| `performed_by` | `UUID` | Non | — | `users(id)` | — |
| `created_at` | `TIMESTAMPTZ` | Oui | — | — | — |

#### `public.finance_tax_settings` (5 colonnes · RLS : Non activé dans migrations)
- **Sources** : `scripts/14-caisse-intelligence-complete.sql`
- **Contraintes CHECK** : `id: CHECK (id = 1) ; vat_scope: CHECK (vat_scope IN ('online_only', 'online_plus_cash_declared'))`

| Colonne | Type | NOT NULL | PK / UK | Référence FK | Défaut |
|---|---|:---:|:---:|---|---|
| `id` | `SMALLINT` | Oui | PK | — | `1` |
| `vat_rate` | `NUMERIC(6, 5)` | Oui | — | — | — |
| `vat_scope` | `VARCHAR(40)` | Oui | — | — | `'online_only'` |
| `updated_at` | `TIMESTAMPTZ` | Non | — | — | — |
| `updated_by` | `UUID` | Non | — | `users(id)` | — |

#### `public.guest_sessions` (7 colonnes · RLS : Non activé dans migrations)
- **Sources** : `scripts/18-advanced-table-pos.sql`

| Colonne | Type | NOT NULL | PK / UK | Référence FK | Défaut |
|---|---|:---:|:---:|---|---|
| `id` | `UUID` | Oui | PK | — | — |
| `parent_session_id` | `UUID` | Oui | — | `table_sessions(id)` | — |
| `label` | `VARCHAR(120)` | Oui | — | — | — |
| `sort_order` | `SMALLINT` | Oui | — | — | — |
| `meta` | `JSONB` | Oui | — | — | — |
| `created_at` | `TIMESTAMPTZ` | Oui | — | — | — |
| `closed_at` | `TIMESTAMPTZ` | Non | — | — | — |

#### `public.ingredients` (13 colonnes · RLS : Non activé dans migrations)
- **Sources** : `scripts/06-commercial-ready.sql`

| Colonne | Type | NOT NULL | PK / UK | Référence FK | Défaut |
|---|---|:---:|:---:|---|---|
| `id` | `UUID` | Oui | PK | — | — |
| `name` | `VARCHAR(150)` | Oui | UK | — | — |
| `unit` | `VARCHAR(20)` | Oui | — | — | — |
| `stock_quantity` | `DECIMAL(12,3)` | Oui | — | — | — |
| `threshold_low` | `DECIMAL(12,3)` | Oui | — | — | — |
| `threshold_critical` | `DECIMAL(12,3)` | Oui | — | — | — |
| `cost_per_unit` | `DECIMAL(10,2)` | Non | — | — | — |
| `supplier_name` | `VARCHAR(200)` | Non | — | — | — |
| `supplier_email` | `VARCHAR(255)` | Non | — | — | — |
| `expiry_date` | `DATE` | Non | — | — | — |
| `last_restocked_at` | `TIMESTAMP WITH TIME ZONE` | Non | — | — | — |
| `created_at` | `TIMESTAMP WITH TIME ZONE` | Non | — | — | — |
| `updated_at` | `TIMESTAMP WITH TIME ZONE` | Non | — | — | — |

#### `public.integrations` (9 colonnes · RLS : Activé)
- **Sources** : `scripts/08-advanced.sql` · Altérée : `scripts/08-advanced.sql`

| Colonne | Type | NOT NULL | PK / UK | Référence FK | Défaut |
|---|---|:---:|:---:|---|---|
| `id` | `UUID` | Oui | PK | — | — |
| `provider` | `VARCHAR(50)` | Oui | UK | — | — |
| `label` | `VARCHAR(100)` | Non | — | — | — |
| `config` | `JSONB` | Non | — | — | — |
| `status` | `VARCHAR(20)` | Non | — | — | — |
| `last_check_at` | `TIMESTAMP WITH TIME ZONE` | Non | — | — | — |
| `last_error` | `TEXT` | Non | — | — | — |
| `created_at` | `TIMESTAMP WITH TIME ZONE` | Non | — | — | — |
| `updated_at` | `TIMESTAMP WITH TIME ZONE` | Non | — | — | — |

#### `public.inventory_items` (14 colonnes · RLS : Non activé dans migrations)
- **Sources** : `docs/DATABASE_SCHEMA.sql`

| Colonne | Type | NOT NULL | PK / UK | Référence FK | Défaut |
|---|---|:---:|:---:|---|---|
| `id` | `UUID` | Oui | PK | — | — |
| `restaurant_id` | `UUID` | Non | — | `restaurants(id)` | — |
| `name` | `VARCHAR(255)` | Oui | — | — | — |
| `category` | `VARCHAR(100)` | Non | — | — | — |
| `unit` | `VARCHAR(50)` | Non | — | — | — |
| `current_stock` | `DECIMAL(10, 2)` | Oui | — | — | — |
| `min_stock_level` | `DECIMAL(10, 2)` | Non | — | — | — |
| `max_stock_level` | `DECIMAL(10, 2)` | Non | — | — | — |
| `unit_cost` | `DECIMAL(10, 2)` | Non | — | — | — |
| `supplier_name` | `VARCHAR(255)` | Non | — | — | — |
| `supplier_contact` | `VARCHAR(255)` | Non | — | — | — |
| `last_restocked` | `TIMESTAMP` | Non | — | — | — |
| `created_at` | `TIMESTAMP` | Non | — | — | — |
| `updated_at` | `TIMESTAMP` | Non | — | — | — |

#### `public.inventory_transactions` (8 colonnes · RLS : Non activé dans migrations)
- **Sources** : `docs/DATABASE_SCHEMA.sql`

| Colonne | Type | NOT NULL | PK / UK | Référence FK | Défaut |
|---|---|:---:|:---:|---|---|
| `id` | `UUID` | Oui | PK | — | — |
| `item_id` | `UUID` | Non | — | `inventory_items(id)` | — |
| `transaction_type` | `VARCHAR(20)` | Non | — | — | — |
| `quantity` | `DECIMAL(10, 2)` | Oui | — | — | — |
| `reason` | `TEXT` | Non | — | — | — |
| `reference_id` | `UUID` | Non | — | — | — |
| `performed_by` | `UUID` | Non | — | `users(id)` | — |
| `created_at` | `TIMESTAMP` | Non | — | — | — |

#### `public.invoice_items` (19 colonnes · RLS : Activé)
- **Sources** : `scripts/06-commercial-ready.sql` · Altérée : `scripts/06-commercial-ready.sql`, `scripts/18-advanced-table-pos.sql`, `scripts/31-client-credit-and-station-revenue.sql`, `scripts/37-invoice-order-item-link.sql`, `scripts/59-order-item-bilingual-names.sql`
- **Contraintes CHECK** : `line_status IN ( 'ordered', 'sent_station', 'preparing', 'ready', 'served', 'paid', 'unpaid', 'cancelled', 'offered', 'waste' ) ; line_status IN ( 'ordered', 'sent_station', 'preparing', 'ready', 'served', 'paid', 'unpaid', 'cancelled', 'offered', 'waste', 'refused', 'replaced' )`

| Colonne | Type | NOT NULL | PK / UK | Référence FK | Défaut |
|---|---|:---:|:---:|---|---|
| `id` | `UUID` | Oui | PK | — | — |
| `invoice_id` | `VARCHAR(40)` | Non | — | `invoices(id)` | — |
| `product_id` | `UUID` | Non | — | `products(id)` | — |
| `product_name` | `VARCHAR(200)` | Oui | — | — | — |
| `quantity` | `INTEGER` | Oui | — | — | — |
| `unit_price` | `DECIMAL(10,2)` | Oui | — | — | — |
| `subtotal` | `DECIMAL(10,2)` | Oui | — | — | — |
| `notes` | `TEXT` | Non | — | — | — |
| `guest_session_id` | `UUID` | Non | — | `guest_sessions(id)` | — |
| `line_status` | `VARCHAR(32)` | Oui | — | — | — |
| `cancel_reason` | `TEXT` | Non | — | — | — |
| `cancelled_at` | `TIMESTAMPTZ` | Non | — | — | — |
| `offered_by_maison` | `BOOLEAN` | Oui | — | — | — |
| `waste_loss` | `BOOLEAN` | Oui | — | — | — |
| `station` | `VARCHAR(20)` | Non | — | — | — |
| `order_item_id` | `UUID` | Non | — | `order_items(id)` | — |
| `synced_at` | `TIMESTAMPTZ` | Non | — | — | — |
| `sync_locked` | `BOOLEAN` | Oui | — | — | — |
| `product_name_ar` | `VARCHAR(200)` | Non | — | — | — |

#### `public.invoice_offer_redemptions` (7 colonnes · RLS : Non activé dans migrations)
- **Sources** : `scripts/18-advanced-table-pos.sql`

| Colonne | Type | NOT NULL | PK / UK | Référence FK | Défaut |
|---|---|:---:|:---:|---|---|
| `id` | `UUID` | Oui | PK | — | — |
| `invoice_id` | `VARCHAR(40)` | Oui | — | `invoices(id)` | — |
| `offer_id` | `UUID` | Oui | — | `promotional_offers(id)` | — |
| `amount_saved` | `NUMERIC(14, 2)` | Oui | — | — | — |
| `applied_by` | `UUID` | Non | — | `users(id)` | — |
| `reason_note` | `TEXT` | Non | — | — | — |
| `created_at` | `TIMESTAMPTZ` | Oui | — | — | — |

#### `public.invoices` (41 colonnes · RLS : Activé)
- **Sources** : `scripts/06-commercial-ready.sql` · Altérée : `scripts/06-commercial-ready.sql`, `scripts/14-caisse-intelligence-complete.sql`, `scripts/15-caisse-complete.sql`, `scripts/18-advanced-table-pos.sql`, `scripts/31-client-credit-and-station-revenue.sql`, `scripts/37-invoice-order-item-link.sql`
- **Contraintes CHECK** : `billing_type IN ('normal', 'hospitality', 'complimentary') ; payment_state IS NULL OR payment_state IN ( 'PAID', 'UNPAID', 'PARTIALLY_PAID', 'CREDIT', 'OVERDUE' )`

| Colonne | Type | NOT NULL | PK / UK | Référence FK | Défaut |
|---|---|:---:|:---:|---|---|
| `id` | `VARCHAR(40)` | Oui | PK | — | — |
| `order_id` | `UUID` | Non | — | `orders(id)` | — |
| `session_id` | `UUID` | Non | — | `table_sessions(id)` | — |
| `customer_id` | `UUID` | Non | — | `users(id)` | — |
| `customer_name` | `VARCHAR(200)` | Non | — | — | — |
| `customer_email` | `VARCHAR(255)` | Non | — | — | — |
| `customer_phone` | `VARCHAR(20)` | Non | — | — | — |
| `subtotal` | `DECIMAL(10,2)` | Oui | — | — | — |
| `tva_rate` | `DECIMAL(5,4)` | Oui | — | — | — |
| `tva_amount` | `DECIMAL(10,2)` | Oui | — | — | — |
| `discount_amount` | `DECIMAL(10,2)` | Non | — | — | — |
| `total` | `DECIMAL(10,2)` | Oui | — | — | — |
| `status` | `VARCHAR(20)` | Oui | — | — | — |
| `payment_method` | `VARCHAR(30)` | Non | — | — | — |
| `paid_at` | `TIMESTAMP WITH TIME ZONE` | Non | — | — | — |
| `cashier_id` | `UUID` | Non | — | `users(id)` | — |
| `pdf_url` | `TEXT` | Non | — | — | — |
| `notes` | `TEXT` | Non | — | — | — |
| `created_at` | `TIMESTAMP WITH TIME ZONE` | Non | — | — | — |
| `updated_at` | `TIMESTAMP WITH TIME ZONE` | Non | — | — | — |
| `payment_stage` | `VARCHAR(40)` | Non | — | — | — |
| `cancel_reason` | `TEXT` | Non | — | — | — |
| `payment_split` | `JSONB` | Non | — | — | — |
| `guest_session_id` | `UUID` | Non | — | `guest_sessions(id)` | — |
| `billing_type` | `VARCHAR(28)` | Oui | — | — | — |
| `hospitality_reason` | `TEXT` | Non | — | — | — |
| `revenue_exclude` | `BOOLEAN` | Oui | — | — | — |
| `gross_before_discount` | `DECIMAL(14, 2)` | Non | — | — | — |
| `offer_snapshot` | `JSONB` | Non | — | — | — |
| `payment_state` | `VARCHAR(20)` | Non | — | — | — |
| `credit_due_at` | `TIMESTAMPTZ` | Non | — | — | — |
| `credit_paid` | `DECIMAL(10,2)` | Non | — | — | — |
| `credit_remaining` | `DECIMAL(10,2)` | Non | — | — | — |
| `credit_reason` | `VARCHAR(60)` | Non | — | — | — |
| `credit_note` | `TEXT` | Non | — | — | — |
| `credit_recorded_by` | `UUID` | Non | — | `users(id)` | — |
| `credit_recorded_at` | `TIMESTAMPTZ` | Non | — | — | — |
| `credit_settled_at` | `TIMESTAMPTZ` | Non | — | — | — |
| `needs_correction` | `BOOLEAN` | Oui | — | — | — |
| `correction_reason` | `TEXT` | Non | — | — | — |
| `correction_flagged_at` | `TIMESTAMPTZ` | Non | — | — | — |

#### `public.loyalty_accounts` (8 colonnes · RLS : Activé)
- **Sources** : `scripts/06-commercial-ready.sql` · Altérée : `scripts/06-commercial-ready.sql`

| Colonne | Type | NOT NULL | PK / UK | Référence FK | Défaut |
|---|---|:---:|:---:|---|---|
| `user_id` | `UUID` | Oui | PK | `users(id)` | — |
| `points_balance` | `INTEGER` | Oui | — | — | — |
| `tier` | `VARCHAR(20)` | Non | — | — | — |
| `total_spent` | `DECIMAL(12,2)` | Non | — | — | — |
| `visits_count` | `INTEGER` | Non | — | — | — |
| `last_visit_at` | `TIMESTAMP WITH TIME ZONE` | Non | — | — | — |
| `created_at` | `TIMESTAMP WITH TIME ZONE` | Non | — | — | — |
| `updated_at` | `TIMESTAMP WITH TIME ZONE` | Non | — | — | — |

#### `public.loyalty_points` (4 colonnes · RLS : Non activé dans migrations)
- **Sources** : `docs/DATABASE_SCHEMA.sql`

| Colonne | Type | NOT NULL | PK / UK | Référence FK | Défaut |
|---|---|:---:|:---:|---|---|
| `user_id` | `UUID` | Oui | PK | `users(id)` | — |
| `points` | `INT` | Non | — | — | — |
| `tier` | `VARCHAR(50)` | Non | — | — | — |
| `updated_at` | `TIMESTAMP` | Non | — | — | — |

#### `public.loyalty_rewards` (10 colonnes · RLS : Non activé dans migrations)
- **Sources** : `scripts/06-commercial-ready.sql`

| Colonne | Type | NOT NULL | PK / UK | Référence FK | Défaut |
|---|---|:---:|:---:|---|---|
| `id` | `UUID` | Oui | PK | — | — |
| `name` | `VARCHAR(150)` | Oui | — | — | — |
| `description` | `TEXT` | Non | — | — | — |
| `points_cost` | `INTEGER` | Oui | — | — | — |
| `reward_type` | `VARCHAR(30)` | Oui | — | — | — |
| `reward_value` | `DECIMAL(10,2)` | Non | — | — | — |
| `product_id` | `UUID` | Non | — | `products(id)` | — |
| `active` | `BOOLEAN` | Non | — | — | — |
| `expires_at` | `TIMESTAMP WITH TIME ZONE` | Non | — | — | — |
| `created_at` | `TIMESTAMP WITH TIME ZONE` | Non | — | — | — |

#### `public.loyalty_transactions` (9 colonnes · RLS : Activé)
- **Sources** : `docs/DATABASE_SCHEMA.sql`, `scripts/06-commercial-ready.sql` · Altérée : `scripts/06-commercial-ready.sql`

| Colonne | Type | NOT NULL | PK / UK | Référence FK | Défaut |
|---|---|:---:|:---:|---|---|
| `id` | `UUID` | Oui | PK | — | — |
| `user_id` | `UUID` | Non | — | `users(id)` | — |
| `order_id` | `UUID` | Non | — | `orders(id)` | — |
| `points_change` | `INTEGER` | Oui | — | — | — |
| `transaction_type` | `VARCHAR(50)` | Non | — | — | — |
| `description` | `TEXT` | Non | — | — | — |
| `created_at` | `TIMESTAMP WITH TIME ZONE` | Non | — | — | — |
| `reason` | `VARCHAR(100)` | Non | — | — | — |
| `reference_id` | `VARCHAR(100)` | Non | — | — | — |

#### `public.menu_homepage_sections` (6 colonnes · RLS : Non activé dans migrations)
- **Sources** : `scripts/58-menu-homepage-sections.sql`

| Colonne | Type | NOT NULL | PK / UK | Référence FK | Défaut |
|---|---|:---:|:---:|---|---|
| `id` | `UUID` | Oui | PK | — | — |
| `section_key` | `TEXT` | Oui | — | — | — |
| `product_id` | `UUID` | Oui | — | `products(id)` | — |
| `display_order` | `INT` | Oui | — | — | — |
| `is_active` | `BOOLEAN` | Oui | — | — | — |
| `created_at` | `TIMESTAMPTZ` | Oui | — | — | — |

#### `public.menu_item_addons` (5 colonnes · RLS : Non activé dans migrations)
- **Sources** : `docs/DATABASE_SCHEMA.sql`

| Colonne | Type | NOT NULL | PK / UK | Référence FK | Défaut |
|---|---|:---:|:---:|---|---|
| `id` | `UUID` | Oui | PK | — | — |
| `menu_item_id` | `UUID` | Non | — | `menu_items(id)` | — |
| `name` | `VARCHAR(100)` | Non | — | — | — |
| `price` | `DECIMAL(10, 2)` | Non | — | — | — |
| `is_available` | `BOOLEAN` | Non | — | — | — |

#### `public.menu_item_variants` (5 colonnes · RLS : Non activé dans migrations)
- **Sources** : `docs/DATABASE_SCHEMA.sql`

| Colonne | Type | NOT NULL | PK / UK | Référence FK | Défaut |
|---|---|:---:|:---:|---|---|
| `id` | `UUID` | Oui | PK | — | — |
| `menu_item_id` | `UUID` | Non | — | `menu_items(id)` | — |
| `name` | `VARCHAR(100)` | Non | — | — | — |
| `price_adjustment` | `DECIMAL(10, 2)` | Non | — | — | — |
| `is_available` | `BOOLEAN` | Non | — | — | — |

#### `public.menu_items` (17 colonnes · RLS : Non activé dans migrations)
- **Sources** : `docs/DATABASE_SCHEMA.sql`

| Colonne | Type | NOT NULL | PK / UK | Référence FK | Défaut |
|---|---|:---:|:---:|---|---|
| `id` | `UUID` | Oui | PK | — | — |
| `restaurant_id` | `UUID` | Non | — | `restaurants(id)` | — |
| `category_id` | `UUID` | Non | — | `categories(id)` | — |
| `name` | `VARCHAR(255)` | Oui | — | — | — |
| `description` | `TEXT` | Non | — | — | — |
| `price` | `DECIMAL(10, 2)` | Oui | — | — | — |
| `image_url` | `VARCHAR(500)` | Non | — | — | — |
| `images` | `JSONB` | Non | — | — | — |
| `preparation_time` | `INT` | Non | — | — | — |
| `calories` | `INT` | Non | — | — | — |
| `allergens` | `JSONB` | Non | — | — | — |
| `dietary_info` | `JSONB` | Non | — | — | — |
| `is_available` | `BOOLEAN` | Non | — | — | — |
| `is_featured` | `BOOLEAN` | Non | — | — | — |
| `display_order` | `INT` | Non | — | — | — |
| `created_at` | `TIMESTAMP` | Non | — | — | — |
| `updated_at` | `TIMESTAMP` | Non | — | — | — |

#### `public.model_registry` (8 colonnes · RLS : Non activé dans migrations)
- **Sources** : `scripts/08-advanced.sql`

| Colonne | Type | NOT NULL | PK / UK | Référence FK | Défaut |
|---|---|:---:|:---:|---|---|
| `id` | `UUID` | Oui | PK | — | — |
| `name` | `VARCHAR(100)` | Oui | UK | — | — |
| `agent_type` | `VARCHAR(50)` | Non | — | — | — |
| `description` | `TEXT` | Non | — | — | — |
| `current_version` | `VARCHAR(50)` | Non | — | — | — |
| `status` | `VARCHAR(20)` | Non | — | — | — |
| `created_at` | `TIMESTAMP WITH TIME ZONE` | Non | — | — | — |
| `updated_at` | `TIMESTAMP WITH TIME ZONE` | Non | — | — | — |

#### `public.model_versions` (13 colonnes · RLS : Non activé dans migrations)
- **Sources** : `scripts/08-advanced.sql`

| Colonne | Type | NOT NULL | PK / UK | Référence FK | Défaut |
|---|---|:---:|:---:|---|---|
| `id` | `UUID` | Oui | PK | — | — |
| `model_id` | `UUID` | Non | — | `model_registry(id)` | — |
| `version` | `VARCHAR(50)` | Oui | — | — | — |
| `algorithm` | `VARCHAR(100)` | Non | — | — | — |
| `hyperparams` | `JSONB` | Non | — | — | — |
| `metrics` | `JSONB` | Non | — | — | — |
| `training_data_hash` | `VARCHAR(64)` | Non | — | — | — |
| `deployed_at` | `TIMESTAMP WITH TIME ZONE` | Non | — | — | — |
| `deployed_by` | `UUID` | Non | — | `users(id)` | — |
| `is_current` | `BOOLEAN` | Non | — | — | — |
| `rollback_of` | `UUID` | Non | — | `model_versions(id)` | — |
| `notes` | `TEXT` | Non | — | — | — |
| `created_at` | `TIMESTAMP WITH TIME ZONE` | Non | — | — | — |

#### `public.notifications` (13 colonnes · RLS : Activé)
- **Sources** : `docs/DATABASE_SCHEMA.sql`, `scripts/06-commercial-ready.sql` · Altérée : `scripts/06-commercial-ready.sql`

| Colonne | Type | NOT NULL | PK / UK | Référence FK | Défaut |
|---|---|:---:|:---:|---|---|
| `id` | `UUID` | Oui | PK | — | — |
| `user_id` | `UUID` | Non | — | `users(id)` | — |
| `type` | `VARCHAR(50)` | Oui | — | — | — |
| `title` | `VARCHAR(200)` | Oui | — | — | — |
| `message` | `TEXT` | Non | — | — | — |
| `data` | `JSONB` | Non | — | — | — |
| `is_read` | `BOOLEAN` | Non | — | — | — |
| `sent_at` | `TIMESTAMP` | Non | — | — | — |
| `recipient_id` | `UUID` | Non | — | `users(id)` | — |
| `recipient_role` | `VARCHAR(20)` | Non | — | — | — |
| `severity` | `VARCHAR(20)` | Non | — | — | — |
| `read_at` | `TIMESTAMP WITH TIME ZONE` | Non | — | — | — |
| `created_at` | `TIMESTAMP WITH TIME ZONE` | Non | — | — | — |

#### `public.order_item_refusals` (10 colonnes · RLS : Non activé dans migrations)
- **Sources** : `scripts/29-station-acceptance-and-availability.sql`

| Colonne | Type | NOT NULL | PK / UK | Référence FK | Défaut |
|---|---|:---:|:---:|---|---|
| `id` | `BIGSERIAL` | Oui | PK | — | — |
| `order_item_id` | `UUID` | Non | — | `order_items(id)` | — |
| `order_id` | `UUID` | Non | — | `orders(id)` | — |
| `station` | `station_type` | Oui | — | — | — |
| `reason_code` | `VARCHAR(64)` | Oui | — | — | — |
| `reason_note` | `TEXT` | Non | — | — | — |
| `previous_status` | `station_item_status` | Non | — | — | — |
| `bulk_refuse` | `BOOLEAN` | Oui | — | — | — |
| `refused_by` | `UUID` | Non | — | `users(id)` | — |
| `created_at` | `TIMESTAMPTZ` | Oui | — | — | — |

#### `public.order_items` (29 colonnes · RLS : Non activé dans migrations)
- **Sources** : `docs/DATABASE_SCHEMA.sql`, `scripts/01-create-database-schema.sql` · Altérée : `scripts/10-stations.sql`, `scripts/29-station-acceptance-and-availability.sql`, `scripts/59-order-item-bilingual-names.sql`, `scripts/62-order-item-options-snapshot.sql`, `scripts/APPLY-TODAY.sql`

| Colonne | Type | NOT NULL | PK / UK | Référence FK | Défaut |
|---|---|:---:|:---:|---|---|
| `id` | `UUID` | Oui | PK | — | — |
| `order_id` | `UUID` | Non | — | `orders(id)` | — |
| `menu_item_id` | `UUID` | Non | — | `menu_items(id)` | — |
| `quantity` | `INTEGER` | Oui | — | — | — |
| `unit_price` | `DECIMAL(10, 2)` | Oui | — | — | — |
| `subtotal` | `DECIMAL(10, 2)` | Oui | — | — | — |
| `special_instructions` | `TEXT` | Non | — | — | — |
| `variant_id` | `UUID` | Non | — | `menu_item_variants(id)` | — |
| `addons` | `JSONB` | Non | — | — | — |
| `created_at` | `TIMESTAMP WITH TIME ZONE` | Non | — | — | — |
| `product_id` | `UUID` | Non | — | `products(id)` | — |
| `product_name` | `VARCHAR(200)` | Oui | — | — | — |
| `station` | `station_type` | Oui | — | — | — |
| `station_status` | `station_item_status` | Oui | — | — | — |
| `started_at` | `TIMESTAMPTZ` | Non | — | — | — |
| `ready_at` | `TIMESTAMPTZ` | Non | — | — | — |
| `served_at` | `TIMESTAMPTZ` | Non | — | — | — |
| `refusal_reason` | `VARCHAR(64)` | Non | — | — | — |
| `refusal_note` | `TEXT` | Non | — | — | — |
| `refused_at` | `TIMESTAMPTZ` | Non | — | — | — |
| `refused_by` | `UUID` | Non | — | `users(id)` | — |
| `accepted_at` | `TIMESTAMPTZ` | Non | — | — | — |
| `accepted_by` | `UUID` | Non | — | `users(id)` | — |
| `replacement_of_item_id` | `UUID` | Non | — | `order_items(id)` | — |
| `replaced_by_item_id` | `UUID` | Non | — | `order_items(id)` | — |
| `billable` | `BOOLEAN` | Oui | — | — | — |
| `waste_logged` | `BOOLEAN` | Oui | — | — | — |
| `product_name_ar` | `VARCHAR(200)` | Non | — | — | — |
| `options_snapshot` | `JSONB` | Non | — | — | — |

#### `public.order_tracking` (6 colonnes · RLS : Non activé dans migrations)
- **Sources** : `docs/DATABASE_SCHEMA.sql`

| Colonne | Type | NOT NULL | PK / UK | Référence FK | Défaut |
|---|---|:---:|:---:|---|---|
| `id` | `UUID` | Oui | PK | — | — |
| `order_id` | `UUID` | Non | — | `orders(id)` | — |
| `status` | `VARCHAR(50)` | Oui | — | — | — |
| `message` | `TEXT` | Non | — | — | — |
| `location` | `GEOGRAPHY(POINT, 4326)` | Non | — | — | — |
| `created_at` | `TIMESTAMP` | Non | — | — | — |

#### `public.orders` (38 colonnes · RLS : Non activé dans migrations)
- **Sources** : `docs/DATABASE_SCHEMA.sql`, `scripts/01-create-database-schema.sql` · Altérée : `scripts/04-qr-flow-and-ai-schema.sql`, `scripts/18-advanced-table-pos.sql`, `scripts/APPLY-ALL-NEW.sql`
- **Contraintes CHECK** : `rating: CHECK (rating >= 1 AND rating <= 5)`

| Colonne | Type | NOT NULL | PK / UK | Référence FK | Défaut |
|---|---|:---:|:---:|---|---|
| `id` | `UUID` | Oui | PK | — | — |
| `order_number` | `VARCHAR(50)` | Oui | UK | — | — |
| `restaurant_id` | `UUID` | Non | — | `restaurants(id)` | — |
| `user_id` | `UUID` | Non | — | `users(id)` | — |
| `order_type` | `VARCHAR(50)` | Oui | — | — | — |
| `status` | `VARCHAR(50)` | Non | — | — | — |
| `delivery_address_id` | `UUID` | Non | — | `user_addresses(id)` | — |
| `delivery_instructions` | `TEXT` | Non | — | — | — |
| `delivery_fee` | `DECIMAL(10, 2)` | Non | — | — | — |
| `table_id` | `INTEGER` | Non | — | — | — |
| `subtotal` | `DECIMAL(10, 2)` | Oui | — | — | — |
| `tax` | `DECIMAL(10, 2)` | Non | — | — | — |
| `discount` | `DECIMAL(10, 2)` | Non | — | — | — |
| `total` | `DECIMAL(10, 2)` | Oui | — | — | — |
| `payment_status` | `VARCHAR(50)` | Non | — | — | — |
| `payment_method` | `VARCHAR(50)` | Non | — | — | — |
| `payment_intent_id` | `VARCHAR(255)` | Non | — | — | — |
| `estimated_delivery_time` | `TIMESTAMP` | Non | — | — | — |
| `confirmed_at` | `TIMESTAMP` | Non | — | — | — |
| `prepared_at` | `TIMESTAMP` | Non | — | — | — |
| `delivered_at` | `TIMESTAMP` | Non | — | — | — |
| `special_instructions` | `TEXT` | Non | — | — | — |
| `rating` | `INT` | Non | — | — | — |
| `review` | `TEXT` | Non | — | — | — |
| `reviewed_at` | `TIMESTAMP` | Non | — | — | — |
| `created_at` | `TIMESTAMP WITH TIME ZONE` | Non | — | — | — |
| `updated_at` | `TIMESTAMP WITH TIME ZONE` | Non | — | — | — |
| `customer_name` | `VARCHAR(200)` | Non | — | — | — |
| `customer_email` | `VARCHAR(255)` | Non | — | — | — |
| `customer_phone` | `VARCHAR(20)` | Non | — | — | — |
| `delivery_address` | `TEXT` | Non | — | — | — |
| `notes` | `TEXT` | Non | — | — | — |
| `assigned_to` | `UUID` | Non | — | `users(id)` | — |
| `estimated_time` | `INTEGER` | Non | — | — | — |
| `table_number` | `INTEGER` | Non | — | — | — |
| `session_id` | `UUID` | Non | — | — | — |
| `source` | `VARCHAR(20)` | Non | — | — | — |
| `guest_session_id` | `UUID` | Non | — | `guest_sessions(id)` | — |

#### `public.payments` (19 colonnes · RLS : Activé)
- **Sources** : `scripts/06-commercial-ready.sql` · Altérée : `scripts/06-commercial-ready.sql`, `scripts/18-advanced-table-pos.sql`

| Colonne | Type | NOT NULL | PK / UK | Référence FK | Défaut |
|---|---|:---:|:---:|---|---|
| `id` | `UUID` | Oui | PK | — | — |
| `invoice_id` | `VARCHAR(40)` | Non | — | `invoices(id)` | — |
| `order_id` | `UUID` | Non | — | `orders(id)` | — |
| `session_id` | `UUID` | Non | — | `table_sessions(id)` | — |
| `amount` | `DECIMAL(10,2)` | Oui | — | — | — |
| `currency` | `VARCHAR(10)` | Non | — | — | — |
| `method` | `VARCHAR(30)` | Oui | — | — | — |
| `status` | `VARCHAR(20)` | Oui | — | — | — |
| `provider` | `VARCHAR(30)` | Non | — | — | — |
| `provider_ref` | `VARCHAR(200)` | Non | — | — | — |
| `provider_payload` | `JSONB` | Non | — | — | — |
| `processed_by` | `UUID` | Non | — | `users(id)` | — |
| `processed_at` | `TIMESTAMP WITH TIME ZONE` | Non | — | — | — |
| `refund_reason` | `TEXT` | Non | — | — | — |
| `refund_amount` | `DECIMAL(10,2)` | Non | — | — | — |
| `created_at` | `TIMESTAMP WITH TIME ZONE` | Non | — | — | — |
| `updated_at` | `TIMESTAMP WITH TIME ZONE` | Non | — | — | — |
| `guest_session_id` | `UUID` | Non | — | `guest_sessions(id)` | — |
| `payment_batch_id` | `UUID` | Non | — | — | — |

#### `public.private_event_status_history` (7 colonnes · RLS : Activé)
- **Sources** : `scripts/19-private-events-calendar.sql` · Altérée : `scripts/19-private-events-calendar.sql`

| Colonne | Type | NOT NULL | PK / UK | Référence FK | Défaut |
|---|---|:---:|:---:|---|---|
| `id` | `UUID` | Oui | PK | — | — |
| `request_id` | `UUID` | Oui | — | `event_requests(id)` | — |
| `actor_id` | `UUID` | Non | — | `users(id)` | — |
| `from_status` | `VARCHAR(30)` | Non | — | — | — |
| `to_status` | `VARCHAR(30)` | Oui | — | — | — |
| `note` | `TEXT` | Non | — | — | — |
| `created_at` | `TIMESTAMPTZ` | Oui | — | — | — |

#### `public.product_analytics` (7 colonnes · RLS : Non activé dans migrations)
- **Sources** : `scripts/04-qr-flow-and-ai-schema.sql`, `scripts/APPLY-ALL-NEW.sql`

| Colonne | Type | NOT NULL | PK / UK | Référence FK | Défaut |
|---|---|:---:|:---:|---|---|
| `product_id` | `UUID` | Oui | PK | `products(id)` | — |
| `sold_count` | `INTEGER` | Non | — | — | — |
| `revenue_total` | `DECIMAL(12,2)` | Non | — | — | — |
| `cost_total` | `DECIMAL(12,2)` | Non | — | — | — |
| `last_sold_at` | `TIMESTAMP WITH TIME ZONE` | Non | — | — | — |
| `classification` | `VARCHAR(20)` | Non | — | — | — |
| `updated_at` | `TIMESTAMP WITH TIME ZONE` | Non | — | — | — |

#### `public.product_ingredients` (3 colonnes · RLS : Non activé dans migrations)
- **Sources** : `scripts/06-commercial-ready.sql`

| Colonne | Type | NOT NULL | PK / UK | Référence FK | Défaut |
|---|---|:---:|:---:|---|---|
| `product_id` | `UUID` | Non | — | `products(id)` | — |
| `ingredient_id` | `UUID` | Non | — | `ingredients(id)` | — |
| `quantity` | `DECIMAL(12,3)` | Oui | — | — | — |

#### `public.product_modifier_groups` (8 colonnes · RLS : Non activé dans migrations)
- **Sources** : `scripts/33-jannat-bloudan-menu.sql`

| Colonne | Type | NOT NULL | PK / UK | Référence FK | Défaut |
|---|---|:---:|:---:|---|---|
| `id` | `UUID` | Oui | PK | — | — |
| `product_id` | `UUID` | Oui | — | `products(id)` | — |
| `name_de` | `VARCHAR(100)` | Oui | — | — | — |
| `name_ar` | `VARCHAR(100)` | Non | — | — | — |
| `min_selections` | `INT` | Oui | — | — | — |
| `max_selections` | `INT` | Oui | — | — | — |
| `display_order` | `INT` | Oui | — | — | — |
| `created_at` | `TIMESTAMPTZ` | Non | — | — | — |

#### `public.product_modifiers` (10 colonnes · RLS : Non activé dans migrations)
- **Sources** : `scripts/33-jannat-bloudan-menu.sql` · Altérée : `scripts/34-menu-cms.sql`

| Colonne | Type | NOT NULL | PK / UK | Référence FK | Défaut |
|---|---|:---:|:---:|---|---|
| `id` | `UUID` | Oui | PK | — | — |
| `group_id` | `UUID` | Oui | — | `product_modifier_groups(id)` | — |
| `slug` | `VARCHAR(100)` | Oui | — | — | — |
| `name_de` | `VARCHAR(100)` | Oui | — | — | — |
| `name_ar` | `VARCHAR(100)` | Non | — | — | — |
| `price` | `DECIMAL(10, 2)` | Oui | — | — | — |
| `display_order` | `INT` | Oui | — | — | — |
| `is_available` | `BOOLEAN` | Oui | — | — | — |
| `created_at` | `TIMESTAMPTZ` | Non | — | — | — |
| `image_url` | `TEXT` | Non | — | — | — |

#### `public.product_recommendations` (5 colonnes · RLS : Non activé dans migrations)
- **Sources** : `scripts/34-menu-cms.sql`
- **Contraintes CHECK** : `CHECK (product_id <> recommended_product_id)`

| Colonne | Type | NOT NULL | PK / UK | Référence FK | Défaut |
|---|---|:---:|:---:|---|---|
| `id` | `UUID` | Oui | PK | — | — |
| `product_id` | `UUID` | Oui | — | `products(id)` | — |
| `recommended_product_id` | `UUID` | Oui | — | `products(id)` | — |
| `display_order` | `INT` | Oui | — | — | — |
| `created_at` | `TIMESTAMPTZ` | Non | — | — | — |

#### `public.product_variant_groups` (8 colonnes · RLS : Non activé dans migrations)
- **Sources** : `scripts/33-jannat-bloudan-menu.sql`

| Colonne | Type | NOT NULL | PK / UK | Référence FK | Défaut |
|---|---|:---:|:---:|---|---|
| `id` | `UUID` | Oui | PK | — | — |
| `product_id` | `UUID` | Oui | — | `products(id)` | — |
| `name_de` | `VARCHAR(100)` | Oui | — | — | — |
| `name_ar` | `VARCHAR(100)` | Non | — | — | — |
| `min_selections` | `INT` | Oui | — | — | — |
| `max_selections` | `INT` | Oui | — | — | — |
| `display_order` | `INT` | Oui | — | — | — |
| `created_at` | `TIMESTAMPTZ` | Non | — | — | — |

#### `public.product_variants` (9 colonnes · RLS : Non activé dans migrations)
- **Sources** : `scripts/33-jannat-bloudan-menu.sql`

| Colonne | Type | NOT NULL | PK / UK | Référence FK | Défaut |
|---|---|:---:|:---:|---|---|
| `id` | `UUID` | Oui | PK | — | — |
| `group_id` | `UUID` | Oui | — | `product_variant_groups(id)` | — |
| `slug` | `VARCHAR(100)` | Oui | — | — | — |
| `name_de` | `VARCHAR(100)` | Oui | — | — | — |
| `name_ar` | `VARCHAR(100)` | Non | — | — | — |
| `price` | `DECIMAL(10, 2)` | Oui | — | — | — |
| `display_order` | `INT` | Oui | — | — | — |
| `is_available` | `BOOLEAN` | Oui | — | — | — |
| `created_at` | `TIMESTAMPTZ` | Non | — | — | — |

#### `public.products` (31 colonnes · RLS : Non activé dans migrations)
- **Sources** : `scripts/01-create-database-schema.sql` · Altérée : `scripts/10-stations.sql`, `scripts/13-digital-menu-and-stock.sql`, `scripts/34-menu-cms.sql`, `scripts/39-entrees-content.sql`, `scripts/69-menu-unified-catalog.sql`, `scripts/APPLY-MENU-MIGRATIONS-69-79.sql`, `scripts/APPLY-TODAY.sql`

| Colonne | Type | NOT NULL | PK / UK | Référence FK | Défaut |
|---|---|:---:|:---:|---|---|
| `id` | `UUID` | Oui | PK | — | — |
| `name` | `VARCHAR(200)` | Oui | — | — | — |
| `slug` | `VARCHAR(200)` | Oui | UK | — | — |
| `description` | `TEXT` | Non | — | — | — |
| `price` | `DECIMAL(10, 2)` | Oui | — | — | — |
| `category_id` | `UUID` | Non | — | `categories(id)` | — |
| `image_url` | `TEXT` | Non | — | — | — |
| `preparation_time` | `INTEGER` | Non | — | — | — |
| `calories` | `INTEGER` | Non | — | — | — |
| `is_vegetarian` | `BOOLEAN` | Non | — | — | — |
| `is_vegan` | `BOOLEAN` | Non | — | — | — |
| `is_gluten_free` | `BOOLEAN` | Non | — | — | — |
| `is_lactose_free` | `BOOLEAN` | Non | — | — | — |
| `is_halal` | `BOOLEAN` | Non | — | — | — |
| `is_popular` | `BOOLEAN` | Non | — | — | — |
| `is_available` | `BOOLEAN` | Non | — | — | — |
| `spice_level` | `VARCHAR(20)` | Non | — | — | — |
| `allergens` | `TEXT[]` | Non | — | — | — |
| `stock_quantity` | `INTEGER` | Non | — | — | — |
| `created_at` | `TIMESTAMP WITH TIME ZONE` | Non | — | — | — |
| `updated_at` | `TIMESTAMP WITH TIME ZONE` | Non | — | — | — |
| `station` | `station_type` | Oui | — | — | — |
| `name_ar` | `VARCHAR(200)` | Non | — | — | — |
| `tags` | `JSONB` | Oui | — | — | — |
| `is_new` | `BOOLEAN` | Oui | — | — | — |
| `is_chef_choice` | `BOOLEAN` | Oui | — | — | — |
| `is_recommended` | `BOOLEAN` | Oui | — | — | — |
| `display_order` | `INT` | Oui | — | — | — |
| `is_archived` | `BOOLEAN` | Oui | — | — | — |
| `description_ar` | `TEXT` | Non | — | — | — |
| `deleted_at` | `TIMESTAMPTZ` | Non | — | — | — |

#### `public.profiles` (8 colonnes · RLS : Activé)
- **Sources** : `scripts/23-client-profiles-confirm.sql` · Altérée : `scripts/23-client-profiles-confirm.sql`

| Colonne | Type | NOT NULL | PK / UK | Référence FK | Défaut |
|---|---|:---:|:---:|---|---|
| `id` | `UUID` | Oui | PK | `auth.users(id)` | — |
| `email` | `TEXT` | Oui | — | — | — |
| `first_name` | `TEXT` | Non | — | — | — |
| `last_name` | `TEXT` | Non | — | — | — |
| `phone` | `TEXT` | Non | — | — | — |
| `role` | `TEXT` | Oui | — | — | — |
| `created_at` | `TIMESTAMPTZ` | Oui | — | — | — |
| `updated_at` | `TIMESTAMPTZ` | Oui | — | — | — |

#### `public.promotional_offers` (27 colonnes · RLS : Non activé dans migrations)
- **Sources** : `scripts/18-advanced-table-pos.sql` · Altérée : `scripts/21-promotions-module.sql`

| Colonne | Type | NOT NULL | PK / UK | Référence FK | Défaut |
|---|---|:---:|:---:|---|---|
| `id` | `UUID` | Oui | PK | — | — |
| `name` | `VARCHAR(200)` | Oui | — | — | — |
| `offer_type` | `VARCHAR(40)` | Oui | — | — | — |
| `value_num` | `NUMERIC(14, 4)` | Non | — | — | — |
| `promo_code` | `VARCHAR(64)` | Non | UK | — | — |
| `product_ids` | `UUID[]` | Non | — | — | — |
| `category_keys` | `TEXT[]` | Non | — | — | — |
| `min_order_amount` | `NUMERIC(14, 2)` | Non | — | — | — |
| `usage_limit` | `INTEGER` | Non | — | — | — |
| `usage_count` | `INTEGER` | Oui | — | — | — |
| `starts_at` | `TIMESTAMPTZ` | Non | — | — | — |
| `ends_at` | `TIMESTAMPTZ` | Non | — | — | — |
| `active` | `BOOLEAN` | Oui | — | — | — |
| `created_by` | `UUID` | Non | — | `users(id)` | — |
| `created_at` | `TIMESTAMPTZ` | Oui | — | — | — |
| `updated_at` | `TIMESTAMPTZ` | Oui | — | — | — |
| `meta` | `JSONB` | Oui | — | — | — |
| `description` | `TEXT` | Non | — | — | — |
| `short_label` | `VARCHAR(160)` | Non | — | — | — |
| `auto_apply` | `BOOLEAN` | Oui | — | — | — |
| `stackable` | `BOOLEAN` | Oui | — | — | — |
| `visibility` | `VARCHAR(32)` | Oui | — | — | — |
| `image_url` | `TEXT` | Non | — | — | — |
| `conditions_text` | `TEXT` | Non | — | — | — |
| `max_redemptions_per_user` | `INTEGER` | Non | — | — | — |
| `archived_at` | `TIMESTAMPTZ` | Non | — | — | — |
| `revenue_generated_cache` | `NUMERIC(14, 2)` | Oui | — | — | — |

#### `public.promotions` (19 colonnes · RLS : Non activé dans migrations)
- **Sources** : `scripts/06-commercial-ready.sql`

| Colonne | Type | NOT NULL | PK / UK | Référence FK | Défaut |
|---|---|:---:|:---:|---|---|
| `id` | `UUID` | Oui | PK | — | — |
| `title` | `VARCHAR(200)` | Oui | — | — | — |
| `description` | `TEXT` | Non | — | — | — |
| `promo_type` | `VARCHAR(30)` | Oui | — | — | — |
| `value` | `DECIMAL(10,2)` | Non | — | — | — |
| `product_id` | `UUID` | Non | — | `products(id)` | — |
| `category_id` | `UUID` | Non | — | `categories(id)` | — |
| `starts_at` | `TIMESTAMP WITH TIME ZONE` | Non | — | — | — |
| `ends_at` | `TIMESTAMP WITH TIME ZONE` | Non | — | — | — |
| `days_of_week` | `INTEGER[]` | Non | — | — | — |
| `hour_start` | `INTEGER` | Non | — | — | — |
| `hour_end` | `INTEGER` | Non | — | — | — |
| `min_order` | `DECIMAL(10,2)` | Non | — | — | — |
| `usage_limit` | `INTEGER` | Non | — | — | — |
| `usage_count` | `INTEGER` | Non | — | — | — |
| `active` | `BOOLEAN` | Non | — | — | — |
| `generated_by` | `VARCHAR(30)` | Non | — | — | — |
| `created_at` | `TIMESTAMP WITH TIME ZONE` | Non | — | — | — |
| `updated_at` | `TIMESTAMP WITH TIME ZONE` | Non | — | — | — |

#### `public.purchase_notification_seen` (7 colonnes · RLS : Non activé dans migrations)
- **Sources** : `scripts/30-purchases-to-plan.sql`

| Colonne | Type | NOT NULL | PK / UK | Référence FK | Défaut |
|---|---|:---:|:---:|---|---|
| `id` | `BIGSERIAL` | Oui | PK | — | — |
| `business_date` | `DATE` | Oui | — | — | — |
| `audience_role` | `VARCHAR(20)` | Oui | — | — | — |
| `digest_key` | `VARCHAR(120)` | Oui | — | — | — |
| `recos_count` | `INTEGER` | Oui | — | — | — |
| `created_at` | `TIMESTAMPTZ` | Oui | — | — | — |
| `seen_at` | `TIMESTAMPTZ` | Non | — | — | — |

#### `public.purchase_recommendation_log` (6 colonnes · RLS : Non activé dans migrations)
- **Sources** : `scripts/30-purchases-to-plan.sql`

| Colonne | Type | NOT NULL | PK / UK | Référence FK | Défaut |
|---|---|:---:|:---:|---|---|
| `id` | `BIGSERIAL` | Oui | PK | — | — |
| `recommendation_id` | `UUID` | Non | — | `reorder_requests(id)` | — |
| `action` | `VARCHAR(40)` | Oui | — | — | — |
| `actor_id` | `UUID` | Non | — | `users(id)` | — |
| `payload` | `JSONB` | Non | — | — | — |
| `created_at` | `TIMESTAMPTZ` | Oui | — | — | — |

#### `public.purchases` (10 colonnes · RLS : Non activé dans migrations)
- **Sources** : `scripts/01-create-database-schema.sql`

| Colonne | Type | NOT NULL | PK / UK | Référence FK | Défaut |
|---|---|:---:|:---:|---|---|
| `id` | `UUID` | Oui | PK | — | — |
| `product_id` | `UUID` | Non | — | `products(id)` | — |
| `supplier_name` | `VARCHAR(200)` | Non | — | — | — |
| `quantity` | `INTEGER` | Oui | — | — | — |
| `unit_price` | `DECIMAL(10, 2)` | Oui | — | — | — |
| `total_cost` | `DECIMAL(10, 2)` | Oui | — | — | — |
| `purchase_date` | `DATE` | Non | — | — | — |
| `notes` | `TEXT` | Non | — | — | — |
| `created_by` | `UUID` | Non | — | `users(id)` | — |
| `created_at` | `TIMESTAMP WITH TIME ZONE` | Non | — | — | — |

#### `public.reorder_requests` (34 colonnes · RLS : Non activé dans migrations)
- **Sources** : `scripts/06-commercial-ready.sql` · Altérée : `scripts/30-purchases-to-plan.sql`
- **Contraintes CHECK** : `status IN ('pending','validated','assigned','ordered','received','ignored','cancelled')`

| Colonne | Type | NOT NULL | PK / UK | Référence FK | Défaut |
|---|---|:---:|:---:|---|---|
| `id` | `UUID` | Oui | PK | — | — |
| `ingredient_id` | `UUID` | Non | — | `ingredients(id)` | — |
| `suggested_qty` | `DECIMAL(12,3)` | Oui | — | — | — |
| `estimated_cost` | `DECIMAL(10,2)` | Non | — | — | — |
| `status` | `VARCHAR(20)` | Non | — | — | — |
| `generated_by` | `VARCHAR(30)` | Non | — | — | — |
| `supplier_name` | `VARCHAR(200)` | Non | — | — | — |
| `expected_at` | `DATE` | Non | — | — | — |
| `notes` | `TEXT` | Non | — | — | — |
| `created_at` | `TIMESTAMP WITH TIME ZONE` | Non | — | — | — |
| `updated_at` | `TIMESTAMP WITH TIME ZONE` | Non | — | — | — |
| `urgency` | `VARCHAR(20)` | Oui | — | — | — |
| `reason_code` | `VARCHAR(40)` | Oui | — | — | — |
| `reason_detail` | `TEXT` | Non | — | — | — |
| `product_id` | `UUID` | Non | — | `products(id)` | — |
| `assigned_to` | `UUID` | Non | — | `users(id)` | — |
| `event_id` | `UUID` | Non | — | `event_requests(id)` | — |
| `deadline` | `DATE` | Non | — | — | — |
| `validated_at` | `TIMESTAMPTZ` | Non | — | — | — |
| `validated_by` | `UUID` | Non | — | `users(id)` | — |
| `ignored_at` | `TIMESTAMPTZ` | Non | — | — | — |
| `ignored_by` | `UUID` | Non | — | `users(id)` | — |
| `ignore_reason` | `TEXT` | Non | — | — | — |
| `bought_at` | `TIMESTAMPTZ` | Non | — | — | — |
| `bought_by` | `UUID` | Non | — | `users(id)` | — |
| `actual_cost` | `DECIMAL(12,2)` | Non | — | — | — |
| `receipt_url` | `TEXT` | Non | — | — | — |
| `expense_id` | `UUID` | Non | — | `expenses(id)` | — |
| `cash_movement_id` | `UUID` | Non | — | — | — |
| `stock_movement_id` | `UUID` | Non | — | `stock_movements(id)` | — |
| `unit` | `VARCHAR(20)` | Non | — | — | — |
| `current_stock` | `DECIMAL(12,3)` | Non | — | — | — |
| `threshold_low` | `DECIMAL(12,3)` | Non | — | — | — |
| `dedup_key` | `VARCHAR(120)` | Non | — | — | — |

#### `public.reservation_reminders` (8 colonnes · RLS : Non activé dans migrations)
- **Sources** : `scripts/06-commercial-ready.sql`

| Colonne | Type | NOT NULL | PK / UK | Référence FK | Défaut |
|---|---|:---:|:---:|---|---|
| `id` | `UUID` | Oui | PK | — | — |
| `reservation_id` | `UUID` | Non | — | `table_reservations(id)` | — |
| `channel` | `VARCHAR(20)` | Oui | — | — | — |
| `sent_at` | `TIMESTAMP WITH TIME ZONE` | Non | — | — | — |
| `success` | `BOOLEAN` | Non | — | — | — |
| `provider` | `VARCHAR(50)` | Non | — | — | — |
| `message` | `TEXT` | Non | — | — | — |
| `error` | `TEXT` | Non | — | — | — |

#### `public.reservations` (18 colonnes · RLS : Non activé dans migrations)
- **Sources** : `docs/DATABASE_SCHEMA.sql`

| Colonne | Type | NOT NULL | PK / UK | Référence FK | Défaut |
|---|---|:---:|:---:|---|---|
| `id` | `UUID` | Oui | PK | — | — |
| `restaurant_id` | `UUID` | Non | — | `restaurants(id)` | — |
| `user_id` | `UUID` | Non | — | `users(id)` | — |
| `table_id` | `UUID` | Non | — | `tables(id)` | — |
| `reservation_date` | `DATE` | Oui | — | — | — |
| `reservation_time` | `TIME` | Oui | — | — | — |
| `party_size` | `INT` | Oui | — | — | — |
| `status` | `VARCHAR(50)` | Non | — | — | — |
| `customer_name` | `VARCHAR(255)` | Non | — | — | — |
| `customer_phone` | `VARCHAR(20)` | Non | — | — | — |
| `customer_email` | `VARCHAR(255)` | Non | — | — | — |
| `special_requests` | `TEXT` | Non | — | — | — |
| `reminder_sent` | `BOOLEAN` | Non | — | — | — |
| `confirmed_at` | `TIMESTAMP` | Non | — | — | — |
| `seated_at` | `TIMESTAMP` | Non | — | — | — |
| `completed_at` | `TIMESTAMP` | Non | — | — | — |
| `created_at` | `TIMESTAMP` | Non | — | — | — |
| `updated_at` | `TIMESTAMP` | Non | — | — | — |

#### `public.restaurant_settings` (6 colonnes · RLS : Activé)
- **Sources** : `scripts/08-advanced.sql` · Altérée : `scripts/08-advanced.sql`

| Colonne | Type | NOT NULL | PK / UK | Référence FK | Défaut |
|---|---|:---:|:---:|---|---|
| `key` | `VARCHAR(100)` | Oui | PK | — | — |
| `value` | `JSONB` | Oui | — | — | — |
| `description` | `TEXT` | Non | — | — | — |
| `category` | `VARCHAR(50)` | Non | — | — | — |
| `updated_by` | `UUID` | Non | — | `users(id)` | — |
| `updated_at` | `TIMESTAMP WITH TIME ZONE` | Non | — | — | — |

#### `public.restaurant_tables` (17 colonnes · RLS : Non activé dans migrations)
- **Sources** : `scripts/04-qr-flow-and-ai-schema.sql`, `scripts/APPLY-ALL-NEW.sql` · Altérée : `scripts/24-restaurant-tables-qr-admin.sql`, `scripts/61-table-cleaning-lifecycle.sql`

| Colonne | Type | NOT NULL | PK / UK | Référence FK | Défaut |
|---|---|:---:|:---:|---|---|
| `id` | `INTEGER` | Oui | PK | — | — |
| `table_number` | `INTEGER` | Oui | UK | — | — |
| `zone` | `VARCHAR(50)` | Non | — | — | — |
| `capacity` | `INTEGER` | Non | — | — | — |
| `qr_token` | `VARCHAR(128)` | Non | UK | — | — |
| `status` | `VARCHAR(30)` | Oui | — | — | — |
| `current_session_id` | `UUID` | Non | — | — | — |
| `last_activity` | `TIMESTAMP WITH TIME ZONE` | Non | — | — | — |
| `created_at` | `TIMESTAMP WITH TIME ZONE` | Non | — | — | — |
| `updated_at` | `TIMESTAMP WITH TIME ZONE` | Non | — | — | — |
| `display_name` | `VARCHAR(120)` | Non | — | — | — |
| `table_code` | `VARCHAR(48)` | Non | — | — | — |
| `plan_zone` | `VARCHAR(32)` | Oui | — | — | — |
| `position_x` | `REAL` | Oui | — | — | — |
| `position_y` | `REAL` | Oui | — | — | — |
| `is_active` | `BOOLEAN` | Oui | — | — | — |
| `cleaning_since` | `TIMESTAMPTZ` | Non | — | — | — |

#### `public.restaurants` (13 colonnes · RLS : Non activé dans migrations)
- **Sources** : `docs/DATABASE_SCHEMA.sql`

| Colonne | Type | NOT NULL | PK / UK | Référence FK | Défaut |
|---|---|:---:|:---:|---|---|
| `id` | `UUID` | Oui | PK | — | — |
| `name` | `VARCHAR(255)` | Oui | — | — | — |
| `description` | `TEXT` | Non | — | — | — |
| `address` | `VARCHAR(255)` | Non | — | — | — |
| `city` | `VARCHAR(100)` | Non | — | — | — |
| `postal_code` | `VARCHAR(20)` | Non | — | — | — |
| `phone` | `VARCHAR(20)` | Non | — | — | — |
| `email` | `VARCHAR(255)` | Non | — | — | — |
| `location` | `GEOGRAPHY(POINT, 4326)` | Non | — | — | — |
| `opening_hours` | `JSONB` | Non | — | — | — |
| `settings` | `JSONB` | Non | — | — | — |
| `status` | `VARCHAR(20)` | Non | — | — | — |
| `created_at` | `TIMESTAMP` | Non | — | — | — |

#### `public.reviews` (17 colonnes · RLS : Activé)
- **Sources** : `scripts/06-commercial-ready.sql` · Altérée : `scripts/06-commercial-ready.sql`
- **Contraintes CHECK** : `rating: CHECK (rating BETWEEN 1 AND 5) ; service_rating: CHECK (service_rating BETWEEN 1 AND 5) ; food_rating: CHECK (food_rating BETWEEN 1 AND 5) ; speed_rating: CHECK (speed_rating BETWEEN 1 AND 5)`

| Colonne | Type | NOT NULL | PK / UK | Référence FK | Défaut |
|---|---|:---:|:---:|---|---|
| `id` | `UUID` | Oui | PK | — | — |
| `user_id` | `UUID` | Non | — | `users(id)` | — |
| `order_id` | `UUID` | Non | — | `orders(id)` | — |
| `product_id` | `UUID` | Non | — | `products(id)` | — |
| `event_id` | `UUID` | Non | — | `events(id)` | — |
| `rating` | `INTEGER` | Oui | — | — | — |
| `service_rating` | `INTEGER` | Non | — | — | — |
| `food_rating` | `INTEGER` | Non | — | — | — |
| `speed_rating` | `INTEGER` | Non | — | — | — |
| `cleanliness_rating` | `INTEGER` | Non | — | — | — |
| `comment` | `TEXT` | Non | — | — | — |
| `sentiment_score` | `DECIMAL(4,2)` | Non | — | — | — |
| `sentiment_label` | `VARCHAR(20)` | Non | — | — | — |
| `published` | `BOOLEAN` | Non | — | — | — |
| `replied_at` | `TIMESTAMP WITH TIME ZONE` | Non | — | — | — |
| `reply` | `TEXT` | Non | — | — | — |
| `created_at` | `TIMESTAMP WITH TIME ZONE` | Non | — | — | — |

#### `public.sales_reports` (12 colonnes · RLS : Non activé dans migrations)
- **Sources** : `docs/DATABASE_SCHEMA.sql`

| Colonne | Type | NOT NULL | PK / UK | Référence FK | Défaut |
|---|---|:---:|:---:|---|---|
| `id` | `UUID` | Oui | PK | — | — |
| `restaurant_id` | `UUID` | Non | — | `restaurants(id)` | — |
| `report_date` | `DATE` | Oui | — | — | — |
| `total_orders` | `INT` | Non | — | — | — |
| `total_revenue` | `DECIMAL(10, 2)` | Non | — | — | — |
| `total_delivery_orders` | `INT` | Non | — | — | — |
| `total_dine_in_orders` | `INT` | Non | — | — | — |
| `total_takeaway_orders` | `INT` | Non | — | — | — |
| `average_order_value` | `DECIMAL(10, 2)` | Non | — | — | — |
| `top_selling_items` | `JSONB` | Non | — | — | — |
| `metrics` | `JSONB` | Non | — | — | — |
| `created_at` | `TIMESTAMP` | Non | — | — | — |

#### `public.schema_migrations` (2 colonnes · RLS : Non activé dans migrations)
- **Sources** : `scripts/APPLY-MENU-MIGRATIONS-69-79.sql`

| Colonne | Type | NOT NULL | PK / UK | Référence FK | Défaut |
|---|---|:---:|:---:|---|---|
| `filename` | `TEXT` | Oui | PK | — | — |
| `applied_at` | `TIMESTAMPTZ` | Oui | — | — | — |

#### `public.shifts` (10 colonnes · RLS : Activé)
- **Sources** : `scripts/08-advanced.sql` · Altérée : `scripts/08-advanced.sql`

| Colonne | Type | NOT NULL | PK / UK | Référence FK | Défaut |
|---|---|:---:|:---:|---|---|
| `id` | `UUID` | Oui | PK | — | — |
| `staff_id` | `UUID` | Non | — | `users(id)` | — |
| `shift_date` | `DATE` | Oui | — | — | — |
| `start_time` | `TIME` | Oui | — | — | — |
| `end_time` | `TIME` | Oui | — | — | — |
| `role` | `VARCHAR(30)` | Non | — | — | — |
| `status` | `VARCHAR(20)` | Non | — | — | — |
| `notes` | `TEXT` | Non | — | — | — |
| `created_at` | `TIMESTAMP WITH TIME ZONE` | Non | — | — | — |
| `updated_at` | `TIMESTAMP WITH TIME ZONE` | Non | — | — | — |

#### `public.staff` (18 colonnes · RLS : Non activé dans migrations)
- **Sources** : `docs/DATABASE_SCHEMA.sql`, `scripts/06-commercial-ready.sql`

| Colonne | Type | NOT NULL | PK / UK | Référence FK | Défaut |
|---|---|:---:|:---:|---|---|
| `id` | `UUID` | Oui | PK | — | — |
| `user_id` | `UUID` | Non | — | `users(id)` | — |
| `restaurant_id` | `UUID` | Non | — | `restaurants(id)` | — |
| `position` | `VARCHAR(50)` | Oui | — | — | — |
| `hire_date` | `TIMESTAMP WITH TIME ZONE` | Non | — | — | — |
| `salary` | `DECIMAL(10, 2)` | Non | — | — | — |
| `schedule` | `JSONB` | Non | — | — | — |
| `status` | `VARCHAR(20)` | Non | — | — | — |
| `created_at` | `TIMESTAMP WITH TIME ZONE` | Non | — | — | — |
| `termination_date` | `TIMESTAMP WITH TIME ZONE` | Non | — | — | — |
| `hourly_rate` | `DECIMAL(8,2)` | Non | — | — | — |
| `monthly_salary` | `DECIMAL(10,2)` | Non | — | — | — |
| `notes` | `TEXT` | Non | — | — | — |
| `orders_done` | `INTEGER` | Non | — | — | — |
| `total_sales` | `DECIMAL(12,2)` | Non | — | — | — |
| `avg_time` | `INTEGER` | Non | — | — | — |
| `rating` | `DECIMAL(3,2)` | Non | — | — | — |
| `updated_at` | `TIMESTAMP WITH TIME ZONE` | Non | — | — | — |

#### `public.staff_profiles` (12 colonnes · RLS : Non activé dans migrations)
- **Sources** : `scripts/05-roles-and-auth-alignment.sql`, `scripts/APPLY-ALL-NEW.sql`

| Colonne | Type | NOT NULL | PK / UK | Référence FK | Défaut |
|---|---|:---:|:---:|---|---|
| `id` | `UUID` | Oui | PK | — | — |
| `user_id` | `UUID` | Non | — | `users(id)` | — |
| `job_role` | `VARCHAR(30)` | Oui | — | — | — |
| `status` | `VARCHAR(20)` | Non | — | — | — |
| `hire_date` | `DATE` | Non | — | — | — |
| `hourly_rate` | `DECIMAL(8,2)` | Non | — | — | — |
| `orders_done` | `INTEGER` | Non | — | — | — |
| `avg_time` | `INTEGER` | Non | — | — | — |
| `rating` | `DECIMAL(3,2)` | Non | — | — | — |
| `notes` | `TEXT` | Non | — | — | — |
| `created_at` | `TIMESTAMP WITH TIME ZONE` | Non | — | — | — |
| `updated_at` | `TIMESTAMP WITH TIME ZONE` | Non | — | — | — |

#### `public.station_availability` (7 colonnes · RLS : Non activé dans migrations)
- **Sources** : `scripts/29-station-acceptance-and-availability.sql`
- **Contraintes CHECK** : `status: CHECK (status IN ('OPEN', 'BUSY', 'PAUSED', 'CLOSING_SOON', 'CLOSED'))`

| Colonne | Type | NOT NULL | PK / UK | Référence FK | Défaut |
|---|---|:---:|:---:|---|---|
| `station` | `station_type` | Oui | PK | — | — |
| `status` | `VARCHAR(24)` | Oui | — | — | `'OPEN'` |
| `reason` | `TEXT` | Non | — | — | — |
| `estimated_wait_minutes` | `INTEGER` | Non | — | — | — |
| `closes_at` | `TIMESTAMPTZ` | Non | — | — | — |
| `updated_by` | `UUID` | Non | — | `users(id)` | — |
| `updated_at` | `TIMESTAMPTZ` | Oui | — | — | — |

#### `public.station_availability_log` (8 colonnes · RLS : Non activé dans migrations)
- **Sources** : `scripts/29-station-acceptance-and-availability.sql`

| Colonne | Type | NOT NULL | PK / UK | Référence FK | Défaut |
|---|---|:---:|:---:|---|---|
| `id` | `BIGSERIAL` | Oui | PK | — | — |
| `station` | `station_type` | Oui | — | — | — |
| `old_status` | `VARCHAR(24)` | Non | — | — | — |
| `new_status` | `VARCHAR(24)` | Oui | — | — | — |
| `reason` | `TEXT` | Non | — | — | — |
| `estimated_wait_minutes` | `INTEGER` | Non | — | — | — |
| `changed_by` | `UUID` | Non | — | `users(id)` | — |
| `changed_at` | `TIMESTAMPTZ` | Oui | — | — | — |

#### `public.stock_movements` (11 colonnes · RLS : Non activé dans migrations)
- **Sources** : `scripts/06-commercial-ready.sql`

| Colonne | Type | NOT NULL | PK / UK | Référence FK | Défaut |
|---|---|:---:|:---:|---|---|
| `id` | `UUID` | Oui | PK | — | — |
| `ingredient_id` | `UUID` | Non | — | `ingredients(id)` | — |
| `product_id` | `UUID` | Non | — | `products(id)` | — |
| `movement_type` | `VARCHAR(20)` | Oui | — | — | — |
| `quantity` | `DECIMAL(12,3)` | Oui | — | — | — |
| `unit_cost` | `DECIMAL(10,2)` | Non | — | — | — |
| `reason` | `TEXT` | Non | — | — | — |
| `reference_id` | `UUID` | Non | — | — | — |
| `reference_type` | `VARCHAR(30)` | Non | — | — | — |
| `performed_by` | `UUID` | Non | — | `users(id)` | — |
| `created_at` | `TIMESTAMP WITH TIME ZONE` | Non | — | — | — |

#### `public.supplier_invoice_items` (13 colonnes · RLS : Activé)
- **Sources** : `scripts/12-supplier-invoices.sql` · Altérée : `scripts/12-supplier-invoices.sql`

| Colonne | Type | NOT NULL | PK / UK | Référence FK | Défaut |
|---|---|:---:|:---:|---|---|
| `id` | `UUID` | Oui | PK | — | — |
| `invoice_id` | `UUID` | Oui | — | `supplier_invoices(id)` | — |
| `line_no` | `INT` | Oui | — | — | — |
| `raw_name` | `VARCHAR(300)` | Oui | — | — | — |
| `matched_ingredient_id` | `UUID` | Non | — | `ingredients(id)` | — |
| `line_status` | `VARCHAR(30)` | Oui | — | — | — |
| `quantity` | `NUMERIC(14,3)` | Oui | — | — | — |
| `unit` | `VARCHAR(30)` | Oui | — | — | — |
| `unit_price` | `NUMERIC(14,4)` | Non | — | — | — |
| `line_total` | `NUMERIC(14,2)` | Non | — | — | — |
| `vat_rate` | `NUMERIC(6,2)` | Non | — | — | — |
| `confidence` | `NUMERIC(5,2)` | Non | — | — | — |
| `created_at` | `TIMESTAMP WITH TIME ZONE` | Non | — | — | — |

#### `public.supplier_invoices` (20 colonnes · RLS : Activé)
- **Sources** : `scripts/12-supplier-invoices.sql` · Altérée : `scripts/12-supplier-invoices.sql`

| Colonne | Type | NOT NULL | PK / UK | Référence FK | Défaut |
|---|---|:---:|:---:|---|---|
| `id` | `UUID` | Oui | PK | — | — |
| `supplier_id` | `UUID` | Non | — | `suppliers(id)` | — |
| `supplier_name_raw` | `VARCHAR(300)` | Non | — | — | — |
| `invoice_number` | `VARCHAR(120)` | Non | — | — | — |
| `invoice_date` | `DATE` | Non | — | — | — |
| `file_url` | `TEXT` | Non | — | — | — |
| `file_mime` | `VARCHAR(80)` | Non | — | — | — |
| `original_filename` | `VARCHAR(300)` | Non | — | — | — |
| `input_mode` | `VARCHAR(30)` | Oui | — | — | — |
| `status` | `VARCHAR(30)` | Oui | — | — | — |
| `total_ht` | `NUMERIC(14,2)` | Non | — | — | — |
| `tva` | `NUMERIC(14,2)` | Non | — | — | — |
| `total_ttc` | `NUMERIC(14,2)` | Non | — | — | — |
| `extraction_confidence` | `NUMERIC(5,2)` | Non | — | — | — |
| `extracted_payload` | `JSONB` | Non | — | — | — |
| `commentaire` | `TEXT` | Non | — | — | — |
| `expense_id` | `UUID` | Non | — | `expenses(id)` | — |
| `created_by` | `UUID` | Non | — | — | — |
| `created_at` | `TIMESTAMP WITH TIME ZONE` | Non | — | — | — |
| `updated_at` | `TIMESTAMP WITH TIME ZONE` | Non | — | — | — |

#### `public.suppliers` (8 colonnes · RLS : Activé)
- **Sources** : `scripts/12-supplier-invoices.sql` · Altérée : `scripts/12-supplier-invoices.sql`

| Colonne | Type | NOT NULL | PK / UK | Référence FK | Défaut |
|---|---|:---:|:---:|---|---|
| `id` | `UUID` | Oui | PK | — | — |
| `name` | `VARCHAR(200)` | Oui | — | — | — |
| `email` | `VARCHAR(255)` | Non | — | — | — |
| `phone` | `VARCHAR(40)` | Non | — | — | — |
| `address` | `TEXT` | Non | — | — | — |
| `notes` | `TEXT` | Non | — | — | — |
| `created_at` | `TIMESTAMP WITH TIME ZONE` | Non | — | — | — |
| `updated_at` | `TIMESTAMP WITH TIME ZONE` | Non | — | — | — |

#### `public.table_alerts` (11 colonnes · RLS : Activé)
- **Sources** : `scripts/04-qr-flow-and-ai-schema.sql`, `scripts/APPLY-ALL-NEW.sql` · Altérée : `scripts/06-commercial-ready.sql`, `scripts/60-service-request-alerts.sql`

| Colonne | Type | NOT NULL | PK / UK | Référence FK | Défaut |
|---|---|:---:|:---:|---|---|
| `id` | `UUID` | Oui | PK | — | — |
| `table_id` | `INTEGER` | Non | — | `restaurant_tables(id)` | — |
| `session_id` | `UUID` | Non | — | `table_sessions(id)` | — |
| `type` | `VARCHAR(30)` | Oui | — | — | — |
| `message` | `TEXT` | Non | — | — | — |
| `created_at` | `TIMESTAMP WITH TIME ZONE` | Non | — | — | — |
| `resolved_at` | `TIMESTAMP WITH TIME ZONE` | Non | — | — | — |
| `resolved_by` | `UUID` | Non | — | `users(id)` | — |
| `order_id` | `UUID` | Non | — | `orders(id)` | — |
| `acknowledged_at` | `TIMESTAMPTZ` | Non | — | — | — |
| `acknowledged_by` | `UUID` | Non | — | `users(id)` | — |

#### `public.table_reservations` (11 colonnes · RLS : Non activé dans migrations)
- **Sources** : `scripts/01-create-database-schema.sql`

| Colonne | Type | NOT NULL | PK / UK | Référence FK | Défaut |
|---|---|:---:|:---:|---|---|
| `id` | `UUID` | Oui | PK | — | — |
| `user_id` | `UUID` | Non | — | `users(id)` | — |
| `guest_name` | `VARCHAR(200)` | Oui | — | — | — |
| `guest_email` | `VARCHAR(255)` | Oui | — | — | — |
| `guest_phone` | `VARCHAR(20)` | Oui | — | — | — |
| `reservation_date` | `DATE` | Oui | — | — | — |
| `reservation_time` | `TIME` | Oui | — | — | — |
| `number_of_guests` | `INTEGER` | Oui | — | — | — |
| `special_requests` | `TEXT` | Non | — | — | — |
| `status` | `VARCHAR(50)` | Non | — | — | — |
| `created_at` | `TIMESTAMP WITH TIME ZONE` | Non | — | — | — |

#### `public.table_session_merges` (9 colonnes · RLS : Non activé dans migrations)
- **Sources** : `scripts/27-table-session-merges.sql`

| Colonne | Type | NOT NULL | PK / UK | Référence FK | Défaut |
|---|---|:---:|:---:|---|---|
| `id` | `UUID` | Oui | PK | — | — |
| `main_session_id` | `UUID` | Oui | — | `table_sessions(id)` | — |
| `main_table_id` | `INTEGER` | Non | — | `restaurant_tables(id)` | — |
| `merged_session_id` | `UUID` | Oui | — | `table_sessions(id)` | — |
| `merged_table_id` | `INTEGER` | Non | — | `restaurant_tables(id)` | — |
| `merged_old_total` | `DECIMAL(10,2)` | Non | — | — | — |
| `performed_by` | `UUID` | Non | — | `users(id)` | — |
| `reason` | `TEXT` | Non | — | — | — |
| `created_at` | `TIMESTAMP WITH TIME ZONE` | Non | — | — | — |

#### `public.table_session_transfers` (7 colonnes · RLS : Non activé dans migrations)
- **Sources** : `scripts/18-advanced-table-pos.sql`

| Colonne | Type | NOT NULL | PK / UK | Référence FK | Défaut |
|---|---|:---:|:---:|---|---|
| `id` | `UUID` | Oui | PK | — | — |
| `session_id` | `UUID` | Oui | — | `table_sessions(id)` | — |
| `from_table_id` | `INTEGER` | Oui | — | `restaurant_tables(id)` | — |
| `to_table_id` | `INTEGER` | Oui | — | `restaurant_tables(id)` | — |
| `performed_by` | `UUID` | Non | — | `users(id)` | — |
| `reason` | `TEXT` | Non | — | — | — |
| `created_at` | `TIMESTAMPTZ` | Oui | — | — | — |

#### `public.table_sessions` (14 colonnes · RLS : Non activé dans migrations)
- **Sources** : `docs/DATABASE_SCHEMA.sql`, `scripts/04-qr-flow-and-ai-schema.sql`, `scripts/APPLY-ALL-NEW.sql`

| Colonne | Type | NOT NULL | PK / UK | Référence FK | Défaut |
|---|---|:---:|:---:|---|---|
| `id` | `UUID` | Oui | PK | — | — |
| `table_id` | `INTEGER` | Non | — | `restaurant_tables(id)` | — |
| `reservation_id` | `UUID` | Non | — | `reservations(id)` | — |
| `order_id` | `UUID` | Non | — | `orders(id)` | — |
| `started_at` | `TIMESTAMP` | Non | — | — | — |
| `ended_at` | `TIMESTAMP` | Non | — | — | — |
| `customer_count` | `INT` | Non | — | — | — |
| `status` | `VARCHAR(20)` | Non | — | — | — |
| `opened_at` | `TIMESTAMP WITH TIME ZONE` | Non | — | — | — |
| `closed_at` | `TIMESTAMP WITH TIME ZONE` | Non | — | — | — |
| `total` | `DECIMAL(10,2)` | Non | — | — | — |
| `paid` | `BOOLEAN` | Non | — | — | — |
| `payment_method` | `VARCHAR(30)` | Non | — | — | — |
| `client_id` | `UUID` | Non | — | `users(id)` | — |

#### `public.table_transfers` (7 colonnes · RLS : Non activé dans migrations)
- **Sources** : `docs/DATABASE_SCHEMA.sql`

| Colonne | Type | NOT NULL | PK / UK | Référence FK | Défaut |
|---|---|:---:|:---:|---|---|
| `id` | `UUID` | Oui | PK | — | — |
| `session_id` | `UUID` | Non | — | `table_sessions(id)` | — |
| `from_table_id` | `UUID` | Non | — | `tables(id)` | — |
| `to_table_id` | `UUID` | Non | — | `tables(id)` | — |
| `reason` | `TEXT` | Non | — | — | — |
| `transferred_by` | `UUID` | Non | — | `users(id)` | — |
| `transferred_at` | `TIMESTAMP` | Non | — | — | — |

#### `public.tables` (12 colonnes · RLS : Non activé dans migrations)
- **Sources** : `docs/DATABASE_SCHEMA.sql`

| Colonne | Type | NOT NULL | PK / UK | Référence FK | Défaut |
|---|---|:---:|:---:|---|---|
| `id` | `UUID` | Oui | PK | — | — |
| `restaurant_id` | `UUID` | Non | — | `restaurants(id)` | — |
| `table_number` | `VARCHAR(20)` | Oui | — | — | — |
| `capacity` | `INT` | Oui | — | — | — |
| `floor` | `VARCHAR(50)` | Non | — | — | — |
| `section` | `VARCHAR(50)` | Non | — | — | — |
| `status` | `VARCHAR(20)` | Non | — | — | — |
| `qr_code` | `VARCHAR(500)` | Non | — | — | — |
| `position_x` | `DECIMAL(10, 2)` | Non | — | — | — |
| `position_y` | `DECIMAL(10, 2)` | Non | — | — | — |
| `is_active` | `BOOLEAN` | Non | — | — | — |
| `created_at` | `TIMESTAMP` | Non | — | — | — |

#### `public.translation_cache` (7 colonnes · RLS : Activé)
- **Sources** : `scripts/16-translation-cache.sql` · Altérée : `scripts/16-translation-cache.sql`

| Colonne | Type | NOT NULL | PK / UK | Référence FK | Défaut |
|---|---|:---:|:---:|---|---|
| `lookup_hash` | `TEXT` | Oui | PK | — | — |
| `source_lang` | `TEXT` | Oui | — | — | — |
| `target_lang` | `TEXT` | Oui | — | — | — |
| `source_text` | `TEXT` | Oui | — | — | — |
| `translated_text` | `TEXT` | Oui | — | — | — |
| `created_at` | `TIMESTAMPTZ` | Oui | — | — | — |
| `updated_at` | `TIMESTAMPTZ` | Oui | — | — | — |

#### `public.user_addresses` (11 colonnes · RLS : Non activé dans migrations)
- **Sources** : `docs/DATABASE_SCHEMA.sql`

| Colonne | Type | NOT NULL | PK / UK | Référence FK | Défaut |
|---|---|:---:|:---:|---|---|
| `id` | `UUID` | Oui | PK | — | — |
| `user_id` | `UUID` | Non | — | `users(id)` | — |
| `label` | `VARCHAR(50)` | Non | — | — | — |
| `street_address` | `VARCHAR(255)` | Oui | — | — | — |
| `city` | `VARCHAR(100)` | Oui | — | — | — |
| `state` | `VARCHAR(100)` | Non | — | — | — |
| `postal_code` | `VARCHAR(20)` | Non | — | — | — |
| `country` | `VARCHAR(100)` | Non | — | — | — |
| `location` | `GEOGRAPHY(POINT, 4326)` | Non | — | — | — |
| `is_default` | `BOOLEAN` | Non | — | — | — |
| `created_at` | `TIMESTAMP` | Non | — | — | — |

#### `public.user_interactions` (5 colonnes · RLS : Non activé dans migrations)
- **Sources** : `docs/DATABASE_SCHEMA.sql`

| Colonne | Type | NOT NULL | PK / UK | Référence FK | Défaut |
|---|---|:---:|:---:|---|---|
| `id` | `UUID` | Oui | PK | — | — |
| `user_id` | `UUID` | Non | — | `users(id)` | — |
| `menu_item_id` | `UUID` | Non | — | `menu_items(id)` | — |
| `interaction_type` | `VARCHAR(50)` | Non | — | — | — |
| `created_at` | `TIMESTAMP` | Non | — | — | — |

#### `public.user_preferences` (8 colonnes · RLS : Non activé dans migrations)
- **Sources** : `docs/DATABASE_SCHEMA.sql`

| Colonne | Type | NOT NULL | PK / UK | Référence FK | Défaut |
|---|---|:---:|:---:|---|---|
| `user_id` | `UUID` | Oui | PK | `users(id)` | — |
| `dietary_restrictions` | `JSONB` | Non | — | — | — |
| `favorite_cuisines` | `JSONB` | Non | — | — | — |
| `allergens` | `JSONB` | Non | — | — | — |
| `language` | `VARCHAR(10)` | Non | — | — | — |
| `notification_settings` | `JSONB` | Non | — | — | — |
| `created_at` | `TIMESTAMP` | Non | — | — | — |
| `updated_at` | `TIMESTAMP` | Non | — | — | — |

#### `public.user_roles` (6 colonnes · RLS : Non activé dans migrations)
- **Sources** : `scripts/01-create-database-schema.sql` · Altérée : `scripts/05-roles-and-auth-alignment.sql`, `scripts/APPLY-ALL-NEW.sql`

| Colonne | Type | NOT NULL | PK / UK | Référence FK | Défaut |
|---|---|:---:|:---:|---|---|
| `id` | `UUID` | Oui | PK | — | — |
| `name` | `VARCHAR(50)` | Oui | UK | — | — |
| `permissions` | `JSONB` | Non | — | — | — |
| `created_at` | `TIMESTAMP WITH TIME ZONE` | Non | — | — | — |
| `description` | `TEXT` | Non | — | — | — |
| `auth_level` | `VARCHAR(20)` | Non | — | — | — |

#### `public.users` (19 colonnes · RLS : Non activé dans migrations)
- **Sources** : `docs/DATABASE_SCHEMA.sql`, `scripts/01-create-database-schema.sql` · Altérée : `scripts/05-roles-and-auth-alignment.sql`, `scripts/APPLY-ALL-NEW.sql`

| Colonne | Type | NOT NULL | PK / UK | Référence FK | Défaut |
|---|---|:---:|:---:|---|---|
| `id` | `UUID` | Oui | PK | — | — |
| `email` | `VARCHAR(255)` | Oui | UK | — | — |
| `phone` | `VARCHAR(20)` | Non | — | — | — |
| `password_hash` | `VARCHAR(255)` | Oui | — | — | — |
| `first_name` | `VARCHAR(100)` | Non | — | — | — |
| `last_name` | `VARCHAR(100)` | Non | — | — | — |
| `role` | `VARCHAR(20)` | Non | — | — | — |
| `status` | `VARCHAR(20)` | Non | — | — | — |
| `email_verified` | `BOOLEAN` | Non | — | — | — |
| `phone_verified` | `BOOLEAN` | Non | — | — | — |
| `created_at` | `TIMESTAMP WITH TIME ZONE` | Non | — | — | — |
| `updated_at` | `TIMESTAMP WITH TIME ZONE` | Non | — | — | — |
| `last_login` | `TIMESTAMP` | Non | — | — | — |
| `full_name` | `VARCHAR(200)` | Oui | — | — | — |
| `role_id` | `UUID` | Non | — | `user_roles(id)` | — |
| `address` | `TEXT` | Non | — | — | — |
| `city` | `VARCHAR(100)` | Non | — | — | — |
| `postal_code` | `VARCHAR(10)` | Non | — | — | — |
| `is_active` | `BOOLEAN` | Non | — | — | — |

---

## 4. Catalogue Complet des Clés Étrangères (212 FKs uniques)

| Table Source | Colonne | Table Cible | Colonne Cible | ON DELETE | Fichier |
|---|---|---|---|---|---|
| `ab_test_results` | `test_id` | `ab_tests` | `id` | CASCADE | `scripts/08-advanced.sql` |
| `ab_test_results` | `variant_id` | `ab_test_variants` | `id` | CASCADE | `scripts/08-advanced.sql` |
| `ab_test_results` | `user_id` | `users` | `id` | SET NULL | `scripts/08-advanced.sql` |
| `ab_test_variants` | `test_id` | `ab_tests` | `id` | CASCADE | `scripts/08-advanced.sql` |
| `ab_tests` | `created_by` | `users` | `id` | SET NULL | `scripts/08-advanced.sql` |
| `agent_executions` | `model_version_id` | `model_versions` | `id` | SET NULL | `scripts/08-advanced.sql` |
| `agent_executions` | `user_id` | `users` | `id` | SET NULL | `scripts/08-advanced.sql` |
| `agent_feedback` | `execution_id` | `agent_executions` | `id` | CASCADE | `scripts/08-advanced.sql` |
| `agent_feedback` | `user_id` | `users` | `id` | SET NULL | `scripts/08-advanced.sql` |
| `ai_recommendations` | `user_id` | `users` | `id` | CASCADE | `docs/DATABASE_SCHEMA.sql` |
| `ai_recommendations` | `menu_item_id` | `menu_items` | `id` | CASCADE | `docs/DATABASE_SCHEMA.sql` |
| `anomalies_detected` | `resolved_by` | `users` | `id` | SET NULL | `scripts/08-advanced.sql` |
| `attendance` | `staff_id` | `users` | `id` | CASCADE | `scripts/08-advanced.sql` |
| `attendance` | `shift_id` | `shifts` | `id` | SET NULL | `scripts/08-advanced.sql` |
| `audit_logs` | `user_id` | `users` | `id` | SET NULL | `scripts/08-advanced.sql` |
| `budgets` | `category_id` | `expense_categories` | `id` | CASCADE | `scripts/08-advanced.sql` |
| `caisse_intelligence_alerts` | `resolved_by` | `users` | `id` | SET NULL | `scripts/14-caisse-intelligence-complete.sql` |
| `cash_day_closings` | `declared_entered_by` | `users` | `id` | SET NULL | `scripts/14-caisse-intelligence-complete.sql` |
| `cash_day_closings` | `closed_by` | `users` | `id` | SET NULL | `scripts/14-caisse-intelligence-complete.sql` |
| `cash_register_movements` | `performed_by` | `users` | `id` | SET NULL | `scripts/13-cash-register-movements.sql` |
| `cash_register_movements` | `validated_by` | `users` | `id` | SET NULL | `scripts/14-caisse-intelligence-complete.sql` |
| `cash_register_movements` | `beneficiary_user_id` | `users` | `id` | SET NULL | `scripts/14-caisse-intelligence-complete.sql` |
| `cash_register_movements` | `linked_expense_id` | `expenses` | `id` | SET NULL | `scripts/14-caisse-intelligence-complete.sql` |
| `cash_register_movements` | `reverses_movement_id` | `cash_register_movements` | `id` | SET NULL | `scripts/17-sortie-caisse-trace.sql` |
| `categories` | `restaurant_id` | `restaurants` | `id` | CASCADE | `docs/DATABASE_SCHEMA.sql` |
| `client_credit_limits` | `client_id` | `users` | `id` | CASCADE | `scripts/31-client-credit-and-station-revenue.sql` |
| `client_credit_limits` | `updated_by` | `users` | `id` | SET NULL | `scripts/31-client-credit-and-station-revenue.sql` |
| `client_credit_payments` | `invoice_id` | `invoices` | `id` | CASCADE | `scripts/31-client-credit-and-station-revenue.sql` |
| `client_credit_payments` | `client_id` | `users` | `id` | SET NULL | `scripts/31-client-credit-and-station-revenue.sql` |
| `client_credit_payments` | `payment_id` | `payments` | `id` | SET NULL | `scripts/31-client-credit-and-station-revenue.sql` |
| `client_credit_payments` | `recorded_by` | `users` | `id` | SET NULL | `scripts/31-client-credit-and-station-revenue.sql` |
| `client_credit_reminders` | `invoice_id` | `invoices` | `id` | CASCADE | `scripts/31-client-credit-and-station-revenue.sql` |
| `client_credit_reminders` | `client_id` | `users` | `id` | SET NULL | `scripts/31-client-credit-and-station-revenue.sql` |
| `client_credit_reminders` | `sent_by` | `users` | `id` | SET NULL | `scripts/31-client-credit-and-station-revenue.sql` |
| `client_memory_embeddings` | `user_id` | `users` | `id` | CASCADE | `scripts/08-advanced.sql` |
| `coupons` | `promotion_id` | `promotions` | `id` | CASCADE | `scripts/06-commercial-ready.sql` |
| `coupons` | `user_id` | `users` | `id` | SET NULL | `scripts/06-commercial-ready.sql` |
| `coupons` | `used_on_order` | `orders` | `id` | SET NULL | `scripts/06-commercial-ready.sql` |
| `customer_journey_events` | `user_id` | `users` | `id` | SET NULL | `scripts/08-advanced.sql` |
| `daily_metrics` | `top_product_id` | `products` | `id` | SET NULL | `scripts/08-advanced.sql` |
| `delivery_trackings` | `order_id` | `orders` | `id` | CASCADE | `scripts/11-delivery-tracking.sql` |
| `delivery_trackings` | `driver_id` | `drivers` | `id` | SET NULL | `scripts/11-delivery-tracking.sql` |
| `delivery_zones` | `restaurant_id` | `restaurants` | `id` | CASCADE | `docs/DATABASE_SCHEMA.sql` |
| `drivers` | `user_id` | `auth.users` | `id` | SET NULL | `scripts/11-delivery-tracking.sql` |
| `employee_advances` | `staff_id` | `staff` | `id` | CASCADE | `scripts/14-caisse-intelligence-complete.sql` |
| `employee_advances` | `approved_by` | `users` | `id` | SET NULL | `scripts/14-caisse-intelligence-complete.sql` |
| `employee_advances` | `cash_movement_id` | `cash_register_movements` | `id` | SET NULL | `scripts/14-caisse-intelligence-complete.sql` |
| `employee_advances` | `created_by` | `users` | `id` | SET NULL | `scripts/14-caisse-intelligence-complete.sql` |
| `event_assignments` | `request_id` | `event_requests` | `id` | CASCADE | `scripts/08-advanced.sql` |
| `event_assignments` | `staff_id` | `users` | `id` | CASCADE | `scripts/08-advanced.sql` |
| `event_bookings` | `event_id` | `events` | `id` | CASCADE | `docs/DATABASE_SCHEMA.sql` |
| `event_bookings` | `user_id` | `users` | `id` | NO ACTION | `docs/DATABASE_SCHEMA.sql` |
| `event_notification_log` | `event_id` | `events` | `id` | SET NULL | `scripts/20-events-professional.sql` |
| `event_notification_log` | `waitlist_id` | `event_waitlist` | `id` | SET NULL | `scripts/20-events-professional.sql` |
| `event_preparation_items` | `request_id` | `event_requests` | `id` | CASCADE | `scripts/19-private-events-calendar.sql` |
| `event_preparation_items` | `assignee_id` | `users` | `id` | SET NULL | `scripts/19-private-events-calendar.sql` |
| `event_quotes` | `request_id` | `event_requests` | `id` | CASCADE | `scripts/08-advanced.sql` |
| `event_reminder_log` | `request_id` | `event_requests` | `id` | CASCADE | `scripts/19-private-events-calendar.sql` |
| `event_requests` | `user_id` | `users` | `id` | SET NULL | `scripts/08-advanced.sql` |
| `event_requests` | `package_id` | `event_packages` | `id` | SET NULL | `scripts/08-advanced.sql` |
| `event_requests` | `assigned_manager_id` | `users` | `id` | SET NULL | `scripts/08-advanced.sql` |
| `event_reservations` | `event_id` | `events` | `id` | CASCADE | `scripts/01-create-database-schema.sql` |
| `event_reservations` | `user_id` | `users` | `id` | CASCADE | `scripts/01-create-database-schema.sql` |
| `event_tickets` | `event_id` | `events` | `id` | CASCADE | `scripts/04-qr-flow-and-ai-schema.sql` |
| `event_waitlist` | `event_id` | `events` | `id` | CASCADE | `scripts/20-events-professional.sql` |
| `events` | `restaurant_id` | `restaurants` | `id` | CASCADE | `docs/DATABASE_SCHEMA.sql` |
| `expenses` | `category_id` | `expense_categories` | `id` | SET NULL | `scripts/08-advanced.sql` |
| `expenses` | `recorded_by` | `users` | `id` | SET NULL | `scripts/08-advanced.sql` |
| `expenses` | `supplier_invoice_id` | `supplier_invoices` | `id` | SET NULL | `scripts/12-supplier-invoices.sql` |
| `expenses` | `cash_movement_id` | `cash_register_movements` | `id` | SET NULL | `scripts/14-caisse-intelligence-complete.sql` |
| `external_cash_incomes` | `cash_movement_id` | `cash_register_movements` | `id` | SET NULL | `scripts/28-external-cash-incomes.sql` |
| `external_cash_incomes` | `performed_by` | `users` | `id` | SET NULL | `scripts/28-external-cash-incomes.sql` |
| `finance_tax_settings` | `updated_by` | `users` | `id` | SET NULL | `scripts/14-caisse-intelligence-complete.sql` |
| `guest_sessions` | `parent_session_id` | `table_sessions` | `id` | CASCADE | `scripts/18-advanced-table-pos.sql` |
| `inventory_items` | `restaurant_id` | `restaurants` | `id` | CASCADE | `docs/DATABASE_SCHEMA.sql` |
| `inventory_transactions` | `item_id` | `inventory_items` | `id` | CASCADE | `docs/DATABASE_SCHEMA.sql` |
| `inventory_transactions` | `performed_by` | `users` | `id` | NO ACTION | `docs/DATABASE_SCHEMA.sql` |
| `invoice_items` | `invoice_id` | `invoices` | `id` | CASCADE | `scripts/06-commercial-ready.sql` |
| `invoice_items` | `product_id` | `products` | `id` | SET NULL | `scripts/06-commercial-ready.sql` |
| `invoice_items` | `guest_session_id` | `guest_sessions` | `id` | SET NULL | `scripts/18-advanced-table-pos.sql` |
| `invoice_items` | `order_item_id` | `order_items` | `id` | SET NULL | `scripts/37-invoice-order-item-link.sql` |
| `invoice_offer_redemptions` | `invoice_id` | `invoices` | `id` | CASCADE | `scripts/18-advanced-table-pos.sql` |
| `invoice_offer_redemptions` | `offer_id` | `promotional_offers` | `id` | CASCADE | `scripts/18-advanced-table-pos.sql` |
| `invoice_offer_redemptions` | `applied_by` | `users` | `id` | SET NULL | `scripts/18-advanced-table-pos.sql` |
| `invoices` | `order_id` | `orders` | `id` | SET NULL | `scripts/06-commercial-ready.sql` |
| `invoices` | `session_id` | `table_sessions` | `id` | SET NULL | `scripts/06-commercial-ready.sql` |
| `invoices` | `customer_id` | `users` | `id` | SET NULL | `scripts/06-commercial-ready.sql` |
| `invoices` | `cashier_id` | `users` | `id` | SET NULL | `scripts/06-commercial-ready.sql` |
| `invoices` | `guest_session_id` | `guest_sessions` | `id` | SET NULL | `scripts/18-advanced-table-pos.sql` |
| `invoices` | `credit_recorded_by` | `users` | `id` | SET NULL | `scripts/31-client-credit-and-station-revenue.sql` |
| `loyalty_accounts` | `user_id` | `users` | `id` | CASCADE | `scripts/06-commercial-ready.sql` |
| `loyalty_points` | `user_id` | `users` | `id` | CASCADE | `docs/DATABASE_SCHEMA.sql` |
| `loyalty_rewards` | `product_id` | `products` | `id` | SET NULL | `scripts/06-commercial-ready.sql` |
| `loyalty_transactions` | `user_id` | `users` | `id` | CASCADE | `docs/DATABASE_SCHEMA.sql` |
| `loyalty_transactions` | `order_id` | `orders` | `id` | NO ACTION | `docs/DATABASE_SCHEMA.sql` |
| `menu_homepage_sections` | `product_id` | `products` | `id` | CASCADE | `scripts/58-menu-homepage-sections.sql` |
| `menu_item_addons` | `menu_item_id` | `menu_items` | `id` | CASCADE | `docs/DATABASE_SCHEMA.sql` |
| `menu_item_variants` | `menu_item_id` | `menu_items` | `id` | CASCADE | `docs/DATABASE_SCHEMA.sql` |
| `menu_items` | `restaurant_id` | `restaurants` | `id` | CASCADE | `docs/DATABASE_SCHEMA.sql` |
| `menu_items` | `category_id` | `categories` | `id` | SET NULL | `docs/DATABASE_SCHEMA.sql` |
| `model_versions` | `model_id` | `model_registry` | `id` | CASCADE | `scripts/08-advanced.sql` |
| `model_versions` | `deployed_by` | `users` | `id` | SET NULL | `scripts/08-advanced.sql` |
| `model_versions` | `rollback_of` | `model_versions` | `id` | SET NULL | `scripts/08-advanced.sql` |
| `notifications` | `user_id` | `users` | `id` | CASCADE | `docs/DATABASE_SCHEMA.sql` |
| `notifications` | `recipient_id` | `users` | `id` | CASCADE | `scripts/06-commercial-ready.sql` |
| `order_item_refusals` | `order_item_id` | `order_items` | `id` | CASCADE | `scripts/29-station-acceptance-and-availability.sql` |
| `order_item_refusals` | `order_id` | `orders` | `id` | CASCADE | `scripts/29-station-acceptance-and-availability.sql` |
| `order_item_refusals` | `refused_by` | `users` | `id` | SET NULL | `scripts/29-station-acceptance-and-availability.sql` |
| `order_items` | `order_id` | `orders` | `id` | CASCADE | `docs/DATABASE_SCHEMA.sql` |
| `order_items` | `menu_item_id` | `menu_items` | `id` | NO ACTION | `docs/DATABASE_SCHEMA.sql` |
| `order_items` | `variant_id` | `menu_item_variants` | `id` | NO ACTION | `docs/DATABASE_SCHEMA.sql` |
| `order_items` | `product_id` | `products` | `id` | SET NULL | `scripts/01-create-database-schema.sql` |
| `order_items` | `refused_by` | `users` | `id` | SET NULL | `scripts/29-station-acceptance-and-availability.sql` |
| `order_items` | `accepted_by` | `users` | `id` | SET NULL | `scripts/29-station-acceptance-and-availability.sql` |
| `order_items` | `replacement_of_item_id` | `order_items` | `id` | SET NULL | `scripts/29-station-acceptance-and-availability.sql` |
| `order_items` | `replaced_by_item_id` | `order_items` | `id` | SET NULL | `scripts/29-station-acceptance-and-availability.sql` |
| `order_tracking` | `order_id` | `orders` | `id` | CASCADE | `docs/DATABASE_SCHEMA.sql` |
| `orders` | `restaurant_id` | `restaurants` | `id` | NO ACTION | `docs/DATABASE_SCHEMA.sql` |
| `orders` | `user_id` | `users` | `id` | NO ACTION | `docs/DATABASE_SCHEMA.sql` |
| `orders` | `delivery_address_id` | `user_addresses` | `id` | NO ACTION | `docs/DATABASE_SCHEMA.sql` |
| `orders` | `assigned_to` | `users` | `id` | NO ACTION | `scripts/01-create-database-schema.sql` |
| `orders` | `table_id` | `restaurant_tables` | `id` | SET NULL | `scripts/04-qr-flow-and-ai-schema.sql` |
| `orders` | `session_id` | `table_sessions` | `id` | SET NULL | `scripts/04-qr-flow-and-ai-schema.sql` |
| `orders` | `guest_session_id` | `guest_sessions` | `id` | SET NULL | `scripts/18-advanced-table-pos.sql` |
| `payments` | `invoice_id` | `invoices` | `id` | SET NULL | `scripts/06-commercial-ready.sql` |
| `payments` | `order_id` | `orders` | `id` | SET NULL | `scripts/06-commercial-ready.sql` |
| `payments` | `session_id` | `table_sessions` | `id` | SET NULL | `scripts/06-commercial-ready.sql` |
| `payments` | `processed_by` | `users` | `id` | SET NULL | `scripts/06-commercial-ready.sql` |
| `payments` | `guest_session_id` | `guest_sessions` | `id` | SET NULL | `scripts/18-advanced-table-pos.sql` |
| `private_event_status_history` | `request_id` | `event_requests` | `id` | CASCADE | `scripts/19-private-events-calendar.sql` |
| `private_event_status_history` | `actor_id` | `users` | `id` | SET NULL | `scripts/19-private-events-calendar.sql` |
| `product_analytics` | `product_id` | `products` | `id` | CASCADE | `scripts/04-qr-flow-and-ai-schema.sql` |
| `product_ingredients` | `product_id` | `products` | `id` | CASCADE | `scripts/06-commercial-ready.sql` |
| `product_ingredients` | `ingredient_id` | `ingredients` | `id` | CASCADE | `scripts/06-commercial-ready.sql` |
| `product_modifier_groups` | `product_id` | `products` | `id` | CASCADE | `scripts/33-jannat-bloudan-menu.sql` |
| `product_modifiers` | `group_id` | `product_modifier_groups` | `id` | CASCADE | `scripts/33-jannat-bloudan-menu.sql` |
| `product_recommendations` | `product_id` | `products` | `id` | CASCADE | `scripts/34-menu-cms.sql` |
| `product_recommendations` | `recommended_product_id` | `products` | `id` | CASCADE | `scripts/34-menu-cms.sql` |
| `product_variant_groups` | `product_id` | `products` | `id` | CASCADE | `scripts/33-jannat-bloudan-menu.sql` |
| `product_variants` | `group_id` | `product_variant_groups` | `id` | CASCADE | `scripts/33-jannat-bloudan-menu.sql` |
| `products` | `category_id` | `categories` | `id` | SET NULL | `scripts/01-create-database-schema.sql` |
| `profiles` | `id` | `auth.users` | `id` | CASCADE | `scripts/23-client-profiles-confirm.sql` |
| `promotional_offers` | `created_by` | `users` | `id` | SET NULL | `scripts/18-advanced-table-pos.sql` |
| `promotions` | `product_id` | `products` | `id` | CASCADE | `scripts/06-commercial-ready.sql` |
| `promotions` | `category_id` | `categories` | `id` | CASCADE | `scripts/06-commercial-ready.sql` |
| `purchase_recommendation_log` | `recommendation_id` | `reorder_requests` | `id` | CASCADE | `scripts/30-purchases-to-plan.sql` |
| `purchase_recommendation_log` | `actor_id` | `users` | `id` | SET NULL | `scripts/30-purchases-to-plan.sql` |
| `purchases` | `product_id` | `products` | `id` | SET NULL | `scripts/01-create-database-schema.sql` |
| `purchases` | `created_by` | `users` | `id` | NO ACTION | `scripts/01-create-database-schema.sql` |
| `reorder_requests` | `ingredient_id` | `ingredients` | `id` | CASCADE | `scripts/06-commercial-ready.sql` |
| `reorder_requests` | `product_id` | `products` | `id` | SET NULL | `scripts/30-purchases-to-plan.sql` |
| `reorder_requests` | `assigned_to` | `users` | `id` | SET NULL | `scripts/30-purchases-to-plan.sql` |
| `reorder_requests` | `event_id` | `event_requests` | `id` | SET NULL | `scripts/30-purchases-to-plan.sql` |
| `reorder_requests` | `validated_by` | `users` | `id` | SET NULL | `scripts/30-purchases-to-plan.sql` |
| `reorder_requests` | `ignored_by` | `users` | `id` | SET NULL | `scripts/30-purchases-to-plan.sql` |
| `reorder_requests` | `bought_by` | `users` | `id` | SET NULL | `scripts/30-purchases-to-plan.sql` |
| `reorder_requests` | `expense_id` | `expenses` | `id` | SET NULL | `scripts/30-purchases-to-plan.sql` |
| `reorder_requests` | `stock_movement_id` | `stock_movements` | `id` | SET NULL | `scripts/30-purchases-to-plan.sql` |
| `reorder_requests` | `cash_movement_id` | `cash_register_movements` | `id` | SET NULL | `scripts/30-purchases-to-plan.sql` |
| `reservation_reminders` | `reservation_id` | `table_reservations` | `id` | CASCADE | `scripts/06-commercial-ready.sql` |
| `reservations` | `restaurant_id` | `restaurants` | `id` | CASCADE | `docs/DATABASE_SCHEMA.sql` |
| `reservations` | `user_id` | `users` | `id` | NO ACTION | `docs/DATABASE_SCHEMA.sql` |
| `reservations` | `table_id` | `tables` | `id` | NO ACTION | `docs/DATABASE_SCHEMA.sql` |
| `restaurant_settings` | `updated_by` | `users` | `id` | SET NULL | `scripts/08-advanced.sql` |
| `reviews` | `user_id` | `users` | `id` | SET NULL | `scripts/06-commercial-ready.sql` |
| `reviews` | `order_id` | `orders` | `id` | SET NULL | `scripts/06-commercial-ready.sql` |
| `reviews` | `product_id` | `products` | `id` | SET NULL | `scripts/06-commercial-ready.sql` |
| `reviews` | `event_id` | `events` | `id` | SET NULL | `scripts/06-commercial-ready.sql` |
| `sales_reports` | `restaurant_id` | `restaurants` | `id` | CASCADE | `docs/DATABASE_SCHEMA.sql` |
| `shifts` | `staff_id` | `users` | `id` | CASCADE | `scripts/08-advanced.sql` |
| `staff` | `user_id` | `users` | `id` | CASCADE | `docs/DATABASE_SCHEMA.sql` |
| `staff` | `restaurant_id` | `restaurants` | `id` | CASCADE | `docs/DATABASE_SCHEMA.sql` |
| `staff_profiles` | `user_id` | `users` | `id` | CASCADE | `scripts/05-roles-and-auth-alignment.sql` |
| `station_availability` | `updated_by` | `users` | `id` | SET NULL | `scripts/29-station-acceptance-and-availability.sql` |
| `station_availability_log` | `changed_by` | `users` | `id` | SET NULL | `scripts/29-station-acceptance-and-availability.sql` |
| `stock_movements` | `ingredient_id` | `ingredients` | `id` | CASCADE | `scripts/06-commercial-ready.sql` |
| `stock_movements` | `product_id` | `products` | `id` | SET NULL | `scripts/06-commercial-ready.sql` |
| `stock_movements` | `performed_by` | `users` | `id` | SET NULL | `scripts/06-commercial-ready.sql` |
| `supplier_invoice_items` | `invoice_id` | `supplier_invoices` | `id` | CASCADE | `scripts/12-supplier-invoices.sql` |
| `supplier_invoice_items` | `matched_ingredient_id` | `ingredients` | `id` | SET NULL | `scripts/12-supplier-invoices.sql` |
| `supplier_invoices` | `supplier_id` | `suppliers` | `id` | SET NULL | `scripts/12-supplier-invoices.sql` |
| `supplier_invoices` | `expense_id` | `expenses` | `id` | SET NULL | `scripts/12-supplier-invoices.sql` |
| `table_alerts` | `table_id` | `restaurant_tables` | `id` | CASCADE | `scripts/04-qr-flow-and-ai-schema.sql` |
| `table_alerts` | `session_id` | `table_sessions` | `id` | SET NULL | `scripts/04-qr-flow-and-ai-schema.sql` |
| `table_alerts` | `resolved_by` | `users` | `id` | SET NULL | `scripts/04-qr-flow-and-ai-schema.sql` |
| `table_alerts` | `order_id` | `orders` | `id` | SET NULL | `scripts/60-service-request-alerts.sql` |
| `table_alerts` | `acknowledged_by` | `users` | `id` | SET NULL | `scripts/60-service-request-alerts.sql` |
| `table_reservations` | `user_id` | `users` | `id` | SET NULL | `scripts/01-create-database-schema.sql` |
| `table_session_merges` | `main_session_id` | `table_sessions` | `id` | CASCADE | `scripts/27-table-session-merges.sql` |
| `table_session_merges` | `main_table_id` | `restaurant_tables` | `id` | SET NULL | `scripts/27-table-session-merges.sql` |
| `table_session_merges` | `merged_session_id` | `table_sessions` | `id` | CASCADE | `scripts/27-table-session-merges.sql` |
| `table_session_merges` | `merged_table_id` | `restaurant_tables` | `id` | SET NULL | `scripts/27-table-session-merges.sql` |
| `table_session_merges` | `performed_by` | `users` | `id` | SET NULL | `scripts/27-table-session-merges.sql` |
| `table_session_transfers` | `session_id` | `table_sessions` | `id` | CASCADE | `scripts/18-advanced-table-pos.sql` |
| `table_session_transfers` | `from_table_id` | `restaurant_tables` | `id` | NO ACTION | `scripts/18-advanced-table-pos.sql` |
| `table_session_transfers` | `to_table_id` | `restaurant_tables` | `id` | NO ACTION | `scripts/18-advanced-table-pos.sql` |
| `table_session_transfers` | `performed_by` | `users` | `id` | SET NULL | `scripts/18-advanced-table-pos.sql` |
| `table_sessions` | `table_id` | `tables` | `id` | NO ACTION | `docs/DATABASE_SCHEMA.sql` |
| `table_sessions` | `reservation_id` | `reservations` | `id` | NO ACTION | `docs/DATABASE_SCHEMA.sql` |
| `table_sessions` | `order_id` | `orders` | `id` | NO ACTION | `docs/DATABASE_SCHEMA.sql` |
| `table_sessions` | `table_id` | `restaurant_tables` | `id` | CASCADE | `scripts/04-qr-flow-and-ai-schema.sql` |
| `table_sessions` | `client_id` | `users` | `id` | SET NULL | `scripts/04-qr-flow-and-ai-schema.sql` |
| `table_transfers` | `session_id` | `table_sessions` | `id` | NO ACTION | `docs/DATABASE_SCHEMA.sql` |
| `table_transfers` | `from_table_id` | `tables` | `id` | NO ACTION | `docs/DATABASE_SCHEMA.sql` |
| `table_transfers` | `to_table_id` | `tables` | `id` | NO ACTION | `docs/DATABASE_SCHEMA.sql` |
| `table_transfers` | `transferred_by` | `users` | `id` | NO ACTION | `docs/DATABASE_SCHEMA.sql` |
| `tables` | `restaurant_id` | `restaurants` | `id` | CASCADE | `docs/DATABASE_SCHEMA.sql` |
| `user_addresses` | `user_id` | `users` | `id` | CASCADE | `docs/DATABASE_SCHEMA.sql` |
| `user_interactions` | `user_id` | `users` | `id` | CASCADE | `docs/DATABASE_SCHEMA.sql` |
| `user_interactions` | `menu_item_id` | `menu_items` | `id` | CASCADE | `docs/DATABASE_SCHEMA.sql` |
| `user_preferences` | `user_id` | `users` | `id` | CASCADE | `docs/DATABASE_SCHEMA.sql` |
| `users` | `role_id` | `user_roles` | `id` | NO ACTION | `scripts/01-create-database-schema.sql` |

---

## 5. Catalogue des 27 Fonctions SQL & RPC

| Fonction / RPC | Paramètres | Retour | SECURITY DEFINER | Fichiers sources |
|---|---|---|:---:|---|
| `auto_dispatch_invoice_item_station` | `()` | `TRIGGER` | Non | `scripts/31-client-credit-and-station-revenue.sql` |
| `auto_dispatch_station` | `()` | `TRIGGER` | Non | `scripts/10-stations.sql`, `scripts/APPLY-TODAY.sql` |
| `decrement_stock` | `product_id UUID, quantity INTEGER` | `VOID` | Non | `scripts/03-create-rpc-functions.sql` |
| `decrement_stock_for_order` | `p_order_id UUID, p_user_id UUID DEFAULT NULL` | `VOID` | Non | `scripts/13-digital-menu-and-stock.sql` |
| `enforce_client_role_on_signup` | `()` | `TRIGGER` | Oui | `scripts/APPLY-ROLE-HARDENING.sql`, `scripts/fix-signup-database-error-updating-user.sql` |
| `ensure_table_session` | `p_table_id INTEGER` | `UUID` | Oui | `scripts/35-table-session-consistency.sql` |
| `fn_drivers_touch_updated_at` | `()` | `trigger` | Non | `scripts/11-delivery-tracking.sql`, `scripts/APPLY-TODAY.sql` |
| `fn_dt_touch_updated_at` | `()` | `trigger` | Non | `scripts/11-delivery-tracking.sql`, `scripts/APPLY-TODAY.sql` |
| `generate_purchase_recommendations` | `p_window_days INTEGER DEFAULT 7` | `TABLE (created_count INTEGER)` | Non | `scripts/30-purchases-to-plan.sql` |
| `get_dashboard_stats` | `start_date DATE DEFAULT CURRENT_DATE, end_date DATE DEFAULT CURRENT_DATE` | `JSON` | Non | `scripts/03-create-rpc-functions.sql` |
| `handle_profile_after_email_confirmed` | `()` | `TRIGGER` | Oui | `scripts/23-client-profiles-confirm.sql`, `scripts/fix-signup-database-error-updating-user.sql` |
| `insert_table_order_with_items` | `p_order JSONB, p_items JSONB` | `JSONB` | Oui | `scripts/68-qr-order-checkout.sql` |
| `is_staff_or_admin` | `()` | `BOOLEAN` | Oui | `scripts/08-advanced.sql`, `scripts/63-public-rls-hardening.sql`, `scripts/64-sensitive-data-lockdown.sql` |
| `log_audit_event` | `()` | `TRIGGER` | Oui | `scripts/08-advanced.sql`, `scripts/fix-signup-database-error-updating-user.sql` |
| `log_station_availability_change` | `()` | `TRIGGER` | Non | `scripts/29-station-acceptance-and-availability.sql` |
| `mark_overdue_credit_invoices` | `()` | `INTEGER` | Non | `scripts/31-client-credit-and-station-revenue.sql` |
| `match_client_memory` | `query_embedding vector(1536), match_count INT DEFAULT 5, target_user_id UUID DEFAULT NULL` | `TABLE ( id UUID, user_id UUID, chunk_text TEXT, source VARCHAR(50), source_id VARCHAR(100), similarity FLOAT, metadata JSONB )` | Non | `scripts/08-advanced.sql` |
| `recompute_invoice_credit_state` | `p_invoice_id VARCHAR(40)` | `TABLE ( invoice_id VARCHAR(40), payment_state VARCHAR(20), credit_paid DECIMAL(10,2), credit_remaining DECIMAL(10,2) )` | Non | `scripts/31-client-credit-and-station-revenue.sql` |
| `refuse_order_items_bulk` | `p_station station_type, p_reason_code TEXT, p_reason_note TEXT, p_actor UUID, p_order_id UUID DEFAULT NULL` | `TABLE (refused_count INTEGER)` | Non | `scripts/29-station-acceptance-and-availability.sql` |
| `reorder_requests_apply_received` | `()` | `TRIGGER` | Non | `scripts/30-purchases-to-plan.sql` |
| `set_profiles_updated_at` | `()` | `TRIGGER` | Oui | `scripts/23-client-profiles-confirm.sql` |
| `sync_auth_user_to_public` | `()` | `TRIGGER` | Oui | `scripts/06-commercial-ready.sql`, `scripts/fix-signup-database-error-updating-user.sql` |
| `sync_order_from_items` | `()` | `TRIGGER` | Non | `scripts/10-stations.sql`, `scripts/APPLY-TODAY.sql` |
| `sync_order_item_billable` | `()` | `TRIGGER` | Non | `scripts/29-station-acceptance-and-availability.sql` |
| `sync_user_role_from_role_id` | `()` | `TRIGGER` | Non | `scripts/05-roles-and-auth-alignment.sql`, `scripts/APPLY-ALL-NEW.sql` |
| `track_station_status_change` | `()` | `TRIGGER` | Non | `scripts/10-stations.sql`, `scripts/APPLY-TODAY.sql` |
| `update_updated_at_column` | `()` | `TRIGGER` | Non | `docs/DATABASE_SCHEMA.sql`, `scripts/01-create-database-schema.sql`, `scripts/APPLY-ALL-NEW.sql` |

---

## 6. Catalogue des 50 Triggers Uniques

| Table | Trigger | Timing | Événements | Fonction exécutée | Source |
|---|---|---|---|---|---|
| `ab_tests` | `update_ab_tests_updated_at` | BEFORE | `UPDATE` | `update_updated_at_column()` | `scripts/08-advanced.sql` |
| `anomalies_detected` | `update_anomalies_updated_at` | BEFORE | `UPDATE` | `update_updated_at_column()` | `scripts/08-advanced.sql` |
| `auth.users` | `on_auth_user_created` | AFTER | `INSERT OR UPDATE` | `sync_auth_user_to_public()` | `scripts/06-commercial-ready.sql` |
| `auth.users` | `trg_profile_after_email_confirmed` | AFTER | `INSERT OR UPDATE OF email_confirmed_at` | `handle_profile_after_email_confirmed()` | `scripts/23-client-profiles-confirm.sql` |
| `auth.users` | `trg_enforce_client_role_on_signup` | BEFORE | `INSERT` | `enforce_client_role_on_signup()` | `scripts/APPLY-ROLE-HARDENING.sql` |
| `chat_sessions` | `update_chat_sessions_updated_at` | BEFORE | `UPDATE` | `update_updated_at_column()` | `scripts/04-qr-flow-and-ai-schema.sql` |
| `client_memory` | `update_client_memory_updated_at` | BEFORE | `UPDATE` | `update_updated_at_column()` | `scripts/04-qr-flow-and-ai-schema.sql` |
| `delivery_trackings` | `trg_dt_touch_updated_at` | BEFORE | `UPDATE` | `fn_dt_touch_updated_at()` | `scripts/11-delivery-tracking.sql` |
| `drivers` | `trg_drivers_touch_updated_at` | BEFORE | `UPDATE` | `fn_drivers_touch_updated_at()` | `scripts/11-delivery-tracking.sql` |
| `event_packages` | `update_event_packages_updated_at` | BEFORE | `UPDATE` | `update_updated_at_column()` | `scripts/08-advanced.sql` |
| `event_preparation_items` | `update_event_prep_items_updated` | BEFORE | `UPDATE` | `update_updated_at_column()` | `scripts/19-private-events-calendar.sql` |
| `event_quotes` | `update_event_quotes_updated_at` | BEFORE | `UPDATE` | `update_updated_at_column()` | `scripts/08-advanced.sql` |
| `event_requests` | `update_event_requests_updated_at` | BEFORE | `UPDATE` | `update_updated_at_column()` | `scripts/08-advanced.sql` |
| `event_tickets` | `update_event_tickets_updated_at` | BEFORE | `UPDATE` | `update_updated_at_column()` | `scripts/04-qr-flow-and-ai-schema.sql` |
| `events` | `update_events_updated_at` | BEFORE | `UPDATE` | `update_updated_at_column()` | `docs/DATABASE_SCHEMA.sql` |
| `expenses` | `update_expenses_updated_at` | BEFORE | `UPDATE` | `update_updated_at_column()` | `scripts/08-advanced.sql` |
| `ingredients` | `update_ingredients_updated_at` | BEFORE | `UPDATE` | `update_updated_at_column()` | `scripts/06-commercial-ready.sql` |
| `integrations` | `update_integrations_updated_at` | BEFORE | `UPDATE` | `update_updated_at_column()` | `scripts/08-advanced.sql` |
| `invoice_items` | `trg_auto_dispatch_invoice_item_station` | BEFORE | `INSERT` | `auto_dispatch_invoice_item_station()` | `scripts/31-client-credit-and-station-revenue.sql` |
| `invoices` | `update_invoices_updated_at` | BEFORE | `UPDATE` | `update_updated_at_column()` | `scripts/06-commercial-ready.sql` |
| `invoices` | `audit_invoices_trg` | AFTER | `INSERT OR UPDATE OR DELETE` | `log_audit_event()` | `scripts/08-advanced.sql` |
| `loyalty_accounts` | `update_loyalty_accounts_updated_at` | BEFORE | `UPDATE` | `update_updated_at_column()` | `scripts/06-commercial-ready.sql` |
| `menu_items` | `update_menu_items_updated_at` | BEFORE | `UPDATE` | `update_updated_at_column()` | `docs/DATABASE_SCHEMA.sql` |
| `model_registry` | `update_model_registry_updated_at` | BEFORE | `UPDATE` | `update_updated_at_column()` | `scripts/08-advanced.sql` |
| `order_items` | `trg_auto_dispatch_station` | BEFORE | `INSERT` | `auto_dispatch_station()` | `scripts/10-stations.sql` |
| `order_items` | `trg_track_station_status` | BEFORE | `UPDATE` | `track_station_status_change()` | `scripts/10-stations.sql` |
| `order_items` | `trg_sync_order_from_items` | AFTER | `UPDATE OF station_status` | `sync_order_from_items()` | `scripts/10-stations.sql` |
| `order_items` | `trg_sync_order_item_billable` | BEFORE | `UPDATE OF station_status` | `sync_order_item_billable()` | `scripts/29-station-acceptance-and-availability.sql` |
| `orders` | `update_orders_updated_at` | BEFORE | `UPDATE` | `update_updated_at_column()` | `docs/DATABASE_SCHEMA.sql` |
| `payments` | `update_payments_updated_at` | BEFORE | `UPDATE` | `update_updated_at_column()` | `scripts/06-commercial-ready.sql` |
| `payments` | `audit_payments_trg` | AFTER | `INSERT OR UPDATE OR DELETE` | `log_audit_event()` | `scripts/08-advanced.sql` |
| `product_analytics` | `update_product_analytics_updated_at` | BEFORE | `UPDATE` | `update_updated_at_column()` | `scripts/04-qr-flow-and-ai-schema.sql` |
| `products` | `update_products_updated_at` | BEFORE | `UPDATE` | `update_updated_at_column()` | `scripts/01-create-database-schema.sql` |
| `products` | `audit_products_trg` | AFTER | `UPDATE OR DELETE` | `log_audit_event()` | `scripts/08-advanced.sql` |
| `profiles` | `trg_profiles_updated_at` | BEFORE | `UPDATE` | `set_profiles_updated_at()` | `scripts/23-client-profiles-confirm.sql` |
| `promotional_offers` | `update_promotional_offers_updated_at` | BEFORE | `UPDATE` | `update_updated_at_column()` | `scripts/18-advanced-table-pos.sql` |
| `promotions` | `update_promotions_updated_at` | BEFORE | `UPDATE` | `update_updated_at_column()` | `scripts/06-commercial-ready.sql` |
| `reorder_requests` | `update_reorder_requests_updated_at` | BEFORE | `UPDATE` | `update_updated_at_column()` | `scripts/06-commercial-ready.sql` |
| `reorder_requests` | `trg_reorder_requests_apply_received` | BEFORE | `UPDATE` | `reorder_requests_apply_received()` | `scripts/30-purchases-to-plan.sql` |
| `reservations` | `update_reservations_updated_at` | BEFORE | `UPDATE` | `update_updated_at_column()` | `docs/DATABASE_SCHEMA.sql` |
| `restaurant_tables` | `update_restaurant_tables_updated_at` | BEFORE | `UPDATE` | `update_updated_at_column()` | `scripts/04-qr-flow-and-ai-schema.sql` |
| `shifts` | `update_shifts_updated_at` | BEFORE | `UPDATE` | `update_updated_at_column()` | `scripts/08-advanced.sql` |
| `staff` | `update_staff_updated_at` | BEFORE | `UPDATE` | `update_updated_at_column()` | `scripts/06-commercial-ready.sql` |
| `staff_profiles` | `update_staff_profiles_updated_at` | BEFORE | `UPDATE` | `update_updated_at_column()` | `scripts/05-roles-and-auth-alignment.sql` |
| `station_availability` | `trg_log_station_availability` | AFTER | `INSERT OR UPDATE` | `log_station_availability_change()` | `scripts/29-station-acceptance-and-availability.sql` |
| `supplier_invoices` | `update_supplier_invoices_updated_at` | BEFORE | `UPDATE` | `update_updated_at_column()` | `scripts/12-supplier-invoices.sql` |
| `suppliers` | `update_suppliers_updated_at` | BEFORE | `UPDATE` | `update_updated_at_column()` | `scripts/12-supplier-invoices.sql` |
| `users` | `update_users_updated_at` | BEFORE | `UPDATE` | `update_updated_at_column()` | `docs/DATABASE_SCHEMA.sql` |
| `users` | `users_sync_role_from_role_id` | BEFORE | `INSERT OR UPDATE OF role_id` | `sync_user_role_from_role_id()` | `scripts/05-roles-and-auth-alignment.sql` |
| `users` | `audit_users_trg` | AFTER | `UPDATE OR DELETE` | `log_audit_event()` | `scripts/08-advanced.sql` |

---

## 7. Catalogue des 18 Vues SQL Uniques

| Vue | Fichiers sources |
|---|---|
| `v_active_deliveries` | `scripts/11-delivery-tracking.sql`, `scripts/APPLY-TODAY.sql` |
| `v_agent_stats` | `scripts/08-advanced.sql` |
| `v_client_credit_summary` | `scripts/31-client-credit-and-station-revenue.sql` |
| `v_daily_pnl` | `scripts/08-advanced.sql` |
| `v_daily_revenue` | `scripts/06-commercial-ready.sql` |
| `v_driver_stats` | `scripts/11-delivery-tracking.sql`, `scripts/APPLY-TODAY.sql` |
| `v_low_stock` | `scripts/06-commercial-ready.sql` |
| `v_pending_event_requests` | `scripts/08-advanced.sql` |
| `v_purchase_recommendations` | `scripts/30-purchases-to-plan.sql` |
| `v_station_availability` | `scripts/29-station-acceptance-and-availability.sql` |
| `v_station_daily_revenue` | `scripts/31-client-credit-and-station-revenue.sql` |
| `v_station_queue` | `scripts/10-stations.sql`, `scripts/35-table-session-consistency.sql`, `scripts/APPLY-TODAY.sql` |
| `v_station_stats` | `scripts/10-stations.sql`, `scripts/35-table-session-consistency.sql`, `scripts/APPLY-TODAY.sql` |
| `v_station_top_items` | `scripts/31-client-credit-and-station-revenue.sql` |
| `v_tables_to_cashout` | `scripts/04-qr-flow-and-ai-schema.sql`, `scripts/APPLY-ALL-NEW.sql` |
| `v_top_products` | `scripts/06-commercial-ready.sql` |
| `v_urgent_purchases` | `scripts/30-purchases-to-plan.sql` |
| `v_users_with_role` | `scripts/05-roles-and-auth-alignment.sql`, `scripts/APPLY-ALL-NEW.sql` |

---

## 8. Matrice des 60 Politiques RLS Uniques

| Table | Politique | Opération | Rôle cible | Expression / Condition (extrait) | Source |
|---|---|---|---|---|---|
| `agent_executions` | agent_exec_staff_only | `ALL` | `public` | `FOR ALL USING (is_staff_or_admin())` | `scripts/08-advanced.sql` |
| `agent_feedback` | agent_fb_staff_only | `SELECT` | `public` | `FOR SELECT USING (is_staff_or_admin())` | `scripts/08-advanced.sql` |
| `anomalies_detected` | anomalies_staff_only | `ALL` | `public` | `FOR ALL USING (is_staff_or_admin())` | `scripts/08-advanced.sql` |
| `attendance` | attendance_self_or_staff | `SELECT` | `public` | `FOR SELECT USING (staff_id = auth.uid() OR is_staff_or_admin())` | `scripts/08-advanced.sql` |
| `attendance` | attendance_staff_modify | `ALL` | `public` | `FOR ALL USING (is_staff_or_admin())` | `scripts/08-advanced.sql` |
| `audit_logs` | audit_admin_only | `SELECT` | `public` | `FOR SELECT USING (is_staff_or_admin())` | `scripts/08-advanced.sql` |
| `chat_sessions` | chat_own | `ALL` | `public` | `FOR ALL USING ( client_id = auth.uid()::text OR (auth.jwt() ->> 'role') IN ('STAFF', 'ADMIN') )` | `scripts/06-commercial-ready.sql` |
| `client_credit_limits` | ccl_staff_only | `ALL` | `public` | `FOR ALL USING (is_staff_or_admin())` | `scripts/31-client-credit-and-station-revenue.sql` |
| `client_credit_payments` | ccp_staff_only | `ALL` | `public` | `FOR ALL USING (is_staff_or_admin())` | `scripts/31-client-credit-and-station-revenue.sql` |
| `client_credit_reminders` | ccr_staff_only | `ALL` | `public` | `FOR ALL USING (is_staff_or_admin())` | `scripts/31-client-credit-and-station-revenue.sql` |
| `client_memory` | memory_own | `ALL` | `public` | `FOR ALL USING ( client_id = auth.uid()::text OR (auth.jwt() ->> 'role') IN ('STAFF', 'ADMIN') )` | `scripts/06-commercial-ready.sql` |
| `client_memory_embeddings` | cme_self_or_staff | `SELECT` | `public` | `FOR SELECT USING (user_id = auth.uid() OR is_staff_or_admin())` | `scripts/08-advanced.sql` |
| `customer_journey_events` | cje_self_or_staff | `SELECT` | `public` | `FOR SELECT USING (user_id = auth.uid() OR is_staff_or_admin())` | `scripts/08-advanced.sql` |
| `event_quotes` | event_quotes_self_or_staff | `SELECT` | `public` | `FOR SELECT USING ( EXISTS ( SELECT 1 FROM event_requests er WHERE er.id = event_quotes.request_id AND (er.user_id = auth.uid() OR ` | `scripts/08-advanced.sql` |
| `event_requests` | event_requests_self_or_staff | `SELECT` | `public` | `FOR SELECT USING ( user_id = auth.uid() OR is_staff_or_admin() )` | `scripts/08-advanced.sql` |
| `event_requests` | event_requests_create_self | `INSERT` | `public` | `FOR INSERT WITH CHECK ( user_id IS NULL OR user_id = auth.uid() OR is_staff_or_admin() )` | `scripts/08-advanced.sql` |
| `event_requests` | event_requests_update_staff | `UPDATE` | `public` | `FOR UPDATE USING (is_staff_or_admin())` | `scripts/08-advanced.sql` |
| `event_reservations` | jb_event_reservations_self | `ALL` | `public` | `FOR ALL USING (user_id = auth.uid() OR is_staff_or_admin()) WITH CHECK (user_id = auth.uid() OR is_staff_or_admin())` | `scripts/63-public-rls-hardening.sql` |
| `event_tickets` | tickets_own_read | `SELECT` | `public` | `FOR SELECT USING ( (auth.jwt() ->> 'email') = guest_email OR (auth.jwt() ->> 'role') IN ('STAFF', 'ADMIN') )` | `scripts/06-commercial-ready.sql` |
| `events` | jb_events_public_read | `SELECT` | `public` | `FOR SELECT USING (is_available = true OR is_staff_or_admin())` | `scripts/63-public-rls-hardening.sql` |
| `events` | jb_events_staff_write | `ALL` | `public` | `FOR ALL USING (is_staff_or_admin()) WITH CHECK (is_staff_or_admin())` | `scripts/63-public-rls-hardening.sql` |
| `expenses` | expenses_staff_only | `ALL` | `public` | `FOR ALL USING (is_staff_or_admin())` | `scripts/08-advanced.sql` |
| `integrations` | integrations_admin_only | `ALL` | `public` | `FOR ALL USING (is_staff_or_admin())` | `scripts/08-advanced.sql` |
| `invoice_items` | jb_invoice_items_staff_all | `ALL` | `public` | `FOR ALL USING (is_staff_or_admin()) WITH CHECK (is_staff_or_admin())` | `scripts/63-public-rls-hardening.sql` |
| `invoices` | invoices_own_read | `SELECT` | `public` | `FOR SELECT USING ( auth.uid() = customer_id OR (auth.jwt() ->> 'role') IN ('STAFF', 'ADMIN') )` | `scripts/06-commercial-ready.sql` |
| `loyalty_accounts` | loyalty_acc_own | `SELECT` | `public` | `FOR SELECT USING ( auth.uid() = user_id OR (auth.jwt() ->> 'role') IN ('STAFF', 'ADMIN') )` | `scripts/06-commercial-ready.sql` |
| `loyalty_transactions` | loyalty_tx_own | `SELECT` | `public` | `FOR SELECT USING ( auth.uid() = user_id OR (auth.jwt() ->> 'role') IN ('STAFF', 'ADMIN') )` | `scripts/06-commercial-ready.sql` |
| `notifications` | notif_own_read | `SELECT` | `public` | `FOR SELECT USING ( auth.uid() = recipient_id OR (auth.jwt() ->> 'role') IN ('STAFF', 'ADMIN') OR recipient_role = 'broadcast' )` | `scripts/06-commercial-ready.sql` |
| `notifications` | notif_own_update | `UPDATE` | `public` | `FOR UPDATE USING (auth.uid() = recipient_id)` | `scripts/06-commercial-ready.sql` |
| `order_items` | jb_order_items_qr_guest_insert | `INSERT` | `anon, authenticated` | `FOR INSERT TO anon, authenticated WITH CHECK ( EXISTS ( SELECT 1 FROM orders o WHERE o.id = order_id AND o.source = 'qr_self_servi` | `scripts/68-qr-order-checkout.sql` |
| `order_items` | jb_order_items_qr_guest_read | `SELECT` | `anon, authenticated` | `FOR SELECT TO anon, authenticated USING ( EXISTS ( SELECT 1 FROM orders o WHERE o.id = order_id AND o.source = 'qr_self_service' )` | `scripts/68-qr-order-checkout.sql` |
| `orders` | jb_orders_qr_guest_insert | `INSERT` | `anon, authenticated` | `FOR INSERT TO anon, authenticated WITH CHECK ( source = 'qr_self_service' AND table_id IS NOT NULL AND session_id IS NOT NULL )` | `scripts/68-qr-order-checkout.sql` |
| `orders` | jb_orders_qr_guest_read | `SELECT` | `anon, authenticated` | `FOR SELECT TO anon, authenticated USING (source = 'qr_self_service')` | `scripts/68-qr-order-checkout.sql` |
| `payments` | jb_payments_staff_all | `ALL` | `public` | `FOR ALL USING (is_staff_or_admin()) WITH CHECK (is_staff_or_admin())` | `scripts/63-public-rls-hardening.sql` |
| `profiles` | profiles_select_own | `SELECT` | `authenticated` | `FOR SELECT TO authenticated USING (auth.uid() = id)` | `scripts/23-client-profiles-confirm.sql` |
| `profiles` | profiles_update_own | `UPDATE` | `authenticated` | `FOR UPDATE TO authenticated USING (auth.uid() = id) WITH CHECK (auth.uid() = id)` | `scripts/23-client-profiles-confirm.sql` |
| `profiles` | jb_profiles_deny_anon_select | `ALL` | `anon` | `AS RESTRICTIVE FOR ALL TO anon USING (false) WITH CHECK (false)` | `scripts/64-sensitive-data-lockdown.sql` |
| `profiles` | jb_profiles_select_own | `SELECT` | `authenticated` | `FOR SELECT TO authenticated USING (auth.uid() = id OR is_staff_or_admin())` | `scripts/64-sensitive-data-lockdown.sql` |
| `profiles` | jb_profiles_update_own | `UPDATE` | `authenticated` | `FOR UPDATE TO authenticated USING (auth.uid() = id OR is_staff_or_admin()) WITH CHECK (auth.uid() = id OR is_staff_or_admin())` | `scripts/64-sensitive-data-lockdown.sql` |
| `promotional_offers` | jb_promotional_offers_public_read | `SELECT` | `public` | `FOR SELECT USING (active = true OR is_staff_or_admin())` | `scripts/63-public-rls-hardening.sql` |
| `promotional_offers` | jb_promotional_offers_staff_write | `ALL` | `public` | `FOR ALL USING (is_staff_or_admin()) WITH CHECK (is_staff_or_admin())` | `scripts/63-public-rls-hardening.sql` |
| `restaurant_settings` | settings_staff_read | `SELECT` | `public` | `FOR SELECT USING (is_staff_or_admin())` | `scripts/08-advanced.sql` |
| `reviews` | reviews_public_read | `SELECT` | `public` | `FOR SELECT USING (published = true)` | `scripts/06-commercial-ready.sql` |
| `reviews` | reviews_own_insert | `INSERT` | `public` | `FOR INSERT WITH CHECK (auth.uid() = user_id)` | `scripts/06-commercial-ready.sql` |
| `shifts` | shifts_staff_view | `SELECT` | `public` | `FOR SELECT USING (is_staff_or_admin() OR staff_id = auth.uid())` | `scripts/08-advanced.sql` |
| `shifts` | shifts_staff_modify | `ALL` | `public` | `FOR ALL USING (is_staff_or_admin())` | `scripts/08-advanced.sql` |
| `station_availability` | jb_station_availability_public_read | `SELECT` | `public` | `FOR SELECT USING (true)` | `scripts/63-public-rls-hardening.sql` |
| `station_availability` | jb_station_availability_staff_write | `ALL` | `public` | `FOR ALL USING (is_staff_or_admin()) WITH CHECK (is_staff_or_admin())` | `scripts/63-public-rls-hardening.sql` |
| `storage.objects` | menu_images_public_read | `SELECT` | `public` | `FOR SELECT USING (bucket_id = 'menu-product-images') $policy$` | `scripts/20-menu-product-images-storage.sql` |
| `supplier_invoice_items` | supplier_invoice_items_staff_only | `ALL` | `public` | `FOR ALL USING (is_staff_or_admin())` | `scripts/12-supplier-invoices.sql` |
| `supplier_invoices` | supplier_invoices_staff_only | `ALL` | `public` | `FOR ALL USING (is_staff_or_admin())` | `scripts/12-supplier-invoices.sql` |
| `suppliers` | suppliers_staff_only | `ALL` | `public` | `FOR ALL USING (is_staff_or_admin())` | `scripts/12-supplier-invoices.sql` |
| `table_alerts` | alerts_staff_only | `ALL` | `public` | `FOR ALL USING ((auth.jwt() ->> 'role') IN ('STAFF', 'ADMIN'))` | `scripts/06-commercial-ready.sql` |
| `table_alerts` | jb_table_alerts_qr_guest_insert | `INSERT` | `anon, authenticated` | `FOR INSERT TO anon, authenticated WITH CHECK (table_id IS NOT NULL)` | `scripts/68-qr-order-checkout.sql` |
| `table_reservations` | jb_table_reservations_self | `ALL` | `public` | `FOR ALL USING (user_id = auth.uid() OR is_staff_or_admin()) WITH CHECK (user_id IS NULL OR user_id = auth.uid() OR is_staff_or_adm` | `scripts/63-public-rls-hardening.sql` |
| `table_sessions` | jb_table_sessions_qr_guest_read | `SELECT` | `anon, authenticated` | `FOR SELECT TO anon, authenticated USING (closed_at IS NULL)` | `scripts/68-qr-order-checkout.sql` |
| `users` | jb_users_self_read | `SELECT` | `authenticated` | `FOR SELECT TO authenticated USING (id = auth.uid() OR is_staff_or_admin())` | `scripts/64-sensitive-data-lockdown.sql` |
| `users` | jb_users_self_update | `UPDATE` | `authenticated` | `FOR UPDATE TO authenticated USING (id = auth.uid() OR is_staff_or_admin()) WITH CHECK (id = auth.uid() OR is_staff_or_admin())` | `scripts/64-sensitive-data-lockdown.sql` |
| `users` | jb_users_staff_insert | `INSERT` | `authenticated` | `FOR INSERT TO authenticated WITH CHECK (is_staff_or_admin() OR id = auth.uid())` | `scripts/64-sensitive-data-lockdown.sql` |
| `users` | jb_users_staff_delete | `DELETE` | `authenticated` | `FOR DELETE TO authenticated USING (is_staff_or_admin())` | `scripts/64-sensitive-data-lockdown.sql` |

---

## 9. Catalogue des 194 Index Uniques

| Index | Table | Unique | Colonnes | Source |
|---|---|:---:|---|---|
| `idx_abr_test` | `ab_test_results` | Non | `test_id` | `scripts/08-advanced.sql` |
| `idx_abr_variant` | `ab_test_results` | Non | `variant_id` | `scripts/08-advanced.sql` |
| `idx_abr_user` | `ab_test_results` | Non | `user_id` | `scripts/08-advanced.sql` |
| `idx_agent_decisions_agent` | `agent_decisions` | Non | `agent` | `scripts/04-qr-flow-and-ai-schema.sql` |
| `idx_agent_decisions_date` | `agent_decisions` | Non | `created_at` | `scripts/04-qr-flow-and-ai-schema.sql` |
| `idx_ae_agent` | `agent_executions` | Non | `agent_name` | `scripts/08-advanced.sql` |
| `idx_ae_user` | `agent_executions` | Non | `user_id` | `scripts/08-advanced.sql` |
| `idx_ae_date` | `agent_executions` | Non | `created_at DESC` | `scripts/08-advanced.sql` |
| `idx_ae_trace` | `agent_executions` | Non | `trace_id` | `scripts/08-advanced.sql` |
| `idx_af_exec` | `agent_feedback` | Non | `execution_id` | `scripts/08-advanced.sql` |
| `idx_af_agent` | `agent_feedback` | Non | `agent_name` | `scripts/08-advanced.sql` |
| `idx_anomalies_status` | `anomalies_detected` | Non | `status` | `scripts/08-advanced.sql` |
| `idx_anomalies_severity` | `anomalies_detected` | Non | `severity` | `scripts/08-advanced.sql` |
| `idx_anomalies_date` | `anomalies_detected` | Non | `created_at DESC` | `scripts/08-advanced.sql` |
| `idx_attendance_staff` | `attendance` | Non | `staff_id` | `scripts/08-advanced.sql` |
| `idx_attendance_shift` | `attendance` | Non | `shift_id` | `scripts/08-advanced.sql` |
| `idx_attendance_date` | `attendance` | Non | `check_in_at` | `scripts/08-advanced.sql` |
| `idx_audit_user` | `audit_logs` | Non | `user_id` | `scripts/08-advanced.sql` |
| `idx_audit_entity` | `audit_logs` | Non | `entity_type, entity_id` | `scripts/08-advanced.sql` |
| `idx_audit_action` | `audit_logs` | Non | `action` | `scripts/08-advanced.sql` |
| `idx_audit_date` | `audit_logs` | Non | `created_at DESC` | `scripts/08-advanced.sql` |
| `idx_budgets_month` | `budgets` | Non | `month` | `scripts/08-advanced.sql` |
| `idx_caisse_alert_date` | `caisse_intelligence_alerts` | Non | `business_date DESC` | `scripts/14-caisse-intelligence-complete.sql` |
| `idx_caisse_alert_resolved` | `caisse_intelligence_alerts` | Non | `resolved` | `scripts/14-caisse-intelligence-complete.sql` |
| `idx_cash_reg_mov_date` | `cash_register_movements` | Non | `created_at DESC` | `scripts/13-cash-register-movements.sql` |
| `idx_cash_reg_mov_kind` | `cash_register_movements` | Non | `kind` | `scripts/13-cash-register-movements.sql` |
| `idx_cash_reg_mov_user` | `cash_register_movements` | Non | `performed_by` | `scripts/13-cash-register-movements.sql` |
| `idx_cash_reg_mov_movement_at` | `cash_register_movements` | Non | `movement_at DESC` | `scripts/17-sortie-caisse-trace.sql` |
| `idx_categories_section` | `categories` | Non | `section, display_order` | `scripts/13-digital-menu-and-stock.sql` |
| `idx_categories_active_menu` | `categories` | Non | `display_order, name` | `scripts/69-menu-unified-catalog.sql` |
| `idx_chat_sessions_client` | `chat_sessions` | Non | `client_id` | `scripts/04-qr-flow-and-ai-schema.sql` |
| `idx_ccp_invoice` | `client_credit_payments` | Non | `invoice_id` | `scripts/31-client-credit-and-station-revenue.sql` |
| `idx_ccp_client` | `client_credit_payments` | Non | `client_id` | `scripts/31-client-credit-and-station-revenue.sql` |
| `idx_ccp_date` | `client_credit_payments` | Non | `recorded_at DESC` | `scripts/31-client-credit-and-station-revenue.sql` |
| `idx_ccr_invoice` | `client_credit_reminders` | Non | `invoice_id` | `scripts/31-client-credit-and-station-revenue.sql` |
| `idx_ccr_client` | `client_credit_reminders` | Non | `client_id` | `scripts/31-client-credit-and-station-revenue.sql` |
| `idx_ccr_date` | `client_credit_reminders` | Non | `sent_at DESC` | `scripts/31-client-credit-and-station-revenue.sql` |
| `idx_cme_user` | `client_memory_embeddings` | Non | `user_id` | `scripts/08-advanced.sql` |
| `idx_cme_embedding` | `client_memory_embeddings` | Non | `embedding vector_cosine_ops` | `scripts/08-advanced.sql` |
| `idx_cje_user` | `customer_journey_events` | Non | `user_id` | `scripts/08-advanced.sql` |
| `idx_cje_session` | `customer_journey_events` | Non | `session_id` | `scripts/08-advanced.sql` |
| `idx_cje_event` | `customer_journey_events` | Non | `event_name` | `scripts/08-advanced.sql` |
| `idx_cje_date` | `customer_journey_events` | Non | `created_at DESC` | `scripts/08-advanced.sql` |
| `idx_daily_metrics_day` | `daily_metrics` | Non | `day DESC` | `scripts/08-advanced.sql` |
| `idx_dt_driver` | `delivery_trackings` | Non | `driver_id` | `scripts/11-delivery-tracking.sql` |
| `idx_dt_order` | `delivery_trackings` | Non | `order_id` | `scripts/11-delivery-tracking.sql` |
| `idx_dt_status` | `delivery_trackings` | Non | `status` | `scripts/11-delivery-tracking.sql` |
| `idx_dt_created_at` | `delivery_trackings` | Non | `created_at DESC` | `scripts/11-delivery-tracking.sql` |
| `idx_delivery_zones_polygon` | `delivery_zones` | Non | `polygon` | `docs/DATABASE_SCHEMA.sql` |
| `idx_drivers_online` | `drivers` | Non | `is_online` | `scripts/11-delivery-tracking.sql` |
| `idx_employee_advances_staff` | `employee_advances` | Non | `staff_id` | `scripts/14-caisse-intelligence-complete.sql` |
| `idx_employee_advances_date` | `employee_advances` | Non | `advance_date DESC` | `scripts/14-caisse-intelligence-complete.sql` |
| `idx_event_assignments_request` | `event_assignments` | Non | `request_id` | `scripts/08-advanced.sql` |
| `idx_event_assignments_staff` | `event_assignments` | Non | `staff_id` | `scripts/08-advanced.sql` |
| `idx_event_prep_req` | `event_preparation_items` | Non | `request_id` | `scripts/19-private-events-calendar.sql` |
| `idx_event_quotes_request` | `event_quotes` | Non | `request_id` | `scripts/08-advanced.sql` |
| `idx_event_quotes_status` | `event_quotes` | Non | `status` | `scripts/08-advanced.sql` |
| `idx_event_rem_log_sent` | `event_reminder_log` | Non | `sent_at DESC` | `scripts/19-private-events-calendar.sql` |
| `idx_event_requests_status` | `event_requests` | Non | `status` | `scripts/08-advanced.sql` |
| `idx_event_requests_date` | `event_requests` | Non | `event_date` | `scripts/08-advanced.sql` |
| `idx_event_requests_user` | `event_requests` | Non | `user_id` | `scripts/08-advanced.sql` |
| `idx_event_reservations_event` | `event_reservations` | Non | `event_id` | `scripts/01-create-database-schema.sql` |
| `idx_event_tickets_event` | `event_tickets` | Non | `event_id` | `scripts/04-qr-flow-and-ai-schema.sql` |
| `idx_event_tickets_status` | `event_tickets` | Non | `status` | `scripts/04-qr-flow-and-ai-schema.sql` |
| `idx_event_waitlist_event_status` | `event_waitlist` | Non | `event_id, status` | `scripts/20-events-professional.sql` |
| `idx_event_waitlist_created` | `event_waitlist` | Non | `event_id, created_at` | `scripts/20-events-professional.sql` |
| `idx_events_date` | `events` | Non | `event_date` | `docs/DATABASE_SCHEMA.sql` |
| `idx_expenses_date` | `expenses` | Non | `expense_date` | `scripts/08-advanced.sql` |
| `idx_expenses_category` | `expenses` | Non | `category_id` | `scripts/08-advanced.sql` |
| `idx_expenses_vendor` | `expenses` | Non | `vendor` | `scripts/08-advanced.sql` |
| `idx_expenses_supplier_invoice` | `expenses` | Non | `supplier_invoice_id` | `scripts/12-supplier-invoices.sql` |
| `idx_expenses_cash_mov_unique` | `expenses` | Oui | `cash_movement_id` | `scripts/14-caisse-intelligence-complete.sql` |
| `idx_ext_inc_business_date` | `external_cash_incomes` | Non | `business_date DESC` | `scripts/28-external-cash-incomes.sql` |
| `idx_ext_inc_source` | `external_cash_incomes` | Non | `source` | `scripts/28-external-cash-incomes.sql` |
| `idx_ext_inc_method` | `external_cash_incomes` | Non | `payment_method` | `scripts/28-external-cash-incomes.sql` |
| `idx_ext_inc_user` | `external_cash_incomes` | Non | `performed_by` | `scripts/28-external-cash-incomes.sql` |
| `idx_guest_sessions_parent` | `guest_sessions` | Non | `parent_session_id` | `scripts/18-advanced-table-pos.sql` |
| `idx_guest_sessions_open` | `guest_sessions` | Non | `closed_at` | `scripts/18-advanced-table-pos.sql` |
| `idx_ingredients_low` | `ingredients` | Non | `stock_quantity, threshold_low` | `scripts/06-commercial-ready.sql` |
| `idx_inventory_restaurant` | `inventory_items` | Non | `restaurant_id` | `docs/DATABASE_SCHEMA.sql` |
| `idx_invoice_items_invoice` | `invoice_items` | Non | `invoice_id` | `scripts/06-commercial-ready.sql` |
| `idx_invoice_items_status` | `invoice_items` | Non | `line_status` | `scripts/18-advanced-table-pos.sql` |
| `idx_invoice_items_station` | `invoice_items` | Non | `station` | `scripts/31-client-credit-and-station-revenue.sql` |
| `idx_invoice_items_order_item_id` | `invoice_items` | Non | `order_item_id` | `scripts/37-invoice-order-item-link.sql` |
| `idx_invoice_items_invoice_id` | `invoice_items` | Non | `invoice_id` | `scripts/37-invoice-order-item-link.sql` |
| `idx_invoice_offer_red_invoice` | `invoice_offer_redemptions` | Non | `invoice_id` | `scripts/18-advanced-table-pos.sql` |
| `idx_invoices_order` | `invoices` | Non | `order_id` | `scripts/06-commercial-ready.sql` |
| `idx_invoices_status` | `invoices` | Non | `status` | `scripts/06-commercial-ready.sql` |
| `idx_invoices_date` | `invoices` | Non | `created_at` | `scripts/06-commercial-ready.sql` |
| `idx_invoices_payment_state` | `invoices` | Non | `payment_state` | `scripts/31-client-credit-and-station-revenue.sql` |
| `idx_invoices_credit_due` | `invoices` | Non | `credit_due_at` | `scripts/31-client-credit-and-station-revenue.sql` |
| `idx_invoices_credit_client` | `invoices` | Non | `customer_id, payment_state` | `scripts/31-client-credit-and-station-revenue.sql` |
| `idx_loyalty_tx_user` | `loyalty_transactions` | Non | `user_id` | `scripts/06-commercial-ready.sql` |
| `idx_menu_homepage_sections_key` | `menu_homepage_sections` | Non | `section_key, display_order` | `scripts/58-menu-homepage-sections.sql` |
| `idx_menu_items_restaurant` | `menu_items` | Non | `restaurant_id` | `docs/DATABASE_SCHEMA.sql` |
| `idx_menu_items_category` | `menu_items` | Non | `category_id` | `docs/DATABASE_SCHEMA.sql` |
| `idx_mv_model` | `model_versions` | Non | `model_id` | `scripts/08-advanced.sql` |
| `idx_mv_current` | `model_versions` | Non | `model_id` | `scripts/08-advanced.sql` |
| `idx_notifications_user` | `notifications` | Non | `user_id, is_read` | `docs/DATABASE_SCHEMA.sql` |
| `idx_notifications_recipient` | `notifications` | Non | `recipient_id` | `scripts/06-commercial-ready.sql` |
| `idx_notifications_unread` | `notifications` | Non | `recipient_id, created_at DESC` | `scripts/06-commercial-ready.sql` |
| `idx_notifications_type` | `notifications` | Non | `type` | `scripts/06-commercial-ready.sql` |
| `idx_oir_order` | `order_item_refusals` | Non | `order_id` | `scripts/29-station-acceptance-and-availability.sql` |
| `idx_oir_station_date` | `order_item_refusals` | Non | `station, created_at DESC` | `scripts/29-station-acceptance-and-availability.sql` |
| `idx_order_items_order` | `order_items` | Non | `order_id` | `scripts/01-create-database-schema.sql` |
| `idx_order_items_station_status` | `order_items` | Non | `station, station_status` | `scripts/10-stations.sql` |
| `idx_order_items_station_order` | `order_items` | Non | `station, order_id` | `scripts/10-stations.sql` |
| `idx_order_items_refused_at` | `order_items` | Non | `refused_at` | `scripts/29-station-acceptance-and-availability.sql` |
| `idx_order_items_replacement_of` | `order_items` | Non | `replacement_of_item_id` | `scripts/29-station-acceptance-and-availability.sql` |
| `idx_order_items_options_snapshot` | `order_items` | Non | `options_snapshot` | `scripts/62-order-item-options-snapshot.sql` |
| `idx_orders_user` | `orders` | Non | `user_id` | `docs/DATABASE_SCHEMA.sql` |
| `idx_orders_restaurant` | `orders` | Non | `restaurant_id` | `docs/DATABASE_SCHEMA.sql` |
| `idx_orders_status` | `orders` | Non | `status` | `docs/DATABASE_SCHEMA.sql` |
| `idx_orders_created` | `orders` | Non | `created_at DESC` | `docs/DATABASE_SCHEMA.sql` |
| `idx_orders_date` | `orders` | Non | `created_at` | `scripts/01-create-database-schema.sql` |
| `idx_orders_table` | `orders` | Non | `table_id` | `scripts/04-qr-flow-and-ai-schema.sql` |
| `idx_orders_session` | `orders` | Non | `session_id` | `scripts/04-qr-flow-and-ai-schema.sql` |
| `idx_orders_source` | `orders` | Non | `source` | `scripts/04-qr-flow-and-ai-schema.sql` |
| `idx_payments_invoice` | `payments` | Non | `invoice_id` | `scripts/06-commercial-ready.sql` |
| `idx_payments_order` | `payments` | Non | `order_id` | `scripts/06-commercial-ready.sql` |
| `idx_payments_status` | `payments` | Non | `status` | `scripts/06-commercial-ready.sql` |
| `idx_payments_method` | `payments` | Non | `method` | `scripts/06-commercial-ready.sql` |
| `idx_payments_provider` | `payments` | Non | `provider_ref` | `scripts/06-commercial-ready.sql` |
| `idx_payments_batch` | `payments` | Non | `payment_batch_id` | `scripts/18-advanced-table-pos.sql` |
| `idx_private_event_hist_req` | `private_event_status_history` | Non | `request_id, created_at DESC` | `scripts/19-private-events-calendar.sql` |
| `idx_product_modifier_groups_product` | `product_modifier_groups` | Non | `product_id` | `scripts/33-jannat-bloudan-menu.sql` |
| `idx_product_modifiers_group` | `product_modifiers` | Non | `group_id` | `scripts/33-jannat-bloudan-menu.sql` |
| `idx_product_recommendations_product` | `product_recommendations` | Non | `product_id` | `scripts/34-menu-cms.sql` |
| `idx_product_recommendations_order` | `product_recommendations` | Non | `product_id, display_order` | `scripts/34-menu-cms.sql` |
| `idx_product_variant_groups_product` | `product_variant_groups` | Non | `product_id` | `scripts/33-jannat-bloudan-menu.sql` |
| `idx_product_variants_group` | `product_variants` | Non | `group_id` | `scripts/33-jannat-bloudan-menu.sql` |
| `idx_products_category` | `products` | Non | `category_id` | `scripts/01-create-database-schema.sql` |
| `idx_products_available` | `products` | Non | `is_available` | `scripts/01-create-database-schema.sql` |
| `idx_products_station` | `products` | Non | `station` | `scripts/10-stations.sql` |
| `idx_products_display_order` | `products` | Non | `display_order` | `scripts/34-menu-cms.sql` |
| `idx_products_archived` | `products` | Non | `is_archived` | `scripts/34-menu-cms.sql` |
| `idx_products_active_menu` | `products` | Non | `category_id, display_order, name` | `scripts/69-menu-unified-catalog.sql` |
| `idx_profiles_email` | `profiles` | Non | `email` | `scripts/23-client-profiles-confirm.sql` |
| `idx_promotional_offers_active` | `promotional_offers` | Non | `active` | `scripts/18-advanced-table-pos.sql` |
| `idx_promotional_offers_visibility` | `promotional_offers` | Non | `visibility` | `scripts/21-promotions-module.sql` |
| `idx_promos_active` | `promotions` | Non | `active, starts_at, ends_at` | `scripts/06-commercial-ready.sql` |
| `uq_pns_day_role_digest` | `purchase_notification_seen` | Oui | `business_date, audience_role, digest_key` | `scripts/30-purchases-to-plan.sql` |
| `idx_prl_reco` | `purchase_recommendation_log` | Non | `recommendation_id, created_at DESC` | `scripts/30-purchases-to-plan.sql` |
| `idx_prl_action_date` | `purchase_recommendation_log` | Non | `action, created_at DESC` | `scripts/30-purchases-to-plan.sql` |
| `idx_reorder_status` | `reorder_requests` | Non | `status` | `scripts/06-commercial-ready.sql` |
| `idx_reorder_urgency` | `reorder_requests` | Non | `urgency` | `scripts/30-purchases-to-plan.sql` |
| `idx_reorder_status_urg` | `reorder_requests` | Non | `status, urgency` | `scripts/30-purchases-to-plan.sql` |
| `idx_reorder_assigned` | `reorder_requests` | Non | `assigned_to` | `scripts/30-purchases-to-plan.sql` |
| `idx_reorder_event` | `reorder_requests` | Non | `event_id` | `scripts/30-purchases-to-plan.sql` |
| `idx_reorder_deadline` | `reorder_requests` | Non | `deadline` | `scripts/30-purchases-to-plan.sql` |
| `uq_reorder_dedup_open` | `reorder_requests` | Oui | `dedup_key` | `scripts/30-purchases-to-plan.sql` |
| `idx_reservation_reminders_res` | `reservation_reminders` | Non | `reservation_id` | `scripts/06-commercial-ready.sql` |
| `idx_reservations_date` | `reservations` | Non | `reservation_date, reservation_time` | `docs/DATABASE_SCHEMA.sql` |
| `idx_reservations_user` | `reservations` | Non | `user_id` | `docs/DATABASE_SCHEMA.sql` |
| `idx_tables_status` | `restaurant_tables` | Non | `status` | `scripts/04-qr-flow-and-ai-schema.sql` |
| `uq_restaurant_tables_table_code` | `restaurant_tables` | Oui | `table_code` | `scripts/24-restaurant-tables-qr-admin.sql` |
| `idx_restaurant_tables_cleaning` | `restaurant_tables` | Non | `status, cleaning_since` | `scripts/61-table-cleaning-lifecycle.sql` |
| `idx_restaurants_location` | `restaurants` | Non | `location` | `docs/DATABASE_SCHEMA.sql` |
| `idx_reviews_user` | `reviews` | Non | `user_id` | `scripts/06-commercial-ready.sql` |
| `idx_reviews_rating` | `reviews` | Non | `rating` | `scripts/06-commercial-ready.sql` |
| `idx_reviews_sentiment` | `reviews` | Non | `sentiment_label` | `scripts/06-commercial-ready.sql` |
| `idx_shifts_staff` | `shifts` | Non | `staff_id` | `scripts/08-advanced.sql` |
| `idx_shifts_date` | `shifts` | Non | `shift_date` | `scripts/08-advanced.sql` |
| `idx_staff_user_id` | `staff` | Oui | `user_id` | `scripts/06-commercial-ready.sql` |
| `idx_staff_position` | `staff` | Non | `position` | `scripts/06-commercial-ready.sql` |
| `idx_staff_job_role` | `staff_profiles` | Non | `job_role` | `scripts/05-roles-and-auth-alignment.sql` |
| `idx_staff_status` | `staff_profiles` | Non | `status` | `scripts/05-roles-and-auth-alignment.sql` |
| `idx_station_avail_log_station_date` | `station_availability_log` | Non | `station, changed_at DESC` | `scripts/29-station-acceptance-and-availability.sql` |
| `idx_stock_movements_ingredient` | `stock_movements` | Non | `ingredient_id` | `scripts/06-commercial-ready.sql` |
| `idx_stock_movements_date` | `stock_movements` | Non | `created_at` | `scripts/06-commercial-ready.sql` |
| `idx_stock_movements_type` | `stock_movements` | Non | `movement_type` | `scripts/06-commercial-ready.sql` |
| `idx_supplier_invoice_items_invoice` | `supplier_invoice_items` | Non | `invoice_id` | `scripts/12-supplier-invoices.sql` |
| `idx_supplier_invoices_status` | `supplier_invoices` | Non | `status` | `scripts/12-supplier-invoices.sql` |
| `idx_supplier_invoices_date` | `supplier_invoices` | Non | `invoice_date` | `scripts/12-supplier-invoices.sql` |
| `idx_supplier_invoices_supplier` | `supplier_invoices` | Non | `supplier_id` | `scripts/12-supplier-invoices.sql` |
| `idx_suppliers_name` | `suppliers` | Non | `lower(name` | `scripts/12-supplier-invoices.sql` |
| `idx_alerts_table` | `table_alerts` | Non | `table_id, resolved_at` | `scripts/04-qr-flow-and-ai-schema.sql` |
| `idx_alerts_type` | `table_alerts` | Non | `type` | `scripts/04-qr-flow-and-ai-schema.sql` |
| `idx_alerts_pending_type` | `table_alerts` | Non | `table_id, type` | `scripts/60-service-request-alerts.sql` |
| `idx_table_reservations_date` | `table_reservations` | Non | `reservation_date` | `scripts/01-create-database-schema.sql` |
| `idx_table_session_merge_main` | `table_session_merges` | Non | `main_session_id` | `scripts/27-table-session-merges.sql` |
| `idx_table_session_merge_merged` | `table_session_merges` | Non | `merged_session_id` | `scripts/27-table-session-merges.sql` |
| `idx_table_session_merge_created` | `table_session_merges` | Non | `created_at DESC` | `scripts/27-table-session-merges.sql` |
| `idx_table_session_transfer_session` | `table_session_transfers` | Non | `session_id` | `scripts/18-advanced-table-pos.sql` |
| `idx_table_session_transfer_created` | `table_session_transfers` | Non | `created_at DESC` | `scripts/18-advanced-table-pos.sql` |
| `idx_sessions_table` | `table_sessions` | Non | `table_id` | `scripts/04-qr-flow-and-ai-schema.sql` |
| `idx_sessions_open` | `table_sessions` | Non | `closed_at` | `scripts/04-qr-flow-and-ai-schema.sql` |
| `idx_table_sessions_one_open_per_table` | `table_sessions` | Oui | `table_id` | `scripts/35-table-session-consistency.sql` |
| `idx_tables_restaurant` | `tables` | Non | `restaurant_id` | `docs/DATABASE_SCHEMA.sql` |
| `translation_cache_lang_idx` | `translation_cache` | Non | `source_lang, target_lang` | `scripts/16-translation-cache.sql` |
| `idx_user_addresses_user` | `user_addresses` | Non | `user_id` | `docs/DATABASE_SCHEMA.sql` |
| `idx_user_addresses_location` | `user_addresses` | Non | `location` | `docs/DATABASE_SCHEMA.sql` |
| `idx_users_email` | `users` | Non | `email` | `docs/DATABASE_SCHEMA.sql` |
| `idx_users_role` | `users` | Non | `role` | `docs/DATABASE_SCHEMA.sql` |
