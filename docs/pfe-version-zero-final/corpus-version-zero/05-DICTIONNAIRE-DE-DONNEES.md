# 05 — Dictionnaire de Données et Ingénierie de la Persistance (PostgreSQL / Supabase)

## 1. Caractéristiques générales du SGBD et de la couche Supabase

| Élément | Valeur exacte extraite du dépôt `[CODE VÉRIFIÉ]` |
|---|---|
| **SGBD & Plateforme** | **PostgreSQL** hébergé sur **Supabase** (Auth JWT, Row Level Security, Realtime publications, Storage bucket `menu-product-images`, extension vectorielle **`pgvector`** 1536 dimensions) |
| **Fichiers SQL recensés** | **96 fichiers `.sql`** (`docs/DATABASE_SCHEMA.sql`, `scripts/01-...` à `scripts/42+...`, `supabase/migrations/` [3 fichiers]) |
| **Tables uniques** | **114 tables PostgreSQL** (`public.*`) |
| **Fonctions / RPC** | **27 fonctions SQL / PL/pgSQL** |
| **Index / Vues / Triggers / RLS** | **226 index (`CREATE INDEX`)** · **28 vues (`CREATE VIEW`)** · **64 triggers** · **70 politiques RLS (`CREATE POLICY`)** |
| **Modèle analytique** | **Aucun Data Warehouse séparé ni modèle en étoile physique artificiel** : les traitements BI et DataOps interrogent et agrègent le schéma opérationnel (avec tables analytiques dédiées `daily_metrics`, `product_analytics`, `sales_reports`). |

---

## 2. Dictionnaire détaillé des tables majeures (par nature de données)

### 2.1 Données Transactionnelles & Opérationnelles (ERP / QR / KDS / Livraison)

| Table | Rôle métier | Colonnes clés & Types principaux | Clés / Intégrité / Triggers |
|---|---|---|---|
| `categories` | Catégories multilingues du menu | `id (uuid PK)`, `name`, `name_fr/en/de/ar`, `slug`, `display_order (int)`, `is_active (bool)` | PK `id` ; tri `display_order` (`38-category-display-order.sql`) |
| `products` | Source unique du catalogue et stock | `id (uuid PK)`, `category_id (FK)`, `name`, `description`, `price (numeric)`, `stock_quantity (int)`, `is_available (bool)`, `station`, `image_url` | FK `category_id → categories.id` ; trigger `audit_logs` (`21-audit-products-api-actor.sql`) |
| `product_variants` & `product_modifiers` | Variantes (tailles) et suppléments tarifés | `id (uuid PK)`, `product_id / group_id (FK)`, `name`, `name_ar`, `price_delta (numeric)` | FK vers `products` / `product_*_groups` |
| `restaurant_tables` | Plan de salle physique Jannat Bloudan | `id (uuid PK)`, `table_number`, `label`, `capacity (int)`, `qr_token`, `status`, `zone` | Tables réelles (`32-jannat-real-tables.sql`, `33-add-t41-n15.sql`) |
| `table_sessions` & `guest_sessions` | Occupation table & sous-sessions convives | `id (uuid PK)`, `table_id (FK)`, `status`, `opened_at`, `closed_at` | RPC `ensure_table_session` ; fusions (`table_session_merges`), transferts (`table_session_transfers`) |
| `orders` | En-tête de commande multi-canaux | `id (uuid PK)`, `session_id (FK)`, `table_id`, `channel (qr/pos/server/delivery/walk-in)`, `status`, `total (numeric)`, `created_at` | Trigger `sync_order_from_items`, `decrement_stock_for_order`, publication Realtime (`36-realtime-publications.sql`) |
| `order_items` | Lignes de commande routées par station KDS | `id (uuid PK)`, `order_id (FK)`, `product_id (FK)`, `quantity (int)`, `unit_price (numeric)`, `station (kitchen/bar/shisha)`, `station_status`, `notes` | FK `order_id`, `product_id` ; trigger `auto_dispatch_station`, `track_station_status_change` |
| `order_item_refusals` & `station_availability` | Refus cuisine et ouverture/fermeture stations | `id (uuid PK)`, `order_item_id`, `station`, `reason`, `is_available` | RPC `refuse_order_items_bulk` ; trigger `log_station_availability_change` |
| `drivers`, `delivery_zones`, `delivery_trackings` | Livraisons & position GPS | `id`, `order_id`, `driver_id`, `lat`, `lng`, `status`, `updated_at` | Trigger `fn_drivers_touch_updated_at`, `fn_dt_touch_updated_at` |

### 2.2 Données Financières, Caisse & Approvisionnement

