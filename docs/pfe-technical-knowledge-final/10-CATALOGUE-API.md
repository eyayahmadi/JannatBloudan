# 10 — Catalogue Complet des API (Next.js App Router, Microservices Fastify & RPC)

> **Vérification statique exhaustive** (`main` @ `85398e9`) :  
> - **167 fichiers de routes API Next.js** exposant **227 handlers HTTP**.  
> - **116 routes protégées côté serveur** (`requireAdmin()` : **49**, `requireRoles()` : **70**, plus webhooks/cron/session) et **51 routes publiques ou sans garde serveur explicite**.  
> - **28 endpoints Fastify** répartis sur **5 microservices** (`api-gateway:8080`, `auth-service:3001`, `menu-service:3002`, `order-service:3003`, `reservation-service:3004`).  
> - **27 fonctions SQL / RPC PostgreSQL** (cf. `07-DICTIONNAIRE-DE-DONNEES.md`).

---

## 1. Synthèse de Sécurité des Endpoints API

| Catégorie | Volume exact | Détails vérifiés |
|---|---:|---|
| Routes Next.js `app/api/**/route.ts` | **167** | **227** méthodes HTTP exportées |
| Routes avec `requireAdmin()` | **49** | Réservées strictement au rôle canonique `ADMIN` |
| Routes avec `requireRoles(...)` | **70** | Contrôle multi-rôles serveur (`ADMIN`, `CASHIER`, `SERVER`, `KITCHEN`, `BAR`, `SHISHA`, etc.) |
| Routes `service_role` sans auth utilisateur (flux publics/QR) | **7** | `/api/menu`, `/api/orders/[id]`, `/api/orders/qr`, `/api/promotions/active`, `/api/public/table-resolve`, `/api/qr`, `/api/setup/first-admin` |
| Routes à préfixe sensible (`/api/ai/*`, `/api/stations/*`) sans garde serveur | **22** | 20 routes `/api/ai/*` secondaires + 2 GET lecture `/api/stations/*` (signalé en `21-CONTRADICTIONS-ET-LIMITES.md`) |

---

## 2. Catalogue Intégral des 167 Routes API Next.js

