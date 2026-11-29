# Phase 1 — Audit (résumé)

## Existant

- Frontend Next.js : admin, QR, web, waiter, POS, cuisine, bar, chicha, réservations.
- Données : Supabase Postgres (`categories`, `products`, `orders`, `table_reservations`, …).
- Menu canonique : `lib/menu/menu-catalog-service.ts`, routes `app/api/menu`, `app/api/admin/catalog`.

## Bounded contexts retenus

1. **Identité / Auth** — Supabase JWT, rôles staff  
2. **Menu** — catalogue unique  
3. **Commande** — orders, tables, paiements, stations (frontend)  
4. **Réservation** — `table_reservations`

## Dépendances extraites

- Order → Menu (validation synchrone)  
- Réservation → Order (tables, phase ultérieure)  
- Tous les clients → API Gateway

## Non migré (encore monolithe Next)

- Enrichissement menu (i18n, modifiers, variants, stations)  
- RPC `insert_table_order_with_items`, sessions table, caisse, stations temps réel  
- Admin CRUD complet via microservices  
- Auth RBAC sur toutes les routes gateway