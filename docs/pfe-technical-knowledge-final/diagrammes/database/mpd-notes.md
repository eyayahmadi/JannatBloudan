# MPD — notes de mapping physique (PostgreSQL / Supabase)

Le MPD n'est pas un fichier SQL unique : il résulte de **l'application cumulative** des scripts `scripts/0*.sql`.

## Types dominants

| Concept logique | Type PostgreSQL |
|---------------|-----------------|
| Identifiants | `UUID` (gen_random_uuid()) |
| Montants | `DECIMAL(10,2)` ou `NUMERIC` |
| Horodatage | `TIMESTAMPTZ` |
| JSON flexible | `JSONB` (permissions, horaires) |
| Vecteurs RAG | `vector(1536)` extension pgvector |

## Index représentatifs

Voir `01-create-database-schema.sql` : idx sur `orders(status)`, `orders(created_at)`, `products(category_id)`, etc.

## Triggers & fonctions (MPD comportemental)

- `update_updated_at_column` + triggers produits/users/orders
- Stations : `auto_dispatch_station`, `sync_order_from_items`
- Audit : `log_audit_event` sur invoices/payments/products/users
- QR : `insert_table_order_with_items`

## RLS

Politiques dans scripts 63–64 — **à valider** sur instance active.

## Storage

Bucket images menu — migration `20-menu-product-images-storage.sql`.