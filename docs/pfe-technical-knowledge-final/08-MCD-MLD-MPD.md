# 08 — Modélisation Conceptuelle, Logique et Physique des Données (MCD · MLD · MPD)

> Ce document complète le dictionnaire exhaustif (`07-DICTIONNAIRE-DE-DONNEES.md`) en formalisant le **MCD global**, les **MCD/ERD par domaine**, le **MLD relationnel**, le **MPD PostgreSQL/Supabase** et les **divergences potentielles** entre les migrations locales et la base distante.

---

## 1. MCD Global & MCD/ERD Détaillés par Domaine

Quatre diagrammes ERD/MCD éditables vérifiés contre les `212` clés étrangères SQL sont livrés dans `diagrammes/database/` :
1. **`DB-01-mcd-global.mmd`** : Vue globale des 16 entités maîtresses (`USERS`, `CATEGORIES`, `PRODUCTS`, `RESTAURANT_TABLES`, `TABLE_SESSIONS`, `ORDERS`, `ORDER_ITEMS`, `DELIVERIES`, `INVOICES`, `PAYMENTS`, `SUPPLIERS`, `SUPPLIER_INVOICES`, `SUPPLIER_INVOICE_ITEMS`, `INGREDIENTS`, `EVENTS`, `EVENT_BOOKINGS`, `AUDIT_LOGS`).
2. **`DB-02-erd-catalogue-commandes-kds.mmd`** : Domaine Catalogue, Tables/Sessions, Commandes multi-canaux, KDS et Livraison.
3. **`DB-03-erd-caisse-finance-achats-events.mmd`** : Domaine Facturation, Paiements fractionnés, Crédits, Mouvements Caisse, Fournisseurs/OCR et Événements.
4. **`DB-04-erd-bi-ia-rag-audit.mmd`** : Domaine Traçabilité (`audit_logs`), Observabilité IA (`agent_executions`), Mémoire RAG (`client_memory_embeddings` avec `vector(1536)`) et Avis (`reviews`).

---

## 2. Justification des Cardinalités & Contraintes SQL