| # | URL | Méthodes | Garde Serveur / Auth | Tables SQL | RPC | Externes | Codes HTTP | Audit / RL | Fichier source |
|---:|---|---|---|---|---|---|---|---|---|
| 1 | `/api/admin/audit-logs/[id]` | `GET` | `requireAdmin()` | `audit_logs` | `—` | — | 400, 404, 500 | Audit | `app/api/admin/audit-logs/[id]/route.ts` |
| 2 | `/api/admin/audit-logs` | `GET` | `requireAdmin()` | `audit_logs` | `—` | — | 500 | Audit | `app/api/admin/audit-logs/route.ts` |
| 3 | `/api/admin/bi` | `GET` | `requireRoles(["ADMIN", "STAFF"])` | `orders, products, ingredients, payments, expenses, restaurant_tables, reservations` | `—` | Stripe | 200 | — | `app/api/admin/bi/route.ts` |
| 4 | `/api/admin/catalog` | `GET` | `requireAdmin()` | `ingredients, product_recommendations, product_modifier_groups, product_modifiers, product_variant_groups, product_variants` | `—` | — | 500, 503 | — | `app/api/admin/catalog/route.ts` |
| 5 | `/api/admin/categories/[id]` | `PATCH, DELETE` | `requireAdmin()` | `categories` | `—` | — | 400, 500, 503 | — | `app/api/admin/categories/[id]/route.ts` |
| 6 | `/api/admin/categories/reorder` | `POST` | `requireAdmin()` | `categories` | `—` | — | 400, 503 | — | `app/api/admin/categories/reorder/route.ts` |
| 7 | `/api/admin/categories` | `POST` | `requireAdmin()` | `categories` | `—` | — | 201, 400, 503 | — | `app/api/admin/categories/route.ts` |
| 8 | `/api/admin/finance-tax-settings` | `GET, PATCH` | `requireAdmin()` | `finance_tax_settings` | `—` | — | 200, 400, 500, 503 | — | `app/api/admin/finance-tax-settings/route.ts` |
| 9 | `/api/admin/ingredients` | `GET` | `requireAdmin()` | `ingredients` | `—` | — | 500 | — | `app/api/admin/ingredients/route.ts` |
| 10 | `/api/admin/menu-homepage` | `GET, PUT` | `requireAdmin()` | `menu_homepage_sections, products` | `—` | — | 400, 500, 503 | — | `app/api/admin/menu-homepage/route.ts` |
| 11 | `/api/admin/mlops-experiment` | `GET` | `requireRoles(["ADMIN", "STAFF"])` | `—` | `—` | — | 404 | — | `app/api/admin/mlops-experiment/route.ts` |
| 12 | `/api/admin/modifiers/[id]` | `PATCH, DELETE` | `requireAdmin()` | `product_modifiers` | `—` | — | 400, 500, 503 | — | `app/api/admin/modifiers/[id]/route.ts` |
| 13 | `/api/admin/modifiers` | `GET, POST` | `requireAdmin()` | `product_modifier_groups, product_modifiers` | `—` | — | 201, 400, 500, 503 | — | `app/api/admin/modifiers/route.ts` |
| 14 | `/api/admin/ops-hub` | `GET, POST` | `requireRoles(["ADMIN", "STAFF"])` | `orders, products, categories, ingredients, payments, expenses, reservations` | `—` | — | 200 | — | `app/api/admin/ops-hub/route.ts` |
| 15 | `/api/admin/ops-insights` | `GET` | `requireAdmin()` | `orders, ingredients, caisse_intelligence_alerts` | `—` | — | 500 | — | `app/api/admin/ops-insights/route.ts` |
| 16 | `/api/admin/place-summary` | `GET` | `requireAdmin()` | `—` | `—` | — | 502, 503 | — | `app/api/admin/place-summary/route.ts` |
| 17 | `/api/admin/private-events/[id]/preparation-items/[itemId]` | `PATCH, DELETE` | `requireRoles(STAFF_ROLES=["ADMIN", "SERVER", "CASHIER", "KITCHEN", "BAR", "SHISHA"])` | `event_preparation_items` | `—` | — | 404, 500, 503 | — | `app/api/admin/private-events/[id]/preparation-items/[itemId]/route.ts` |
| 18 | `/api/admin/private-events/[id]/preparation-items` | `GET, POST` | `requireRoles(STAFF_ROLES=["ADMIN", "SERVER", "CASHIER", "KITCHEN", "BAR", "SHISHA"])` | `event_preparation_items` | `—` | — | 201, 400, 500, 503 | — | `app/api/admin/private-events/[id]/preparation-items/route.ts` |
| 19 | `/api/admin/private-events/[id]` | `GET, PATCH` | `requireRoles(STAFF_ROLES=["ADMIN", "SERVER", "CASHIER", "KITCHEN", "BAR", "SHISHA"])` | `event_requests, event_preparation_items, private_event_status_history, event_reminder_log` | `—` | — | 404, 500, 503 | — | `app/api/admin/private-events/[id]/route.ts` |
| 20 | `/api/admin/private-events` | `GET` | `requireRoles(STAFF_ROLES=["ADMIN", "SERVER", "CASHIER", "KITCHEN", "BAR", "SHISHA"])` | `event_requests, event_packages` | `—` | — | 400, 500 | — | `app/api/admin/private-events/route.ts` |
| 21 | `/api/admin/private-events/upcoming` | `GET` | `requireRoles(STAFF_ROLES=["ADMIN", "SERVER", "CASHIER", "KITCHEN", "BAR", "SHISHA"])` | `event_requests` | `—` | — | 500 | — | `app/api/admin/private-events/upcoming/route.ts` |
| 22 | `/api/admin/product-ingredients/[productId]` | `PUT` | `requireAdmin()` | `product_ingredients` | `—` | — | 500, 503 | — | `app/api/admin/product-ingredients/[productId]/route.ts` |
| 23 | `/api/admin/product-recommendations/[productId]` | `GET, PUT` | `requireAdmin()` | `product_recommendations` | `—` | — | 500, 503 | — | `app/api/admin/product-recommendations/[productId]/route.ts` |
| 24 | `/api/admin/products/[id]/duplicate` | `POST` | `requireAdmin()` | `products, product_modifier_groups, product_variant_groups, product_recommendations, product_modifiers, product_variants` | `—` | — | 201, 404, 500, 503 | — | `app/api/admin/products/[id]/duplicate/route.ts` |
| 25 | `/api/admin/products/[id]` | `PATCH, DELETE` | `requireAdmin()` | `products` | `—` | — | 400, 404, 500, 503 | Audit | `app/api/admin/products/[id]/route.ts` |
| 26 | `/api/admin/products/reorder` | `POST` | `requireAdmin()` | `products` | `—` | — | 400, 503 | — | `app/api/admin/products/reorder/route.ts` |
| 27 | `/api/admin/products` | `POST` | `requireAdmin()` | `products` | `—` | — | 201, 400, 503 | — | `app/api/admin/products/route.ts` |
| 28 | `/api/admin/products/upload-image` | `POST` | `requireAdmin()` | `—` | `—` | — | 400, 500, 503 | — | `app/api/admin/products/upload-image/route.ts` |
| 29 | `/api/admin/promotional-offers/[id]/duplicate` | `POST` | `requireAdmin()` | `promotional_offers` | `—` | — | 404, 500, 503 | — | `app/api/admin/promotional-offers/[id]/duplicate/route.ts` |
| 30 | `/api/admin/promotional-offers/[id]` | `PATCH, DELETE` | `requireAdmin()` | `promotional_offers` | `—` | — | 400, 404, 500, 503 | — | `app/api/admin/promotional-offers/[id]/route.ts` |
| 31 | `/api/admin/promotional-offers` | `GET, POST` | `requireAdmin(); requireRoles(ADMIN_STAFF_CASHIER=["ADMIN", "STAFF", "CASHIER"])` | `promotional_offers` | `—` | — | 400, 500, 503 | — | `app/api/admin/promotional-offers/route.ts` |
| 32 | `/api/admin/promotions-analytics` | `GET` | `requireRoles(ALLOW=["ADMIN", "STAFF"])` | `invoice_offer_redemptions, promotional_offers` | `—` | — | 500 | — | `app/api/admin/promotions-analytics/route.ts` |
| 33 | `/api/admin/purchases/notifications` | `GET, POST` | `requireRoles(ALLOW=["ADMIN", "CASHIER"])` | `v_purchase_recommendations, purchase_notification_seen` | `—` | — | 400, 500 | — | `app/api/admin/purchases/notifications/route.ts` |
| 34 | `/api/admin/purchases/recommendations/[id]` | `PATCH, DELETE` | `requireAdmin()` | `reorder_requests, stock_movements, ingredients, expenses, purchase_recommendation_log` | `—` | — | 400, 404, 409, 500, 503 | Audit | `app/api/admin/purchases/recommendations/[id]/route.ts` |
| 35 | `/api/admin/purchases/recommendations/generate` | `POST` | `requireAdmin()` | `ingredients, stock_movements, reorder_requests, purchase_recommendation_log` | `generate_purchase_recommendations` | — | 503 | Audit | `app/api/admin/purchases/recommendations/generate/route.ts` |
| 36 | `/api/admin/purchases/recommendations` | `GET, POST` | `requireAdmin(); requireRoles(READ_ROLES=["ADMIN", "CASHIER"])` | `v_purchase_recommendations, reorder_requests, purchase_recommendation_log` | `—` | — | 400, 500, 503 | Audit | `app/api/admin/purchases/recommendations/route.ts` |
| 37 | `/api/admin/purchases/reports` | `GET` | `requireAdmin()` | `v_purchase_recommendations` | `—` | — | 500 | — | `app/api/admin/purchases/reports/route.ts` |
| 38 | `/api/admin/reports-data` | `GET` | `requireAdmin()` | `payments, invoices, invoice_items, invoice_offer_redemptions, expenses, stock_movements, cash_register_movements, orders, users, products, v_low_stock` | `—` | — | 500 | — | `app/api/admin/reports-data/route.ts` |
| 39 | `/api/admin/restaurant-tables/[id]` | `PATCH, DELETE` | `requireRoles(ALLOW=["ADMIN", "SERVER"])` | `restaurant_tables` | `—` | — | 400, 404, 409, 500, 503 | — | `app/api/admin/restaurant-tables/[id]/route.ts` |
| 40 | `/api/admin/restaurant-tables` | `GET, POST` | `requireRoles(ALLOW=["ADMIN", "SERVER"])` | `restaurant_tables` | `—` | — | 400, 500, 503 | — | `app/api/admin/restaurant-tables/route.ts` |
| 41 | `/api/admin/staff` | `GET, POST` | `requireAdmin()` | `user_roles, staff, users` | `—` | — | 200, 400, 500 | — | `app/api/admin/staff/route.ts` |
| 42 | `/api/admin/supplier-invoices/[id]` | `GET, PATCH, DELETE` | `requireAdmin()` | `supplier_invoices, ingredients, supplier_invoice_items` | `—` | — | 400, 404, 500, 503 | — | `app/api/admin/supplier-invoices/[id]/route.ts` |
| 43 | `/api/admin/supplier-invoices/[id]/upload` | `POST` | `requireAdmin()` | `supplier_invoices, ingredients, supplier_invoice_items` | `—` | — | 400, 404, 500, 503 | — | `app/api/admin/supplier-invoices/[id]/upload/route.ts` |
| 44 | `/api/admin/supplier-invoices/[id]/validate` | `POST` | `requireAdmin()` | `supplier_invoices, ingredients, expense_categories, stock_movements, expenses, supplier_invoice_items, suppliers` | `—` | — | 400, 404, 500, 503 | — | `app/api/admin/supplier-invoices/[id]/validate/route.ts` |
| 45 | `/api/admin/supplier-invoices` | `GET, POST` | `requireAdmin()` | `supplier_invoices, suppliers, supplier_invoice_items` | `—` | — | 201, 500, 503 | — | `app/api/admin/supplier-invoices/route.ts` |
| 46 | `/api/admin/supplier-stats` | `GET` | `requireAdmin()` | `supplier_invoices` | `—` | — | 500 | — | `app/api/admin/supplier-stats/route.ts` |
| 47 | `/api/admin/upload-image` | `POST` | `requireAdmin()` | `—` | `—` | — | 400, 500, 503 | — | `app/api/admin/upload-image/route.ts` |
| 48 | `/api/admin/users/[id]` | `PATCH, DELETE` | `requireAdmin()` | `—` | `—` | — | 400, 404 | — | `app/api/admin/users/[id]/route.ts` |
| 49 | `/api/admin/users` | `GET, POST` | `requireAdmin()` | `—` | `—` | — | 201, 400, 500 | — | `app/api/admin/users/route.ts` |
| 50 | `/api/admin/variants/[id]` | `PATCH, DELETE` | `requireAdmin()` | `product_variants` | `—` | — | 400, 500, 503 | — | `app/api/admin/variants/[id]/route.ts` |
| 51 | `/api/admin/variants` | `GET, POST` | `requireAdmin()` | `product_variant_groups, product_variants` | `—` | — | 201, 400, 500, 503 | — | `app/api/admin/variants/route.ts` |
| 52 | `/api/agents/stats` | `GET` | `requireAdmin()` | `v_agent_stats, agent_executions, model_registry` | `—` | — | 200 | — | `app/api/agents/stats/route.ts` |
| 53 | `/api/ai/analytics` | `GET` | `requireRoles(["ADMIN", "STAFF"])` | `orders` | `—` | — | 200 | — | `app/api/ai/analytics/route.ts` |
| 54 | `/api/ai/anomalies` | `GET` | `Public / Aucun` | `—` | `—` | — | 200 | — | `app/api/ai/anomalies/route.ts` |
| 55 | `/api/ai/auto-decisions` | `GET` | `Public / Aucun` | `—` | `—` | — | 200 | — | `app/api/ai/auto-decisions/route.ts` |
| 56 | `/api/ai/coordinator` | `GET, POST` | `requireAdmin()` | `orders, products, ingredients, table_reservations, events, audit_logs, agent_executions` | `—` | — | 200 | Audit | `app/api/ai/coordinator/route.ts` |
| 57 | `/api/ai/customer-journey` | `GET` | `Public / Aucun` | `—` | `—` | — | 200 | — | `app/api/ai/customer-journey/route.ts` |
| 58 | `/api/ai/event-planner` | `POST` | `Public / Aucun` | `—` | `—` | OpenAI/LLM | 500 | — | `app/api/ai/event-planner/route.ts` |
| 59 | `/api/ai/forecast` | `GET` | `requireRoles(["ADMIN", "STAFF"])` | `orders` | `—` | — | 500 | — | `app/api/ai/forecast/route.ts` |
| 60 | `/api/ai/kitchen` | `GET` | `Public / Aucun` | `—` | `—` | — | 200 | — | `app/api/ai/kitchen/route.ts` |
| 61 | `/api/ai/learning` | `GET` | `Public / Aucun` | `—` | `—` | — | 200 | — | `app/api/ai/learning/route.ts` |
| 62 | `/api/ai/loyalty` | `POST` | `Public / Aucun` | `—` | `—` | — | 500 | — | `app/api/ai/loyalty/route.ts` |
| 63 | `/api/ai/marketing` | `GET` | `Public / Aucun` | `—` | `—` | — | 200 | — | `app/api/ai/marketing/route.ts` |
| 64 | `/api/ai/memory` | `GET, POST` | `Public / Aucun` | `—` | `—` | Pinecone | 400, 500 | — | `app/api/ai/memory/route.ts` |
| 65 | `/api/ai/menu-engineering` | `GET` | `Public / Aucun` | `—` | `—` | — | 200 | — | `app/api/ai/menu-engineering/route.ts` |
| 66 | `/api/ai/next-gen` | `GET` | `Public / Aucun` | `—` | `—` | Redis, Pinecone | 200 | — | `app/api/ai/next-gen/route.ts` |
| 67 | `/api/ai/pricing` | `GET` | `Public / Aucun` | `—` | `—` | — | 200 | — | `app/api/ai/pricing/route.ts` |
| 68 | `/api/ai/quality` | `GET` | `Public / Aucun` | `—` | `—` | — | 200 | — | `app/api/ai/quality/route.ts` |
| 69 | `/api/ai/realtime-ops` | `GET` | `Public / Aucun` | `—` | `—` | — | 200 | — | `app/api/ai/realtime-ops/route.ts` |
| 70 | `/api/ai/recommendations` | `POST` | `Public / Aucun` | `—` | `—` | — | 500 | — | `app/api/ai/recommendations/route.ts` |
| 71 | `/api/ai/reservation` | `POST` | `Public / Aucun` | `—` | `—` | — | 500 | — | `app/api/ai/reservation/route.ts` |
| 72 | `/api/ai/sentiment` | `GET, POST` | `Public / Aucun` | `—` | `—` | — | 400, 500 | — | `app/api/ai/sentiment/route.ts` |
| 73 | `/api/ai/stock` | `GET` | `Public / Aucun` | `—` | `—` | — | 200 | — | `app/api/ai/stock/route.ts` |
| 74 | `/api/ai/upsell` | `GET` | `Public / Aucun` | `—` | `—` | — | 200 | — | `app/api/ai/upsell/route.ts` |
| 75 | `/api/ai/vision` | `GET` | `Public / Aucun` | `—` | `—` | — | 200 | — | `app/api/ai/vision/route.ts` |
| 76 | `/api/caisse/batch-pay` | `POST` | `requireRoles(ALLOW=["ADMIN", "CASHIER"])` | `—` | `—` | — | 400, 503 | — | `app/api/caisse/batch-pay/route.ts` |
| 77 | `/api/caisse/cancel-invoice` | `POST` | `requireRoles(ALLOW=["ADMIN", "CASHIER"])` | `invoices, caisse_intelligence_alerts` | `—` | — | 400, 403, 404, 500, 503 | Audit | `app/api/caisse/cancel-invoice/route.ts` |
| 78 | `/api/caisse/close-table` | `POST` | `requireRoles(ALLOW=["ADMIN", "CASHIER"])` | `table_sessions, invoices` | `—` | — | 400, 404, 409, 500, 503 | Audit | `app/api/caisse/close-table/route.ts` |
| 79 | `/api/caisse/closing` | `POST` | `requireRoles(ALLOW=["ADMIN", "CASHIER"])` | `cash_day_closings, payments, cash_register_movements, employee_advances, invoices, caisse_intelligence_alerts` | `—` | — | 400, 409, 500, 503 | — | `app/api/caisse/closing/route.ts` |
| 80 | `/api/caisse/credit/clients/[clientId]` | `GET, PUT` | `requireRoles(ALLOW=["ADMIN", "CASHIER"]); requireRoles(["ADMIN"] as const)` | `v_client_credit_summary, invoices, client_credit_payments, client_credit_reminders, client_credit_limits, users` | `—` | — | 400, 500, 503 | — | `app/api/caisse/credit/clients/[clientId]/route.ts` |
| 81 | `/api/caisse/credit/clients` | `GET` | `requireRoles(ALLOW=["ADMIN", "CASHIER"])` | `v_client_credit_summary` | `—` | — | 500, 503 | — | `app/api/caisse/credit/clients/route.ts` |
| 82 | `/api/caisse/credit/invoice` | `POST` | `requireRoles(ALLOW=["ADMIN", "CASHIER", "SERVER"])` | `—` | `—` | — | 400, 503 | — | `app/api/caisse/credit/invoice/route.ts` |
| 83 | `/api/caisse/credit/payment` | `POST` | `requireRoles(ALLOW=["ADMIN", "CASHIER"])` | `—` | `—` | — | 400, 503 | — | `app/api/caisse/credit/payment/route.ts` |
| 84 | `/api/caisse/credit/remind` | `POST` | `requireRoles(ALLOW=["ADMIN", "CASHIER"])` | `—` | `—` | — | 400, 503 | — | `app/api/caisse/credit/remind/route.ts` |
| 85 | `/api/caisse/dashboard` | `GET` | `requireRoles(ROLES=["ADMIN", "CASHIER"])` | `finance_tax_settings, payments, invoices, cash_register_movements, employee_advances, external_cash_incomes, cash_day_closings, caisse_intelligence_alerts, v_client_credit_summary` | `—` | — | 500 | — | `app/api/caisse/dashboard/route.ts` |
| 86 | `/api/caisse/employee-advance` | `POST` | `requireRoles(ALLOW=["ADMIN", "CASHIER"])` | `cash_register_movements, employee_advances` | `—` | — | 400, 500, 503 | — | `app/api/caisse/employee-advance/route.ts` |
| 87 | `/api/caisse/event-tickets` | `GET` | `requireRoles(["ADMIN", "CASHIER"])` | `events` | `—` | Stripe | 500 | — | `app/api/caisse/event-tickets/route.ts` |
| 88 | `/api/caisse/export` | `GET` | `requireRoles(ALLOW=["ADMIN", "CASHIER"])` | `invoices` | `—` | — | 500, 503 | — | `app/api/caisse/export/route.ts` |
| 89 | `/api/caisse/external-income` | `GET, POST` | `requireRoles(ALLOW=["ADMIN", "CASHIER"])` | `external_cash_incomes, cash_register_movements` | `—` | — | 400, 500, 503 | Audit | `app/api/caisse/external-income/route.ts` |
| 90 | `/api/caisse/guest-sessions` | `GET, POST` | `requireRoles(ALLOW=["ADMIN", "CASHIER", "SERVER"])` | `guest_sessions, table_sessions` | `—` | — | 400, 404, 500, 503 | Audit | `app/api/caisse/guest-sessions/route.ts` |
| 91 | `/api/caisse/invoice-apply-offer` | `POST` | `requireRoles(ALLOW=["ADMIN", "CASHIER"])` | `invoices, invoice_items, promotional_offers, invoice_offer_redemptions` | `—` | — | 400, 404, 409, 500, 503 | Audit | `app/api/caisse/invoice-apply-offer/route.ts` |
| 92 | `/api/caisse/invoice-hospitality` | `POST` | `requireRoles(ALLOW=["ADMIN", "CASHIER"])` | `invoices, invoice_items` | `—` | — | 400, 404, 409, 500, 503 | Audit | `app/api/caisse/invoice-hospitality/route.ts` |
| 93 | `/api/caisse/invoice-items/cancel` | `POST` | `requireRoles(ALLOW=["ADMIN", "CASHIER"])` | `invoice_items, invoices` | `—` | — | 400, 404, 409, 500, 503 | Audit | `app/api/caisse/invoice-items/cancel/route.ts` |
| 94 | `/api/caisse/invoices` | `GET` | `requireRoles(ROLES=["ADMIN", "CASHIER"])` | `invoices` | `—` | — | 500 | — | `app/api/caisse/invoices/route.ts` |
| 95 | `/api/caisse/mark-table-cleaned` | `POST` | `requireRoles(ALLOW=["ADMIN", "CASHIER", "SERVER"])` | `restaurant_tables` | `—` | — | 400, 409, 503 | Audit | `app/api/caisse/mark-table-cleaned/route.ts` |
| 96 | `/api/caisse/merge-tables` | `POST, GET` | `requireRoles(ALLOW=["ADMIN", "CASHIER", "SERVER"])` | `table_sessions, restaurant_tables, orders, invoices, table_session_merges` | `—` | — | 400, 404, 500, 503 | Audit | `app/api/caisse/merge-tables/route.ts` |
| 97 | `/api/caisse/movement-attachment` | `POST` | `requireRoles(ALLOW=["ADMIN", "CASHIER"])` | `—` | `—` | — | 400, 500, 503 | — | `app/api/caisse/movement-attachment/route.ts` |
| 98 | `/api/caisse/payment` | `POST` | `requireRoles(ALLOW=["ADMIN", "CASHIER"])` | `—` | `—` | — | 400, 503 | — | `app/api/caisse/payment/route.ts` |
| 99 | `/api/caisse/reports` | `GET` | `requireRoles(CASHIER_ADMIN=["ADMIN", "CASHIER"]); requireRoles(ADMIN=["ADMIN"])` | `finance_tax_settings, payments, invoices, cash_day_closings, cash_register_movements, employee_advances` | `—` | — | 400, 503 | — | `app/api/caisse/reports/route.ts` |
| 100 | `/api/caisse/request-payment` | `POST` | `requireRoles(ROLES=["ADMIN", "CASHIER", "SERVER"])` | `invoices` | `—` | — | 400, 404, 409, 500, 503 | Audit | `app/api/caisse/request-payment/route.ts` |
| 101 | `/api/caisse/revenue/daily` | `GET` | `requireRoles(ALLOW=["ADMIN", "CASHIER"])` | `—` | `—` | — | 400, 500, 503 | — | `app/api/caisse/revenue/daily/route.ts` |
| 102 | `/api/caisse/session-financials` | `GET` | `requireRoles(ALLOW=["ADMIN", "CASHIER", "SERVER"])` | `—` | `—` | — | 400, 500, 503 | — | `app/api/caisse/session-financials/route.ts` |
| 103 | `/api/caisse/sortie/annuler` | `POST` | `requireAdmin()` | `cash_register_movements` | `—` | — | 400, 404, 409, 500, 503 | — | `app/api/caisse/sortie/annuler/route.ts` |
| 104 | `/api/caisse/staff-list` | `GET` | `requireRoles(ALLOW=["ADMIN", "CASHIER"])` | `staff, users` | `—` | — | 200 | — | `app/api/caisse/staff-list/route.ts` |
| 105 | `/api/caisse/tables-overview` | `GET` | `requireRoles(ROLES=["ADMIN", "CASHIER", "SERVER"])` | `restaurant_tables, table_sessions, invoices, table_alerts, table_session_merges, guest_sessions` | `—` | — | 500 | — | `app/api/caisse/tables-overview/route.ts` |
| 106 | `/api/caisse/transfer-table` | `POST` | `requireRoles(ALLOW=["ADMIN", "CASHIER", "SERVER"])` | `table_sessions, restaurant_tables, orders, table_session_transfers` | `—` | — | 400, 404, 409, 500, 503 | Audit | `app/api/caisse/transfer-table/route.ts` |
| 107 | `/api/caisse/urgent-purchases` | `GET` | `requireRoles(ALLOW=["ADMIN", "CASHIER"])` | `v_urgent_purchases` | `—` | — | 500 | — | `app/api/caisse/urgent-purchases/route.ts` |
| 108 | `/api/caisse/verify-online-payment` | `POST` | `requireRoles(ALLOW=["ADMIN", "CASHIER"])` | `payments` | `—` | Stripe | 400, 500, 503 | — | `app/api/caisse/verify-online-payment/route.ts` |
| 109 | `/api/categories` | `GET` | `Public / Aucun` | `—` | `—` | — | 500 | — | `app/api/categories/route.ts` |
| 110 | `/api/chatbot` | `POST` | `requireAdmin()` | `products, orders, ingredients, table_reservations, events, audit_logs` | `—` | OpenAI/LLM, Redis, Pinecone | 400, 403, 500 | Audit | `app/api/chatbot/route.ts` |
| 111 | `/api/cron/private-event-reminders` | `GET` | `CRON_SECRET` | `event_requests, event_reminder_log, event_preparation_items` | `—` | — | 401, 500 | — | `app/api/cron/private-event-reminders/route.ts` |
| 112 | `/api/deliveries/[id]/position` | `POST` | `Public / Aucun` | `delivery_trackings` | `—` | — | 200, 400, 500 | — | `app/api/deliveries/[id]/position/route.ts` |
| 113 | `/api/deliveries/[id]` | `GET, PATCH` | `Public / Aucun` | `delivery_trackings` | `—` | — | 400, 404, 500 | — | `app/api/deliveries/[id]/route.ts` |
| 114 | `/api/deliveries` | `GET, POST` | `Public / Aucun` | `delivery_trackings` | `—` | — | 200, 500 | — | `app/api/deliveries/route.ts` |
| 115 | `/api/event-reservations` | `GET, POST` | `Public / Aucun` | `event_reservations` | `—` | — | 200, 201, 400, 404, 409, 500 | — | `app/api/event-reservations/route.ts` |
| 116 | `/api/events/[id]/availability` | `GET` | `Public / Aucun` | `—` | `—` | — | 400, 404, 500 | — | `app/api/events/[id]/availability/route.ts` |
| 117 | `/api/events/[id]/cancel` | `POST` | `Public / Aucun` | `—` | `—` | — | 400, 404, 500 | — | `app/api/events/[id]/cancel/route.ts` |
| 118 | `/api/events/[id]/payment` | `POST` | `Public / Aucun` | `—` | `—` | Stripe | 400, 404, 500 | — | `app/api/events/[id]/payment/route.ts` |
| 119 | `/api/events/[id]/release-seat` | `POST` | `requireRoles(STAFF=["ADMIN", "SERVER", "CASHIER", "KITCHEN", "BAR", "SHISHA"])` | `—` | `—` | — | 400, 404, 500 | — | `app/api/events/[id]/release-seat/route.ts` |
| 120 | `/api/events/[id]` | `GET, PATCH` | `requireRoles(STAFF=["ADMIN", "SERVER", "CASHIER", "KITCHEN", "BAR", "SHISHA"])` | `events` | `—` | — | 200, 400, 404, 500 | — | `app/api/events/[id]/route.ts` |
| 121 | `/api/events/[id]/waiting-list` | `POST, GET` | `requireRoles(STAFF=["ADMIN", "SERVER", "CASHIER", "KITCHEN", "BAR", "SHISHA"])` | `—` | `—` | — | 201, 400, 404, 500 | — | `app/api/events/[id]/waiting-list/route.ts` |
| 122 | `/api/events/private/[id]/quotes` | `GET, POST` | `Public / Aucun` | `event_quotes, event_requests` | `—` | — | 201, 500 | — | `app/api/events/private/[id]/quotes/route.ts` |
| 123 | `/api/events/private/[id]` | `GET, PATCH` | `Public / Aucun` | `event_requests` | `—` | — | 404, 500 | — | `app/api/events/private/[id]/route.ts` |
| 124 | `/api/events/private` | `GET, POST` | `Public / Aucun` | `event_requests, event_packages` | `—` | — | 201, 400, 500 | — | `app/api/events/private/route.ts` |
| 125 | `/api/events` | `GET, POST` | `requireRoles(STAFF_CREATE_ROLES=["ADMIN", "SERVER", "CASHIER", "KITCHEN", "BAR", "SHISHA"])` | `events` | `—` | — | 200, 201, 400, 500 | — | `app/api/events/route.ts` |
| 126 | `/api/events/tickets/[code]` | `GET, POST` | `Public / Aucun` | `—` | `—` | — | 400, 404, 500 | — | `app/api/events/tickets/[code]/route.ts` |
| 127 | `/api/events/tickets` | `GET, POST` | `Public / Aucun` | `—` | `—` | Stripe | 201, 400, 404, 409, 500 | — | `app/api/events/tickets/route.ts` |
| 128 | `/api/expenses` | `GET, POST` | `requireAdmin()` | `expenses, expense_categories` | `—` | — | 201, 400, 500 | — | `app/api/expenses/route.ts` |
| 129 | `/api/expenses/summary` | `GET` | `requireAdmin()` | `expenses, v_daily_pnl` | `—` | — | 200 | — | `app/api/expenses/summary/route.ts` |
| 130 | `/api/i18n/translate` | `POST` | `Public / Aucun` | `—` | `—` | — | 400, 502, 503 | — | `app/api/i18n/translate/route.ts` |
| 131 | `/api/invoices/[id]` | `GET, PATCH, DELETE` | `requireRoles(["ADMIN", "CASHIER"])` | `invoices` | `—` | — | 404, 500 | — | `app/api/invoices/[id]/route.ts` |
| 132 | `/api/invoices` | `GET, POST` | `Public / Aucun` | `invoices, invoice_items` | `—` | — | 201, 500 | — | `app/api/invoices/route.ts` |
| 133 | `/api/menu/health` | `GET` | `Public / Aucun` | `—` | `—` | — | 503 | — | `app/api/menu/health/route.ts` |
| 134 | `/api/menu` | `GET` | `Public (service_role)` | `product_recommendations, product_modifier_groups, product_modifiers, product_variant_groups, product_variants, order_items, station_availability` | `—` | — | 500 | — | `app/api/menu/route.ts` |
| 135 | `/api/orders/[id]` | `GET, PATCH` | `Public (service_role)` | `orders` | `—` | — | 400, 404, 500, 503 | — | `app/api/orders/[id]/route.ts` |
| 136 | `/api/orders/live` | `GET` | `requireRoles(STAFF_ROLES=["ADMIN", "SERVER", "CASHIER", "KITCHEN", "BAR", "SHISHA"])` | `orders, order_items` | `—` | — | 500 | — | `app/api/orders/live/route.ts` |
| 137 | `/api/orders/qr` | `POST` | `Public (service_role)` | `—` | `—` | — | 201, 400, 500 | — | `app/api/orders/qr/route.ts` |
| 138 | `/api/orders` | `GET, POST` | `Public / Aucun` | `orders, order_items` | `decrement_stock_for_order` | — | 201, 409, 500 | — | `app/api/orders/route.ts` |
| 139 | `/api/orders/server` | `POST` | `requireRoles(ALLOW=["ADMIN", "SERVER", "CASHIER"])` | `—` | `—` | — | 201, 400, 500, 503 | — | `app/api/orders/server/route.ts` |
| 140 | `/api/orders/walk-in` | `POST` | `requireRoles(ROLES=["ADMIN", "SERVER", "CASHIER"])` | `—` | `—` | — | 201, 400, 500 | — | `app/api/orders/walk-in/route.ts` |
| 141 | `/api/payments/stripe` | `POST` | `Public / Aucun` | `—` | `—` | Stripe | 400, 429, 500 | RL | `app/api/payments/stripe/route.ts` |
| 142 | `/api/pos/daily-summary` | `GET` | `requireRoles(["ADMIN", "CASHIER"])` | `v_daily_revenue, orders` | `—` | — | 200 | — | `app/api/pos/daily-summary/route.ts` |
| 143 | `/api/products/[id]` | `GET, PATCH, DELETE` | `requireAdmin(); requireRoles(["ADMIN", "STAFF"])` | `products` | `—` | — | 404, 500 | — | `app/api/products/[id]/route.ts` |
| 144 | `/api/products` | `GET, POST` | `requireAdmin()` | `products` | `—` | — | 201, 500 | — | `app/api/products/route.ts` |
| 145 | `/api/promotions/active` | `GET` | `Public (service_role)` | `promotional_offers` | `—` | — | 500 | — | `app/api/promotions/active/route.ts` |
| 146 | `/api/public/table-resolve` | `GET` | `Public (service_role)` | `restaurant_tables` | `—` | — | 400, 404, 503 | — | `app/api/public/table-resolve/route.ts` |
| 147 | `/api/qr` | `GET` | `Public (service_role)` | `restaurant_tables` | `—` | — | 200 | — | `app/api/qr/route.ts` |
| 148 | `/api/reservations/reminders` | `POST, GET` | `Public / Aucun` | `reservation_reminders` | `—` | — | 400, 500 | — | `app/api/reservations/reminders/route.ts` |
| 149 | `/api/reservations` | `GET, POST` | `Public / Aucun` | `table_reservations` | `—` | — | 200, 201, 400, 500, 502 | — | `app/api/reservations/route.ts` |
| 150 | `/api/settings` | `GET, PATCH` | `requireAdmin(); requireRoles(["ADMIN", "CASHIER"])` | `restaurant_settings` | `—` | — | 400, 500 | — | `app/api/settings/route.ts` |
| 151 | `/api/setup/first-admin` | `POST` | `Public (service_role)` | `—` | `—` | — | 400, 403, 404, 409, 500, 502, 503 | — | `app/api/setup/first-admin/route.ts` |
| 152 | `/api/staff/cash-register-movements` | `GET, POST` | `requireRoles(STAFF_ALLOWED=["ADMIN", "CASHIER"])` | `cash_register_movements, users, expense_categories, expenses` | `—` | — | 200, 400, 500, 503 | — | `app/api/staff/cash-register-movements/route.ts` |
| 153 | `/api/stations/[station]/refuse-bulk` | `POST` | `requireRoles(STAFF_ROLES=[ "ADMIN", "KITCHEN", "BAR", "SHISHA", ])` | `order_items, order_item_refusals` | `refuse_order_items_bulk` | — | 400, 403, 500, 503 | Audit | `app/api/stations/[station]/refuse-bulk/route.ts` |
| 154 | `/api/stations/[station]` | `GET` | `Public / Aucun` | `v_station_queue, v_station_stats` | `—` | — | 200, 400 | — | `app/api/stations/[station]/route.ts` |
| 155 | `/api/stations/availability/[station]` | `GET, PATCH` | `requireRoles(STAFF_ROLES=[ "ADMIN", "KITCHEN", "BAR", "SHISHA", "SERVER", "CASHIER", ])` | `station_availability` | `—` | — | 200, 400, 403, 500, 503 | Audit | `app/api/stations/availability/[station]/route.ts` |
| 156 | `/api/stations/availability` | `GET` | `Public / Aucun` | `station_availability` | `—` | — | 200 | — | `app/api/stations/availability/route.ts` |
| 157 | `/api/stations/items/[id]/accept` | `POST` | `requireRoles(STAFF_ROLES=[ "ADMIN", "KITCHEN", "BAR", "SHISHA", ])` | `order_items` | `—` | — | 403, 404, 409, 500, 503 | Audit | `app/api/stations/items/[id]/accept/route.ts` |
| 158 | `/api/stations/items/[id]/advance` | `PATCH` | `requireRoles(STAFF_ROLES=["ADMIN", "KITCHEN", "BAR", "SHISHA"])` | `order_items` | `—` | — | 400, 403, 404, 500, 503 | Audit | `app/api/stations/items/[id]/advance/route.ts` |
| 159 | `/api/stations/items/[id]/refuse` | `POST` | `requireRoles(STAFF_ROLES=[ "ADMIN", "KITCHEN", "BAR", "SHISHA", "SERVER", "CASHIER", ])` | `order_items, order_item_refusals` | `—` | — | 400, 403, 404, 409, 500, 503 | Audit | `app/api/stations/items/[id]/refuse/route.ts` |
| 160 | `/api/stations/items/[id]/replace` | `POST` | `requireRoles(STAFF_ROLES=[ "ADMIN", "KITCHEN", "BAR", "SHISHA", "SERVER", ])` | `order_items, products, order_item_refusals` | `—` | — | 400, 403, 404, 409, 500, 503 | Audit | `app/api/stations/items/[id]/replace/route.ts` |
| 161 | `/api/stations/print-ticket` | `POST` | `requireRoles(ROLES=["ADMIN", "KITCHEN", "BAR", "SHISHA"])` | `—` | `—` | — | 400 | — | `app/api/stations/print-ticket/route.ts` |
| 162 | `/api/stock/adjust` | `POST` | `requireAdmin()` | `stock_movements, ingredients` | `—` | — | 400, 404, 500 | — | `app/api/stock/adjust/route.ts` |
| 163 | `/api/stock/alerts` | `GET` | `requireRoles(INTERNAL_ROLES)` | `v_low_stock` | `—` | — | 200 | — | `app/api/stock/alerts/route.ts` |
| 164 | `/api/table-alerts` | `GET, POST, PATCH` | `requireRoles(STAFF_ROLES=["ADMIN", "SERVER", "CASHIER"])` | `table_alerts` | `—` | — | 201, 400, 403, 500 | — | `app/api/table-alerts/route.ts` |
| 165 | `/api/table-sessions/ensure` | `POST` | `requireRoles(ALLOW=["ADMIN", "SERVER", "CASHIER"])` | `—` | `—` | — | 400, 404, 503 | — | `app/api/table-sessions/ensure/route.ts` |
| 166 | `/api/translate-page` | `POST` | `Public / Aucun` | `—` | `—` | — | 400 | — | `app/api/translate-page/route.ts` |
| 167 | `/api/translate` | `POST` | `Public / Aucun` | `—` | `—` | — | 400 | — | `app/api/translate/route.ts` |

