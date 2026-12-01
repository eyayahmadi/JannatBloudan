# FUNC-CRIT-001 — Commande client via QR table

| # | Champ | Valeur |
|---|--------|--------|
| 1 | Identifiant | FUNC-CRIT-001 |
| 2 | Nom | Commande QR table |
| 3 | Module | Commandes / QR |
| 4 | Acteurs | CLIENT, anon (selon table), SERVER (supervision) |
| 5 | Objectif métier | Saisir articles sans serveur physique immédiat |
| 6 | Description | Panier table → persistance commande + lignes en transaction |
| 7 | Préconditions | Session table valide, menu disponible |
| 8 | Déclencheur | Validation panier client |
| 9 | Scénario nominal | UI → POST /api/orders/qr → RPC → KDS new |
| 10 | Alternatifs | Walk-in serveur via autre route |
| 11 | Erreurs | 400 validation, 500 DB, 403 RLS |
| 12 | Postconditions | order + order_items créés |
| 13 | Règles | Dispatch station, prix TTC |
| 14 | Frontend | `app/table/[tableId]/order/page.tsx` |
| 15 | API | `POST /api/orders/qr` |
| 16 | Backend | handlers qr, `lib/orders/*` |
| 17 | SQL | RPC `insert_table_order_with_items`, tables orders/order_items |
| 18 | Algorithmes | TVA ligne si applicable |
| 19 | Permissions | Public/partiel — voir garde route |
| 20 | Dépendances | menu cache, table_sessions |
| 21 | Tests | E2E pfe-critical-workflows |
| 22 | Statut | [C] |
| 23 | Valeur | Multicanal, réduction erreurs oral |
| 24 | Diagrammes | SEQ-QR-001, sequence-commande-qr-paiement.mmd |
| 25 | Captures | QR commande mobile |
| 26 | Références | `app/api/orders/qr/route.ts`, `scripts/68-qr-order-checkout.sql` |