# Matrice RBAC — API (extrait machine)

Source : `preuves/apis-exact-audit.json` · 167 fichiers · 227 handlers HTTP.

## Synthèse garde-fous

| Garde | Nombre |
|-------|--------|
| requireAdmin | 49 |
| requireRoles | 70 |
| Public / sans garde explicite | 51 |

## Routes sensibles sans garde explicite (à auditer)

- `/api/ai/anomalies`
- `/api/ai/auto-decisions`
- `/api/ai/customer-journey`
- `/api/ai/event-planner`
- `/api/ai/kitchen`
- `/api/ai/learning`
- `/api/ai/loyalty`
- `/api/ai/marketing`
- `/api/ai/memory`
- `/api/ai/menu-engineering`
- `/api/ai/next-gen`
- `/api/ai/pricing`
- `/api/ai/quality`
- `/api/ai/realtime-ops`
- `/api/ai/recommendations`
- `/api/ai/reservation`
- `/api/ai/sentiment`
- `/api/ai/stock`
- `/api/ai/upsell`
- `/api/ai/vision`
- `/api/stations/[station]`
- `/api/stations/availability`

## Détail par route (échantillon protégées)

| Route | Méthodes | Garde |
|-------|----------|-------|
| `/api/admin/audit-logs/[id]` | GET | requireAdmin() |
| `/api/admin/audit-logs` | GET | requireAdmin() |
| `/api/admin/bi` | GET | requireRoles(["ADMIN", "STAFF"]) |
| `/api/admin/catalog` | GET | requireAdmin() |
| `/api/admin/categories/[id]` | PATCH,DELETE | requireAdmin() |
| `/api/admin/categories/reorder` | POST | requireAdmin() |
| `/api/admin/categories` | POST | requireAdmin() |
| `/api/admin/finance-tax-settings` | GET,PATCH | requireAdmin() |
| `/api/admin/ingredients` | GET | requireAdmin() |
| `/api/admin/menu-homepage` | GET,PUT | requireAdmin() |
| `/api/admin/mlops-experiment` | GET | requireRoles(["ADMIN", "STAFF"]) |
| `/api/admin/modifiers/[id]` | PATCH,DELETE | requireAdmin() |
| `/api/admin/modifiers` | GET,POST | requireAdmin() |
| `/api/admin/ops-hub` | GET,POST | requireRoles(["ADMIN", "STAFF"]) |
| `/api/admin/ops-insights` | GET | requireAdmin() |
| `/api/admin/place-summary` | GET | requireAdmin() |
| `/api/admin/private-events/[id]/preparation-items/[itemId]` | PATCH,DELETE | requireRoles(STAFF_ROLES=["ADMIN", "SERVER", "CASHIER", "KITCHEN", "BAR", "SHISHA"]) |
| `/api/admin/private-events/[id]/preparation-items` | GET,POST | requireRoles(STAFF_ROLES=["ADMIN", "SERVER", "CASHIER", "KITCHEN", "BAR", "SHISHA"]) |
| `/api/admin/private-events/[id]` | GET,PATCH | requireRoles(STAFF_ROLES=["ADMIN", "SERVER", "CASHIER", "KITCHEN", "BAR", "SHISHA"]) |
| `/api/admin/private-events` | GET | requireRoles(STAFF_ROLES=["ADMIN", "SERVER", "CASHIER", "KITCHEN", "BAR", "SHISHA"]) |
| `/api/admin/private-events/upcoming` | GET | requireRoles(STAFF_ROLES=["ADMIN", "SERVER", "CASHIER", "KITCHEN", "BAR", "SHISHA"]) |
| `/api/admin/product-ingredients/[productId]` | PUT | requireAdmin() |
| `/api/admin/product-recommendations/[productId]` | GET,PUT | requireAdmin() |
| `/api/admin/products/[id]/duplicate` | POST | requireAdmin() |
| `/api/admin/products/[id]` | PATCH,DELETE | requireAdmin() |
| `/api/admin/products/reorder` | POST | requireAdmin() |
| `/api/admin/products` | POST | requireAdmin() |
| `/api/admin/products/upload-image` | POST | requireAdmin() |
| `/api/admin/promotional-offers/[id]/duplicate` | POST | requireAdmin() |
| `/api/admin/promotional-offers/[id]` | PATCH,DELETE | requireAdmin() |
| `/api/admin/promotional-offers` | GET,POST | requireAdmin(); requireRoles(ADMIN_STAFF_CASHIER=["ADMIN", "STAFF", "CASHIER"]) |
| `/api/admin/promotions-analytics` | GET | requireRoles(ALLOW=["ADMIN", "STAFF"]) |
| `/api/admin/purchases/notifications` | GET,POST | requireRoles(ALLOW=["ADMIN", "CASHIER"]) |
| `/api/admin/purchases/recommendations/[id]` | PATCH,DELETE | requireAdmin() |
| `/api/admin/purchases/recommendations/generate` | POST | requireAdmin() |
| `/api/admin/purchases/recommendations` | GET,POST | requireAdmin(); requireRoles(READ_ROLES=["ADMIN", "CASHIER"]) |
| `/api/admin/purchases/reports` | GET | requireAdmin() |
| `/api/admin/reports-data` | GET | requireAdmin() |
| `/api/admin/restaurant-tables/[id]` | PATCH,DELETE | requireRoles(ALLOW=["ADMIN", "SERVER"]) |
| `/api/admin/restaurant-tables` | GET,POST | requireRoles(ALLOW=["ADMIN", "SERVER"]) |
| `/api/admin/staff` | GET,POST | requireAdmin() |
| `/api/admin/supplier-invoices/[id]` | GET,PATCH,DELETE | requireAdmin() |
| `/api/admin/supplier-invoices/[id]/upload` | POST | requireAdmin() |
| `/api/admin/supplier-invoices/[id]/validate` | POST | requireAdmin() |
| `/api/admin/supplier-invoices` | GET,POST | requireAdmin() |
| `/api/admin/supplier-stats` | GET | requireAdmin() |
| `/api/admin/upload-image` | POST | requireAdmin() |
| `/api/admin/users/[id]` | PATCH,DELETE | requireAdmin() |
| `/api/admin/users` | GET,POST | requireAdmin() |
| `/api/admin/variants/[id]` | PATCH,DELETE | requireAdmin() |
| `/api/admin/variants` | GET,POST | requireAdmin() |
| `/api/agents/stats` | GET | requireAdmin() |
| `/api/ai/analytics` | GET | requireRoles(["ADMIN", "STAFF"]) |
| `/api/ai/anomalies` | GET |  |
| `/api/ai/auto-decisions` | GET |  |
| `/api/ai/coordinator` | GET,POST | requireAdmin() |
| `/api/ai/customer-journey` | GET |  |
| `/api/ai/event-planner` | POST |  |
| `/api/ai/forecast` | GET | requireRoles(["ADMIN", "STAFF"]) |
| `/api/ai/kitchen` | GET |  |
| `/api/ai/learning` | GET |  |
| `/api/ai/loyalty` | POST |  |
| `/api/ai/marketing` | GET |  |
| `/api/ai/memory` | GET,POST |  |
| `/api/ai/menu-engineering` | GET |  |
| `/api/ai/next-gen` | GET |  |
| `/api/ai/pricing` | GET |  |
| `/api/ai/quality` | GET |  |
| `/api/ai/realtime-ops` | GET |  |
| `/api/ai/recommendations` | POST |  |
| `/api/ai/reservation` | POST |  |
| `/api/ai/sentiment` | GET,POST |  |
| `/api/ai/stock` | GET |  |
| `/api/ai/upsell` | GET |  |
| `/api/ai/vision` | GET |  |
| `/api/caisse/batch-pay` | POST | requireRoles(ALLOW=["ADMIN", "CASHIER"]) |
| `/api/caisse/cancel-invoice` | POST | requireRoles(ALLOW=["ADMIN", "CASHIER"]) |
| `/api/caisse/close-table` | POST | requireRoles(ALLOW=["ADMIN", "CASHIER"]) |
| `/api/caisse/closing` | POST | requireRoles(ALLOW=["ADMIN", "CASHIER"]) |
| `/api/caisse/credit/clients/[clientId]` | GET,PUT | requireRoles(ALLOW=["ADMIN", "CASHIER"]); requireRoles(["ADMIN"] as const) |

## Alias `STAFF` dans requireRoles

Les constantes `requireRoles(["ADMIN", "STAFF"])` **ne matchent pas** `normalizeRole("STAFF")→SERVER`. Voir `21-CONTRADICTIONS`.