---

## 3. Catalogue des Endpoints Microservices Fastify (5 Services · 28 Endpoints)

| Service | Port Docker/Code | Endpoints exposés | RabbitMQ Exchanges / Queues | Fichiers sources |
|---|---:|---|---|---|
| `api-gateway` | **8080** | `GET /health ; GET /ready ; ALL ${publicPrefix}/* ; ALL /api/admin/catalog ; ALL /api/admin/catalog/* ; ALL ${publicPrefix}/* ; ALL /api/reservations ; ALL /api/reservations/* ; ALL ${publicPrefix}/*` | — | `services/api-gateway/src/auth-hook.ts`, `services/api-gateway/src/proxy.ts`, `services/api-gateway/src/server.ts` |
| `auth-service` | **3001** | `GET /health ; GET /ready ; GET /roles ; GET /users/me ; POST /auth/verify` | — | `services/auth-service/src/middleware/jwt.ts`, `services/auth-service/src/server.ts` |
| `menu-service` | **3002** | `GET /health ; GET /ready ; GET /menu ; GET /admin/catalog ; GET /categories ; GET /products` | — | `services/menu-service/src/config/env.ts`, `services/menu-service/src/db/pool.ts`, `services/menu-service/src/middleware/internal.ts`, `services/menu-service/src/repositories/catalog.ts`, `services/menu-service/src/repositories/menu-extras.ts`, `services/menu-service/src/routes/health.ts`, `services/menu-service/src/routes/menu.ts`, `services/menu-service/src/server.ts` |
| `order-service` | **3003** | `GET /health ; GET /ready ; GET /orders ; GET /tables` | Ex: `` / Q: `order.events,order.events.dlq` | `services/order-service/src/clients/menu-client.ts`, `services/order-service/src/config/env.ts`, `services/order-service/src/db/pool.ts`, `services/order-service/src/events/consumer.ts`, `services/order-service/src/events/rabbitmq.ts`, `services/order-service/src/repositories/tables.ts`, `services/order-service/src/routes/health.ts`, `services/order-service/src/routes/orders.ts`, `services/order-service/src/server.ts`, `services/order-service/src/services/create-qr-order.ts` |
| `reservation-service` | **3004** | `GET /health ; GET /ready ; GET /reservations ; GET /reservations/availability` | — | `services/reservation-service/src/server.ts` |

