# API — domaine : transversal

### `GET` /api/categories

| Attribut | Valeur |
|----------|--------|
| Fichier source | `app/api/categories/route.ts` (28 lignes) |
| Permissions | Public ou contrôle implicite — vérifier source |
| Validation Zod détectée | non / partielle |
| Tables Supabase (.from) | — (requête SQL autre ou indirect) |
| Modules lib | supabase/server · menu/menu-catalog-service · microservices/bff-proxy |
| Traitement | Voir fichier source — handler App Router Next.js |
| Réponses typiques | JSON ; codes 200/201 succès ; 400 validation ; 401/403 RBAC ; 500 erreur serveur |
| Erreurs | Dépend du handler ; patterns `NextResponse.json({ error })` |
| Tests associés | Voir `08-TESTS` — E2E ou scripts Node selon domaine |

### `GET` /api/cron/private-event-reminders

| Attribut | Valeur |
|----------|--------|
| Fichier source | `app/api/cron/private-event-reminders/route.ts` (157 lignes) |
| Permissions | Service role (serveur) |
| Validation Zod détectée | non / partielle |
| Tables Supabase (.from) | event_requests, event_reminder_log, event_preparation_items |
| Modules lib | auth/admin-api · supabase/config |
| Traitement | Voir fichier source — handler App Router Next.js |
| Réponses typiques | JSON ; codes 200/201 succès ; 400 validation ; 401/403 RBAC ; 500 erreur serveur |
| Erreurs | Dépend du handler ; patterns `NextResponse.json({ error })` |
| Tests associés | Voir `08-TESTS` — E2E ou scripts Node selon domaine |

### `POST` /api/deliveries/[id]/position

| Attribut | Valeur |
|----------|--------|
| Fichier source | `app/api/deliveries/[id]/position/route.ts` (58 lignes) |
| Permissions | Public ou contrôle implicite — vérifier source |
| Validation Zod détectée | non / partielle |
| Tables Supabase (.from) | delivery_trackings |
| Modules lib | supabase/server |
| Traitement | Voir fichier source — handler App Router Next.js |
| Réponses typiques | JSON ; codes 200/201 succès ; 400 validation ; 401/403 RBAC ; 500 erreur serveur |
| Erreurs | Dépend du handler ; patterns `NextResponse.json({ error })` |
| Tests associés | Voir `08-TESTS` — E2E ou scripts Node selon domaine |

### `GET, PATCH` /api/deliveries/[id]

| Attribut | Valeur |
|----------|--------|
| Fichier source | `app/api/deliveries/[id]/route.ts` (75 lignes) |
| Permissions | Public ou contrôle implicite — vérifier source |
| Validation Zod détectée | non / partielle |
| Tables Supabase (.from) | delivery_trackings |
| Modules lib | supabase/server |
| Traitement | Voir fichier source — handler App Router Next.js |
| Réponses typiques | JSON ; codes 200/201 succès ; 400 validation ; 401/403 RBAC ; 500 erreur serveur |
| Erreurs | Dépend du handler ; patterns `NextResponse.json({ error })` |
| Tests associés | Voir `08-TESTS` — E2E ou scripts Node selon domaine |

### `GET, POST` /api/deliveries

| Attribut | Valeur |
|----------|--------|
| Fichier source | `app/api/deliveries/route.ts` (93 lignes) |
| Permissions | Public ou contrôle implicite — vérifier source |
| Validation Zod détectée | non / partielle |
| Tables Supabase (.from) | delivery_trackings |
| Modules lib | supabase/server |
| Traitement | Voir fichier source — handler App Router Next.js |
| Réponses typiques | JSON ; codes 200/201 succès ; 400 validation ; 401/403 RBAC ; 500 erreur serveur |
| Erreurs | Dépend du handler ; patterns `NextResponse.json({ error })` |
| Tests associés | Voir `08-TESTS` — E2E ou scripts Node selon domaine |

### `GET, POST` /api/event-reservations

| Attribut | Valeur |
|----------|--------|
| Fichier source | `app/api/event-reservations/route.ts` (87 lignes) |
| Permissions | Public ou contrôle implicite — vérifier source |
| Validation Zod détectée | non / partielle |
| Tables Supabase (.from) | event_reservations |
| Modules lib | supabase/server |
| Traitement | Voir fichier source — handler App Router Next.js |
| Réponses typiques | JSON ; codes 200/201 succès ; 400 validation ; 401/403 RBAC ; 500 erreur serveur |
| Erreurs | Dépend du handler ; patterns `NextResponse.json({ error })` |
| Tests associés | Voir `08-TESTS` — E2E ou scripts Node selon domaine |

### `GET, POST` /api/expenses