| Relation | Cardinalité | Nature (Obligatoire / Facultative) | Source SQL vérifiée |
|---|---|---|---|
| `categories (1) — (0..*) products` | `1:N` | Facultative côté catégorie (une catégorie peut être vide), facultative/nullable ou `ON DELETE SET NULL` selon migration côté produit | `products.category_id -> categories(id)` |
| `restaurant_tables (1) — (0..*) table_sessions` | `1:N` | Une table accumule un historique de sessions successives | `table_sessions.table_id -> restaurant_tables(id)` |
| `table_sessions (0..1) — (0..*) orders` | `0..1:N` | Facultative côté commande (une commande livraison ou walk-in n'a pas de `session_id`) | `orders.session_id -> table_sessions(id)` |
| `orders (1) — (1..*) order_items` | `1:N` (composition) | Obligatoire : une commande possède au moins une ligne, suppression en cascade (`ON DELETE CASCADE`) | `order_items.order_id -> orders(id)` |
| `products (0..1) — (0..*) order_items` | `0..1:N` | Facultative (préserve l'historique comptable même si un produit est archivé) | `order_items.product_id -> products(id)` |
| `orders (1) — (0..1) deliveries` | `1:0..1` | Uniquement pour le canal livraison | `deliveries.order_id -> orders(id)` |
| `invoices (0..1) — (0..*) payments` | `0..1:N` | Autorise le **paiement fractionné** (plusieurs lignes `payments` pour une même `invoice`) | `payments.invoice_id -> invoices(id)` |
| `suppliers (1) — (0..*) supplier_invoices` | `1:N` | Un fournisseur émet plusieurs factures | `supplier_invoices.supplier_id -> suppliers(id)` |
| `supplier_invoices (1) — (1..*) supplier_invoice_items` | `1:N` (composition) | Lignes extraites par OCR IA | `supplier_invoice_items.supplier_invoice_id -> supplier_invoices(id)` |
| `events (1) — (0..*) event_bookings` | `1:N` | Billets/réservations associés à un événement public | `event_bookings.event_id -> events(id)` |
| **Associations N:M (Plusieurs-à-Plusieurs)** | `N:M` | Implémentées via tables de jonction dédiées : `orders ↔ products` via `order_items`, `products ↔ ingredients` via recettes/fiches techniques, `supplier_invoices ↔ ingredients` via `supplier_invoice_items`, `products ↔ option_groups` via `product_option_groups`/`product_options` | `preuves/sql-schema-inventory.json` |

---

## 3. MLD — Modèle Logique de Données (Synthèse des Clés Principales)

- `USERS(id PK, email UK, full_name, phone, role, loyalty_points, is_active, created_at)`
- `CATEGORIES(id PK, slug UK, name, name_fr, name_de, name_ar, display_order, is_active)`
- `PRODUCTS(id PK, #category_id FK, name, name_fr, name_de, name_ar, price, stock_quantity, station, is_available, is_popular)`
- `RESTAURANT_TABLES(id PK, table_number UK, capacity, zone, status, qr_token)`
- `TABLE_SESSIONS(id PK, #table_id FK, status, paid, payment_method, opened_at, closed_at)`
- `ORDERS(id PK, #user_id FK, #table_id FK, #session_id FK, channel, order_type, status, total, notes, created_at)`
- `ORDER_ITEMS(id PK, #order_id FK, #product_id FK, quantity, unit_price, selected_options JSONB, station, station_status)`
- `INVOICES(id PK, #order_id FK, #session_id FK, #cashier_id FK, subtotal_ht, tva_amount, discount_amount, total, status, billing_type, payment_stage, payment_split JSONB, paid_at)`
- `PAYMENTS(id PK, #invoice_id FK, #order_id FK, #session_id FK, #processed_by FK, amount, currency, method, status, provider, payment_batch_id, processed_at)`
- `SUPPLIER_INVOICES(id PK, #supplier_id FK, invoice_number, invoice_date, total_ttc, extraction_confidence, status)`
- `SUPPLIER_INVOICE_ITEMS(id PK, #supplier_invoice_id FK, #ingredient_id FK, raw_label, quantity, unit_price, vat_rate)`
- `AUDIT_LOGS(id PK, #user_id FK, user_email, action, entity_type, entity_id, old_values JSONB, new_values JSONB, metadata JSONB, created_at)`
- `AGENT_EXECUTIONS(id PK, #user_id FK, agent_name, status, latency_ms, input JSONB, output JSONB, created_at)`
- `CLIENT_MEMORY_EMBEDDINGS(id PK, session_id, content, embedding VECTOR(1536), created_at)`

*(L'intégralité des 114 tables et de leurs colonnes est détaillée dans `07-DICTIONNAIRE-DE-DONNEES.md`.)*

---

## 4. MPD — Spécificités Physiques PostgreSQL / Supabase

- **Types physiques avancés** : `uuid` (`gen_random_uuid()`), `numeric(10,2)` pour tous les montants monétaires, `timestamptz` (UTC), `jsonb` pour options de commande, ventilation split et métadonnées d'audit, et `vector(1536)` (extension `pgvector`) pour le RAG sémantique.
- **Performance & Indexation** : **194 index uniques** (B-Tree sur clés étrangères, dates `created_at`, statuts KDS, numéros de table, et index vectoriel pour `client_memory_embeddings`).
- **Automatisation SGBD** : **27 fonctions/RPC** (ex. `insert_table_order_with_items`, `match_client_memory`), **50 triggers uniques** (routage KDS, horodatage `updated_at`, anti-élévation `enforce_client_role_on_signup`, synchronisation stock/factures) et **18 vues** (ex. `v_station_queue`, `v_station_stats`).
- **Sécurité physique** : **35 tables** avec Row Level Security activé et **60 politiques RLS uniques**.

---

## 5. Divergences Possibles Migrations Locales vs Base Supabase Déployée

1. **Inaccessibilité DNS locale prouvée** : `cddqfgiffgaztgkrcyep.supabase.co` retourne `NXDOMAIN` et le pooler IPv4 `aws-1-eu-west-1.pooler.supabase.com` retourne `Tenant or user not found` pour cette référence de projet. Il est donc **impossible localement de faire un `pg_dump --schema-only` en direct** contre la base de production.
2. **Coexistence de deux dossiers de scripts** : le dépôt contient à la fois `supabase/migrations/*.sql` et `scripts/*.sql` (`96` fichiers au total). Certaines migrations ont pu être appliquées manuellement dans l'éditeur SQL de Supabase sans ordre strict garanti ; c'est pourquoi le comptage net (`114` tables) repose sur la déduplication chronologique du dépôt et devra être croisé par un `SELECT count(*) FROM information_schema.tables WHERE table_schema='public'` une fois la référence projet Supabase active reconnectée.
3. **Gestion défensive des FKs `users`** : `lib/caisse/resolve-staff-user-id.ts` (`ensureStaffUserId()`) et `lib/caisse/audit.ts:58-65` (fallback `user_id: null` sur erreur PostgreSQL `23503`) montrent que `auth.users` et `public.users` peuvent parfois se désynchroniser si le trigger de synchro n'a pas tourné en production — le code compense défensivement cette divergence.