---

## 4. Cartographie des Interactions API ↔ Domaines Fonctionnels

| Domaine Fonctionnel | Préfixes API Principaux | Consommateurs Frontend | Tests Associés |
|---|---|---|---|
| **Catalogue & Sync 4 Langues** | `/api/menu`, `/api/admin/products/*`, `/api/admin/categories/*`, `/api/admin/upload`, `/api/translate` | `/menu`, `/table/[id]/menu`, `/admin/menu/*` | `test:menu-i18n`, `test:devsecops` |
| **Commandes QR, Salle & Walk-in** | `/api/orders/qr`, `/api/orders/walk-in`, `/api/orders/*`, `/api/server/*` | `/table/[id]/menu`, `/server/*`, `/pos` | `test:prep-ticket`, `Playwright E2E` |
| **KDS 3 Stations & Tickets** | `/api/stations/[station]`, `/api/stations/items/[id]/*`, `/api/stations/print-ticket` | `/kitchen/*`, `/bar/*`, `/shisha/*` | `test:prep-ticket` |
| **Caisse, TVA, Crédits & Audit** | `/api/caisse/*`, `/api/staff/cash-register-movements`, `/api/payments/stripe*` | `/caisse`, `/admin/finance`, `/admin/audit-log` | `test:tax`, `test:financial`, `test:invoice-remaining` |
| **Livraison & GPS** | `/api/delivery/*`, `/api/payments/stripe` | `/delivery`, `/delivery/dashboard`, `/delivery/track/*` | `test:devsecops` |
| **Réservations & Événements** | `/api/reservations/*`, `/api/events/*`, `/api/admin/events/*`, `/api/admin/private-events/*` | `/reservation`, `/events/*`, `/admin/events/*` | `test:security` |
| **Stocks, Achats & OCR IA** | `/api/admin/inventory/*`, `/api/admin/supplier-invoices/*`, `/api/admin/purchases/*` | `/admin/inventory`, `/admin/supplier-invoices` | `test:ops` |
| **BI Studio, DataOps & MLOps** | `/api/admin/bi`, `/api/admin/ops-hub`, `/api/ai/forecast` | `/admin/bi`, `/admin/ops-hub`, `/admin/ai/forecast` | `test:bi`, `test:ops`, `test:dataops`, `test:mlops` |
| **Multi-Agents IA & AgentOps** | `/api/chatbot`, `/api/ai/coordinator`, `/api/ai/*` | `/admin/copilot`, `/admin/ai/coordinator`, Widget Chat | `test:agentops`, `test:security` |
