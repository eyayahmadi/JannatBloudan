# Inventaire pages et API (référence exhaustive par chemin)

**Comptages** : 108 pages `app/**/page.tsx` · 167 handlers `app/api/**/route.ts`

## 1. Pages par domaine

### Public & client
`/`, `/menu`, `/login`, `/signup`, `/reservation`, `/reservation/my-reservations`, `/events`, `/events/create`, `/events/[eventId]/book`, `/events/[eventId]/participate`, `/events/tickets/[code]`, `/delivery`, `/delivery/checkout`, `/delivery/orders`, `/delivery/track/[orderId]`, `/account`, `/account/history`, `/account/loyalty`, `/account/notifications`, `/account/reviews`, `/table/[tableId]`, `/table/[tableId]/menu`, `/table/[tableId]/menu/[category]`, `/table/[tableId]/order`, `/table/[tableId]/bill`, `/auth/confirm`, `/403`

### Staff opérationnel
`/server`, `/server/tables`, `/server/walk-in`, `/server/[tableId]`, `/server/[tableId]/menu`, `/server/[tableId]/menu/[category]`, `/kitchen`, `/kitchen/orders`, `/bar`, `/bar/orders`, `/shisha`, `/shisha/orders`, `/pos`, `/pos/tables`, `/caisse`, `/cashier/dashboard`, `/driver`, `/driver/[orderId]`

### Administration
`/admin`, `/admin/dashboard`, `/admin/settings`, `/admin/users`, `/admin/staff`, `/admin/menu`, `/admin/menu/categories`, `/admin/menu/products`, `/admin/menu/variants`, `/admin/menu/extras`, `/admin/menu/homepage`, `/admin/menu/recommendations`, `/admin/tables-qr`, `/admin/qr`, `/admin/inventory`, `/admin/finance`, `/admin/taxes`, `/admin/cash-sorties`, `/admin/reductions`, `/admin/offers`, `/admin/promotions`, `/admin/purchases`, `/admin/supplier-invoices`, `/admin/supplier-intelligence`, `/admin/hr`, `/admin/events`, `/admin/events/new`, `/admin/events/calendar`, `/admin/events/private`, `/admin/events/[id]/participants`, `/admin/events/[id]/scan`, `/admin/reports`, `/admin/insights`, `/admin/audit-log`, `/admin/bi`, `/admin/ops-hub`, `/admin/agents`, `/admin/copilot`, `/admin/ai` (+ sous-pages forecast, analytics, coordinator, quality, stock, kitchen, pricing, reservation, sentiment, anomalies, vision, marketing, menu-engineering, customer-journey, event-planner, realtime-ops, auto-decisions, learning, loyalty, memory, next-gen, upsell, recommendations)

## 2. API — regroupement thématique

### Catalogue & menu
`api/menu`, `api/menu/health`, `api/categories`, `api/products`, `api/products/[id]`, `api/admin/catalog`, `api/admin/categories`, `api/admin/products`, `api/admin/modifiers`, `api/admin/variants`, `api/admin/menu-homepage`, `api/admin/product-ingredients/[productId]`, `api/admin/upload-image`, `api/admin/products/upload-image`, `api/i18n/translate`, `api/translate`, `api/translate-page`

### Commandes & stations
`api/orders`, `api/orders/qr`, `api/orders/server`, `api/orders/walk-in`, `api/orders/live`, `api/orders/[id]`, `api/stations/[station]`, `api/stations/items/[id]/accept`, `advance`, `refuse`, `replace`, `api/stations/[station]/refuse-bulk`, `api/stations/print-ticket`, `api/stations/availability`, `api/stations/availability/[station]`

### Tables & sessions
`api/table-sessions/ensure`, `api/table-alerts`, `api/public/table-resolve`, `api/admin/restaurant-tables`, `api/qr`

### Caisse & finance
Toutes routes `api/caisse/*` (30+), `api/invoices`, `api/invoices/[id]`, `api/payments/stripe`, `api/pos/daily-summary`, `api/expenses`, `api/staff/cash-register-movements`

### Admin & gouvernance
`api/admin/users`, `api/admin/staff`, `api/admin/audit-logs`, `api/admin/bi`, `api/admin/ops-hub`, `api/admin/mlops-experiment`, `api/admin/reports-data`, `api/admin/finance-tax-settings`, `api/admin/promotional-offers`, `api/admin/private-events`, `api/admin/purchases/*`, `api/admin/supplier-invoices`, `api/setup/first-admin`

### IA
`api/chatbot`, `api/ai/coordinator`, `api/ai/forecast`, `api/ai/analytics`, et 20+ routes spécialisées sous `api/ai/*`

### Événements & livraison
`api/events/*`, `api/event-reservations`, `api/deliveries/*`, `api/reservations`, `api/cron/private-event-reminders`

### Stock & settings
`api/stock/adjust`, `api/stock/alerts`, `api/settings`, `api/promotions/active`

Liste fichier par fichier : sortie inspection `glob **/route.ts` du 29/11/2026 (167 fichiers).