| Attribut | Valeur |
|----------|--------|
| Fichier source | `app/api/expenses/route.ts` (109 lignes) |
| Permissions | ADMIN (requireAdmin) |
| Validation Zod détectée | non / partielle |
| Tables Supabase (.from) | expenses, expense_categories |
| Modules lib | supabase/server · supabase/config · auth/admin-api |
| Traitement | Voir fichier source — handler App Router Next.js |
| Réponses typiques | JSON ; codes 200/201 succès ; 400 validation ; 401/403 RBAC ; 500 erreur serveur |
| Erreurs | Dépend du handler ; patterns `NextResponse.json({ error })` |
| Tests associés | Voir `08-TESTS` — E2E ou scripts Node selon domaine |

### `GET` /api/expenses/summary

| Attribut | Valeur |
|----------|--------|
| Fichier source | `app/api/expenses/summary/route.ts` (86 lignes) |
| Permissions | ADMIN (requireAdmin) |
| Validation Zod détectée | non / partielle |
| Tables Supabase (.from) | expenses, v_daily_pnl |
| Modules lib | supabase/server · supabase/config · auth/admin-api |
| Traitement | Voir fichier source — handler App Router Next.js |
| Réponses typiques | JSON ; codes 200/201 succès ; 400 validation ; 401/403 RBAC ; 500 erreur serveur |
| Erreurs | Dépend du handler ; patterns `NextResponse.json({ error })` |
| Tests associés | Voir `08-TESTS` — E2E ou scripts Node selon domaine |

### `POST` /api/i18n/translate

| Attribut | Valeur |
|----------|--------|
| Fichier source | `app/api/i18n/translate/route.ts` (89 lignes) |
| Permissions | Public ou contrôle implicite — vérifier source |
| Validation Zod détectée | non / partielle |
| Tables Supabase (.from) | — (requête SQL autre ou indirect) |
| Modules lib | i18n/messages/fr · i18n/flatten-messages · i18n/source-version · i18n/config · server/translation-service |
| Traitement | Voir fichier source — handler App Router Next.js |
| Réponses typiques | JSON ; codes 200/201 succès ; 400 validation ; 401/403 RBAC ; 500 erreur serveur |
| Erreurs | Dépend du handler ; patterns `NextResponse.json({ error })` |
| Tests associés | Voir `08-TESTS` — E2E ou scripts Node selon domaine |

### `GET, PATCH, DELETE` /api/invoices/[id]

| Attribut | Valeur |
|----------|--------|
| Fichier source | `app/api/invoices/[id]/route.ts` (111 lignes) |
| Permissions | Public ou contrôle implicite — vérifier source |
| Validation Zod détectée | non / partielle |
| Tables Supabase (.from) | invoices |
| Modules lib | supabase/server · supabase/config · auth/admin-api |
| Traitement | Voir fichier source — handler App Router Next.js |
| Réponses typiques | JSON ; codes 200/201 succès ; 400 validation ; 401/403 RBAC ; 500 erreur serveur |
| Erreurs | Dépend du handler ; patterns `NextResponse.json({ error })` |
| Tests associés | Voir `08-TESTS` — E2E ou scripts Node selon domaine |

### `GET, POST` /api/invoices

| Attribut | Valeur |
|----------|--------|
| Fichier source | `app/api/invoices/route.ts` (172 lignes) |
| Permissions | Public ou contrôle implicite — vérifier source |
| Validation Zod détectée | non / partielle |
| Tables Supabase (.from) | invoices, invoice_items |
| Modules lib | supabase/server · supabase/config · caisse/recalc-invoice · tax/calculate-tax |
| Traitement | Voir fichier source — handler App Router Next.js |
| Réponses typiques | JSON ; codes 200/201 succès ; 400 validation ; 401/403 RBAC ; 500 erreur serveur |
| Erreurs | Dépend du handler ; patterns `NextResponse.json({ error })` |
| Tests associés | Voir `08-TESTS` — E2E ou scripts Node selon domaine |

### `GET` /api/pos/daily-summary

| Attribut | Valeur |
|----------|--------|
| Fichier source | `app/api/pos/daily-summary/route.ts` (71 lignes) |
| Permissions | Public ou contrôle implicite — vérifier source |
| Validation Zod détectée | non / partielle |
| Tables Supabase (.from) | v_daily_revenue, orders |
| Modules lib | supabase/server · supabase/config · auth/admin-api |
| Traitement | Voir fichier source — handler App Router Next.js |
| Réponses typiques | JSON ; codes 200/201 succès ; 400 validation ; 401/403 RBAC ; 500 erreur serveur |
| Erreurs | Dépend du handler ; patterns `NextResponse.json({ error })` |
| Tests associés | Voir `08-TESTS` — E2E ou scripts Node selon domaine |

