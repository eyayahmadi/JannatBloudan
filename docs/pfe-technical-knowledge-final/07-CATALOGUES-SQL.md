# Catalogues SQL — synthèse vérifiée

Généré depuis `preuves/sql-schema-inventory.json`.

## Réconciliation des comptages annoncés

| Objet | Ancien rapport | Brut (occurrences) | Dédoublonné |
|-------|----------------|--------------------|--------------|
| Tables actives | 114 | CREATE 134 | **114** noms uniques |
| Fonctions/RPC | 27 | 39 | **25** |
| Triggers | 64 | 64 | **50** |
| Politiques RLS | 70 | 37 | **37** |
| Index | 226 | 226 | **194** |
| Vues | 28 | 26 | **18** |
| FK | — | — | **212** |
| Enums | — | 9 types | **4** uniques |

**Note RLS 70 vs 37** : comptage antérieur = occurrences `CREATE POLICY` partielles ou doublons scripts ; inventaire détaillé = **37 noms uniques**.

## Fichiers sources SQL

96 fichiers (`scripts/`, `supabase/migrations/`, `docs/DATABASE_SCHEMA.sql`).

## Extraits

### Vues (liste)

- `v_tables_to_cashout` (undefined)
- `v_users_with_role` (undefined)
- `v_daily_revenue` (undefined)
- `v_low_stock` (undefined)
- `v_top_products` (undefined)
- `v_daily_pnl` (undefined)
- `v_agent_stats` (undefined)
- `v_pending_event_requests` (undefined)
- `v_station_queue` (undefined)
- `v_station_stats` (undefined)
- `v_active_deliveries` (undefined)
- `v_driver_stats` (undefined)
- `v_station_availability` (undefined)
- `v_purchase_recommendations` (undefined)
- `v_urgent_purchases` (undefined)
- `v_client_credit_summary` (undefined)
- `v_station_daily_revenue` (undefined)
- `v_station_top_items` (undefined)

### Triggers (échantillon 25)

- `update_users_updated_at` on users — undefined
- `update_menu_items_updated_at` on menu_items — undefined
- `update_orders_updated_at` on orders — undefined
- `update_reservations_updated_at` on reservations — undefined
- `update_events_updated_at` on events — undefined
- `update_products_updated_at` on products — undefined
- `update_restaurant_tables_updated_at` on restaurant_tables — undefined
- `update_event_tickets_updated_at` on event_tickets — undefined
- `update_client_memory_updated_at` on client_memory — undefined
- `update_chat_sessions_updated_at` on chat_sessions — undefined
- `update_product_analytics_updated_at` on product_analytics — undefined
- `users_sync_role_from_role_id` on users — undefined
- `update_staff_profiles_updated_at` on staff_profiles — undefined
- `update_staff_updated_at` on staff — undefined
- `update_invoices_updated_at` on invoices — undefined
- `update_payments_updated_at` on payments — undefined
- `update_ingredients_updated_at` on ingredients — undefined
- `update_reorder_requests_updated_at` on reorder_requests — undefined
- `update_loyalty_accounts_updated_at` on loyalty_accounts — undefined
- `update_promotions_updated_at` on promotions — undefined
- `on_auth_user_created` on auth.users — undefined
- `update_event_packages_updated_at` on event_packages — undefined
- `update_event_requests_updated_at` on event_requests — undefined
- `update_event_quotes_updated_at` on event_quotes — undefined
- `update_expenses_updated_at` on expenses — undefined

Voir JSON pour listes complètes triggers, policies, indexes, FK.