| Table | Rôle métier | Colonnes clés & Contraintes | Sensibilité PII |
|---|---|---|---|
| `invoices` & `invoice_items` | Factures clients TTC/HT/TVA & lignes | `id (uuid PK)`, `order_id`, `session_id`, `subtotal_ht`, `tva_amount`, `discount_amount`, `total`, `status`, `billing_type`, `payment_stage`, `payment_split (jsonb)` | Moyenne (`medium`) |
| `payments` | Encaissements unitaires ou fractionnés | `id (uuid PK)`, `invoice_id (FK)`, `order_id (FK)`, `amount (numeric)`, `currency ('EUR')`, `method`, `status`, `provider`, `processed_by`, `payment_batch_id` | Moyenne (`medium`) |
| `cash_register_movements` & `cash_day_closings` | Sorties espèces, justificatifs & clôtures Z | `id`, `type`, `amount`, `reason`, `attachment_url`, `closing_date`, `expected_cash`, `actual_cash` | Moyenne (`medium`) |
| `client_credit_limits`, `client_credit_payments`, `client_credit_reminders` | Comptes clients à crédit & relances | `client_id`, `credit_limit`, `amount_paid`, `due_date`, `reminded_at` | Élevée (`high`) |
| `employee_advances`, `external_cash_incomes`, `expenses`, `budgets` | Avances personnel, recettes annexes & dépenses | `id`, `staff_id / category_id`, `amount`, `date`, `notes` | Moyenne (`medium`) |
| `suppliers`, `supplier_invoices`, `supplier_invoice_items`, `purchases`, `reorder_requests` | Factures fournisseurs OCR & achats | `id`, `supplier_id`, `invoice_number`, `total_ht`, `tva`, `total_ttc`, `extraction_confidence` | Faible (`low`) |
| `finance_tax_settings` | Configuration des taux TVA (19 % / 7 %) | `id`, `default_vat_rate`, `takeaway_vat_rate`, `updated_at` | Aucune (`none`) |

### 2.3 Données Commerciales, CRM, Événements & Identité

- **Identité & RH** : `users`, `profiles`, `user_roles`, `staff`, `staff_profiles`, `shifts`, `attendance` (trigger `enforce_client_role_on_signup`, `sync_auth_user_to_public`, `sync_user_role_from_role_id`).
- **Réservations & Événements** : `reservations`, `table_reservations`, `reservation_reminders`, `events`, `event_packages`, `event_bookings`, `event_reservations`, `event_tickets`, `event_waitlist`, `event_requests`, `event_quotes`, `event_preparation_items`, `private_event_status_history`.
- **Fidélité & Marketing** : `reviews`, `promotions`, `promotional_offers`, `coupons`, `loyalty_accounts`, `loyalty_points`, `loyalty_rewards`, `loyalty_transactions`, `ab_tests`, `ab_test_variants`, `ab_test_results`, `customer_journey_events`.

### 2.4 Données Analytiques, IA, Vectorielles & Gouvernance

| Table | Rôle BI / IA / Sécurité | Détails clés |
|---|---|---|
| `daily_metrics`, `product_analytics`, `sales_reports` | Pré-agrégats analytiques | Support historique BI |
| `client_memory` & `client_memory_embeddings` | Mémoire RAG vectorielle client | Vecteurs `vector(1536)` (`text-embedding-3-small`), RPC `match_client_memory` |
| `agent_executions`, `agent_decisions`, `agent_feedback` | Observabilité AgentOps & signaux RL | `agent_name`, `status (success/error/timeout/blocked)`, `latency_ms`, `tokens_used`, `cost_usd` |
| `anomalies_detected`, `ai_recommendations`, `caisse_intelligence_alerts` | Alertes analytiques & anomalies | Alimente `/admin/ai/anomalies` et `/admin/ai/coordinator` |
| `model_registry`, `model_versions` | Registre SQL des versions de modèles | Complété localement par `data/ml-artifacts/*.json` |
| `audit_logs` | Journal d'audit des opérations critiques | `user_id`, `action`, `entity_type`, `entity_id`, `old_values`, `new_values`, `metadata` (enrichi `correlation_id` + `integrity_sha256` via `lib/caisse/audit.ts`) |
| `translation_cache` | Cache persistant de traductions i18n | `source_text`, `target_lang`, `translated_text` |

---

## 3. Pipelines de données réellement implémentés vs non revendiqués

- **Implémenté et vérifié** :
  1. Pipeline DataOps in-process (`lib/dataops/lineage.ts` v2.1 + `scripts/run-dataops-audit.mjs`) : déduplication idempotente, nettoyage, intégrité référentielle, réconciliation financière `±0,02 €` + dérive cumulée, empreinte SHA-256.
  2. Pipeline d'ingestion vectorielle RAG (`scripts/ingest-embeddings.mjs` + `infrastructure/dataops/pipeline.config.json` v2.0.0) : vectorisation vers `client_memory_embeddings`.
  3. Agrégation BI & Feature Store temps réel (`lib/bi/bi-engine.ts`, `lib/ops/devops-dataops-mlops.ts`).
- **Non revendiqué** : pas d'orchestrateur Airflow/dbt, pas de Data Lake S3/Parquet ni de Data Warehouse OLAP séparé (Snowflake/BigQuery).