### `GET` /api/promotions/active

| Attribut | Valeur |
|----------|--------|
| Fichier source | `app/api/promotions/active/route.ts` (42 lignes) |
| Permissions | Service role (serveur) |
| Validation Zod détectée | non / partielle |
| Tables Supabase (.from) | promotional_offers |
| Modules lib | auth/admin-api · supabase/config · promotions/filter-active |
| Traitement | Voir fichier source — handler App Router Next.js |
| Réponses typiques | JSON ; codes 200/201 succès ; 400 validation ; 401/403 RBAC ; 500 erreur serveur |
| Erreurs | Dépend du handler ; patterns `NextResponse.json({ error })` |
| Tests associés | Voir `08-TESTS` — E2E ou scripts Node selon domaine |

### `GET` /api/public/table-resolve

| Attribut | Valeur |
|----------|--------|
| Fichier source | `app/api/public/table-resolve/route.ts` (27 lignes) |
| Permissions | Service role (serveur) |
| Validation Zod détectée | non / partielle |
| Tables Supabase (.from) | restaurant_tables |
| Modules lib | auth/admin-api · supabase/config · restaurant/resolve-table |
| Traitement | Voir fichier source — handler App Router Next.js |
| Réponses typiques | JSON ; codes 200/201 succès ; 400 validation ; 401/403 RBAC ; 500 erreur serveur |
| Erreurs | Dépend du handler ; patterns `NextResponse.json({ error })` |
| Tests associés | Voir `08-TESTS` — E2E ou scripts Node selon domaine |

### `GET` /api/qr

| Attribut | Valeur |
|----------|--------|
| Fichier source | `app/api/qr/route.ts` (83 lignes) |
| Permissions | Service role (serveur) |
| Validation Zod détectée | non / partielle |
| Tables Supabase (.from) | restaurant_tables |
| Modules lib | auth/admin-api · supabase/config · admin/restaurant-tables · site/public-url |
| Traitement | Voir fichier source — handler App Router Next.js |
| Réponses typiques | JSON ; codes 200/201 succès ; 400 validation ; 401/403 RBAC ; 500 erreur serveur |
| Erreurs | Dépend du handler ; patterns `NextResponse.json({ error })` |
| Tests associés | Voir `08-TESTS` — E2E ou scripts Node selon domaine |

### `GET, PATCH` /api/settings

| Attribut | Valeur |
|----------|--------|
| Fichier source | `app/api/settings/route.ts` (88 lignes) |
| Permissions | ADMIN (requireAdmin) |
| Validation Zod détectée | non / partielle |
| Tables Supabase (.from) | restaurant_settings |
| Modules lib | supabase/server · supabase/config · auth/admin-api |
| Traitement | Voir fichier source — handler App Router Next.js |
| Réponses typiques | JSON ; codes 200/201 succès ; 400 validation ; 401/403 RBAC ; 500 erreur serveur |
| Erreurs | Dépend du handler ; patterns `NextResponse.json({ error })` |
| Tests associés | Voir `08-TESTS` — E2E ou scripts Node selon domaine |

### `POST` /api/setup/first-admin

| Attribut | Valeur |
|----------|--------|
| Fichier source | `app/api/setup/first-admin/route.ts` (147 lignes) |
| Permissions | Service role (serveur) |
| Validation Zod détectée | non / partielle |
| Tables Supabase (.from) | — (requête SQL autre ou indirect) |
| Modules lib | auth/admin-api · supabase/config · auth/roles |
| Traitement | Voir fichier source — handler App Router Next.js |
| Réponses typiques | JSON ; codes 200/201 succès ; 400 validation ; 401/403 RBAC ; 500 erreur serveur |
| Erreurs | Dépend du handler ; patterns `NextResponse.json({ error })` |
| Tests associés | Voir `08-TESTS` — E2E ou scripts Node selon domaine |

### `GET, POST` /api/staff/cash-register-movements

| Attribut | Valeur |
|----------|--------|
| Fichier source | `app/api/staff/cash-register-movements/route.ts` (320 lignes) |
| Permissions | Service role (serveur) |
| Validation Zod détectée | non / partielle |
| Tables Supabase (.from) | cash_register_movements, users, expense_categories, expenses |
| Modules lib | auth/admin-api · supabase/config |
| Traitement | Voir fichier source — handler App Router Next.js |
| Réponses typiques | JSON ; codes 200/201 succès ; 400 validation ; 401/403 RBAC ; 500 erreur serveur |
| Erreurs | Dépend du handler ; patterns `NextResponse.json({ error })` |
| Tests associés | Voir `08-TESTS` — E2E ou scripts Node selon domaine |

### `POST` /api/stock/adjust

| Attribut | Valeur |
|----------|--------|
| Fichier source | `app/api/stock/adjust/route.ts` (101 lignes) |
| Permissions | ADMIN (requireAdmin) |
| Validation Zod détectée | non / partielle |
| Tables Supabase (.from) | stock_movements, ingredients |
| Modules lib | supabase/server · supabase/config · auth/admin-api · menu/menu-catalog-service |
| Traitement | Voir fichier source — handler App Router Next.js |
| Réponses typiques | JSON ; codes 200/201 succès ; 400 validation ; 401/403 RBAC ; 500 erreur serveur |
| Erreurs | Dépend du handler ; patterns `NextResponse.json({ error })` |
| Tests associés | Voir `08-TESTS` — E2E ou scripts Node selon domaine |

### `GET` /api/stock/alerts

| Attribut | Valeur |
|----------|--------|
| Fichier source | `app/api/stock/alerts/route.ts` (53 lignes) |
| Permissions | Public ou contrôle implicite — vérifier source |
| Validation Zod détectée | non / partielle |
| Tables Supabase (.from) | v_low_stock |
| Modules lib | supabase/server · supabase/config · auth/admin-api · auth/roles |
| Traitement | Voir fichier source — handler App Router Next.js |
| Réponses typiques | JSON ; codes 200/201 succès ; 400 validation ; 401/403 RBAC ; 500 erreur serveur |
| Erreurs | Dépend du handler ; patterns `NextResponse.json({ error })` |
| Tests associés | Voir `08-TESTS` — E2E ou scripts Node selon domaine |

### `GET, POST, PATCH` /api/table-alerts

| Attribut | Valeur |
|----------|--------|
| Fichier source | `app/api/table-alerts/route.ts` (263 lignes) |
| Permissions | Service role (serveur) |
| Validation Zod détectée | non / partielle |
| Tables Supabase (.from) | table_alerts |
| Modules lib | supabase/server · auth/admin-api · supabase/config · caisse/resolve-staff-user-id · table/service-requests |
| Traitement | Voir fichier source — handler App Router Next.js |
| Réponses typiques | JSON ; codes 200/201 succès ; 400 validation ; 401/403 RBAC ; 500 erreur serveur |
| Erreurs | Dépend du handler ; patterns `NextResponse.json({ error })` |
| Tests associés | Voir `08-TESTS` — E2E ou scripts Node selon domaine |

### `POST` /api/table-sessions/ensure

| Attribut | Valeur |
|----------|--------|
| Fichier source | `app/api/table-sessions/ensure/route.ts` (51 lignes) |
| Permissions | Service role (serveur) |
| Validation Zod détectée | non / partielle |
| Tables Supabase (.from) | — (requête SQL autre ou indirect) |
| Modules lib | auth/admin-api · supabase/config · restaurant/resolve-table · table-sessions/ensure-session |
| Traitement | Voir fichier source — handler App Router Next.js |
| Réponses typiques | JSON ; codes 200/201 succès ; 400 validation ; 401/403 RBAC ; 500 erreur serveur |
| Erreurs | Dépend du handler ; patterns `NextResponse.json({ error })` |
| Tests associés | Voir `08-TESTS` — E2E ou scripts Node selon domaine |

### `POST` /api/translate-page

| Attribut | Valeur |
|----------|--------|
| Fichier source | `app/api/translate-page/route.ts` (37 lignes) |
| Permissions | Public ou contrôle implicite — vérifier source |
| Validation Zod détectée | non / partielle |
| Tables Supabase (.from) | — (requête SQL autre ou indirect) |
| Modules lib | server/translate-page-batch |
| Traitement | Voir fichier source — handler App Router Next.js |
| Réponses typiques | JSON ; codes 200/201 succès ; 400 validation ; 401/403 RBAC ; 500 erreur serveur |
| Erreurs | Dépend du handler ; patterns `NextResponse.json({ error })` |
| Tests associés | Voir `08-TESTS` — E2E ou scripts Node selon domaine |

### `POST` /api/translate

| Attribut | Valeur |
|----------|--------|
| Fichier source | `app/api/translate/route.ts` (35 lignes) |
| Permissions | Public ou contrôle implicite — vérifier source |
| Validation Zod détectée | non / partielle |
| Tables Supabase (.from) | — (requête SQL autre ou indirect) |
| Modules lib | server/translate-page-batch |
| Traitement | Voir fichier source — handler App Router Next.js |
| Réponses typiques | JSON ; codes 200/201 succès ; 400 validation ; 401/403 RBAC ; 500 erreur serveur |
| Erreurs | Dépend du handler ; patterns `NextResponse.json({ error })` |
| Tests associés | Voir `08-TESTS` — E2E ou scripts Node selon domaine |

