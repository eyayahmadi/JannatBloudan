# API — domaine : finance

### `POST` /api/caisse/batch-pay

| Attribut | Valeur |
|----------|--------|
| Fichier source | `app/api/caisse/batch-pay/route.ts` (46 lignes) |
| Permissions | Service role (serveur) |
| Validation Zod détectée | non / partielle |
| Tables Supabase (.from) | — (requête SQL autre ou indirect) |
| Modules lib | auth/admin-api · supabase/config · caisse/process-payment · caisse/friendly-payment-error · caisse/resolve-staff-user-id |
| Traitement | Voir fichier source — handler App Router Next.js |
| Réponses typiques | JSON ; codes 200/201 succès ; 400 validation ; 401/403 RBAC ; 500 erreur serveur |
| Erreurs | Dépend du handler ; patterns `NextResponse.json({ error })` |
| Tests associés | Voir `08-TESTS` — E2E ou scripts Node selon domaine |

### `POST` /api/caisse/cancel-invoice

| Attribut | Valeur |
|----------|--------|
| Fichier source | `app/api/caisse/cancel-invoice/route.ts` (85 lignes) |
| Permissions | Service role (serveur) |
| Validation Zod détectée | non / partielle |
| Tables Supabase (.from) | invoices, caisse_intelligence_alerts |
| Modules lib | auth/admin-api · supabase/config · caisse/audit |
| Traitement | Voir fichier source — handler App Router Next.js |
| Réponses typiques | JSON ; codes 200/201 succès ; 400 validation ; 401/403 RBAC ; 500 erreur serveur |
| Erreurs | Dépend du handler ; patterns `NextResponse.json({ error })` |
| Tests associés | Voir `08-TESTS` — E2E ou scripts Node selon domaine |

### `POST` /api/caisse/close-table

| Attribut | Valeur |
|----------|--------|
| Fichier source | `app/api/caisse/close-table/route.ts` (163 lignes) |
| Permissions | Service role (serveur) |
| Validation Zod détectée | non / partielle |
| Tables Supabase (.from) | table_sessions, invoices |
| Modules lib | auth/admin-api · supabase/config · caisse/audit · table-sessions/ensure-session |
| Traitement | Voir fichier source — handler App Router Next.js |
| Réponses typiques | JSON ; codes 200/201 succès ; 400 validation ; 401/403 RBAC ; 500 erreur serveur |
| Erreurs | Dépend du handler ; patterns `NextResponse.json({ error })` |
| Tests associés | Voir `08-TESTS` — E2E ou scripts Node selon domaine |

### `POST` /api/caisse/closing

| Attribut | Valeur |
|----------|--------|
| Fichier source | `app/api/caisse/closing/route.ts` (181 lignes) |
| Permissions | Service role (serveur) |
| Validation Zod détectée | non / partielle |
| Tables Supabase (.from) | cash_day_closings, payments, cash_register_movements, employee_advances, invoices, caisse_intelligence_alerts |
| Modules lib | auth/admin-api · supabase/config · caisse/cash-movements |
| Traitement | Voir fichier source — handler App Router Next.js |
| Réponses typiques | JSON ; codes 200/201 succès ; 400 validation ; 401/403 RBAC ; 500 erreur serveur |
| Erreurs | Dépend du handler ; patterns `NextResponse.json({ error })` |
| Tests associés | Voir `08-TESTS` — E2E ou scripts Node selon domaine |

### `GET, PUT` /api/caisse/credit/clients/[clientId]

| Attribut | Valeur |
|----------|--------|
| Fichier source | `app/api/caisse/credit/clients/[clientId]/route.ts` (128 lignes) |
| Permissions | Service role (serveur) |
| Validation Zod détectée | non / partielle |
| Tables Supabase (.from) | v_client_credit_summary, invoices, client_credit_payments, client_credit_reminders, client_credit_limits, users |
| Modules lib | auth/admin-api · supabase/config |
| Traitement | Voir fichier source — handler App Router Next.js |
| Réponses typiques | JSON ; codes 200/201 succès ; 400 validation ; 401/403 RBAC ; 500 erreur serveur |
| Erreurs | Dépend du handler ; patterns `NextResponse.json({ error })` |
| Tests associés | Voir `08-TESTS` — E2E ou scripts Node selon domaine |

### `GET` /api/caisse/credit/clients

| Attribut | Valeur |
|----------|--------|
| Fichier source | `app/api/caisse/credit/clients/route.ts` (52 lignes) |
| Permissions | Service role (serveur) |
| Validation Zod détectée | non / partielle |
| Tables Supabase (.from) | v_client_credit_summary |
| Modules lib | auth/admin-api · supabase/config |
| Traitement | Voir fichier source — handler App Router Next.js |
| Réponses typiques | JSON ; codes 200/201 succès ; 400 validation ; 401/403 RBAC ; 500 erreur serveur |
| Erreurs | Dépend du handler ; patterns `NextResponse.json({ error })` |
| Tests associés | Voir `08-TESTS` — E2E ou scripts Node selon domaine |

### `POST` /api/caisse/credit/invoice

| Attribut | Valeur |
|----------|--------|
| Fichier source | `app/api/caisse/credit/invoice/route.ts` (70 lignes) |
| Permissions | Service role (serveur) |
| Validation Zod détectée | non / partielle |
| Tables Supabase (.from) | — (requête SQL autre ou indirect) |
| Modules lib | auth/admin-api · supabase/config · credit/process-credit · credit/types · caisse/friendly-payment-error · caisse/resolve-staff-user-id |
| Traitement | Voir fichier source — handler App Router Next.js |
| Réponses typiques | JSON ; codes 200/201 succès ; 400 validation ; 401/403 RBAC ; 500 erreur serveur |
| Erreurs | Dépend du handler ; patterns `NextResponse.json({ error })` |
| Tests associés | Voir `08-TESTS` — E2E ou scripts Node selon domaine |

### `POST` /api/caisse/credit/payment

| Attribut | Valeur |
|----------|--------|
| Fichier source | `app/api/caisse/credit/payment/route.ts` (59 lignes) |
| Permissions | Service role (serveur) |
| Validation Zod détectée | non / partielle |
| Tables Supabase (.from) | — (requête SQL autre ou indirect) |
| Modules lib | auth/admin-api · supabase/config · credit/process-credit · credit/types · caisse/friendly-payment-error · caisse/resolve-staff-user-id |
| Traitement | Voir fichier source — handler App Router Next.js |
| Réponses typiques | JSON ; codes 200/201 succès ; 400 validation ; 401/403 RBAC ; 500 erreur serveur |
| Erreurs | Dépend du handler ; patterns `NextResponse.json({ error })` |
| Tests associés | Voir `08-TESTS` — E2E ou scripts Node selon domaine |

### `POST` /api/caisse/credit/remind

| Attribut | Valeur |
|----------|--------|
| Fichier source | `app/api/caisse/credit/remind/route.ts` (45 lignes) |
| Permissions | Service role (serveur) |
| Validation Zod détectée | non / partielle |
| Tables Supabase (.from) | — (requête SQL autre ou indirect) |
| Modules lib | auth/admin-api · supabase/config · credit/process-credit |
| Traitement | Voir fichier source — handler App Router Next.js |
| Réponses typiques | JSON ; codes 200/201 succès ; 400 validation ; 401/403 RBAC ; 500 erreur serveur |
| Erreurs | Dépend du handler ; patterns `NextResponse.json({ error })` |
| Tests associés | Voir `08-TESTS` — E2E ou scripts Node selon domaine |

### `GET` /api/caisse/dashboard

| Attribut | Valeur |
|----------|--------|
| Fichier source | `app/api/caisse/dashboard/route.ts` (399 lignes) |
| Permissions | Service role (serveur) |
| Validation Zod détectée | non / partielle |
| Tables Supabase (.from) | finance_tax_settings, payments, invoices, cash_register_movements, employee_advances, external_cash_incomes, cash_day_closings, caisse_intelligence_alerts, v_client_credit_summary |
| Modules lib | auth/admin-api · supabase/config · caisse/vat · caisse/split-vat · caisse/cash-movements |
| Traitement | Voir fichier source — handler App Router Next.js |
| Réponses typiques | JSON ; codes 200/201 succès ; 400 validation ; 401/403 RBAC ; 500 erreur serveur |
| Erreurs | Dépend du handler ; patterns `NextResponse.json({ error })` |
| Tests associés | Voir `08-TESTS` — E2E ou scripts Node selon domaine |

### `POST` /api/caisse/employee-advance

| Attribut | Valeur |
|----------|--------|
| Fichier source | `app/api/caisse/employee-advance/route.ts` (86 lignes) |
| Permissions | Service role (serveur) |
| Validation Zod détectée | non / partielle |
| Tables Supabase (.from) | cash_register_movements, employee_advances |
| Modules lib | auth/admin-api · supabase/config |
| Traitement | Voir fichier source — handler App Router Next.js |
| Réponses typiques | JSON ; codes 200/201 succès ; 400 validation ; 401/403 RBAC ; 500 erreur serveur |
| Erreurs | Dépend du handler ; patterns `NextResponse.json({ error })` |
| Tests associés | Voir `08-TESTS` — E2E ou scripts Node selon domaine |

### `GET` /api/caisse/event-tickets

| Attribut | Valeur |
|----------|--------|
| Fichier source | `app/api/caisse/event-tickets/route.ts` (59 lignes) |
| Permissions | Public ou contrôle implicite — vérifier source |
| Validation Zod détectée | non / partielle |
| Tables Supabase (.from) | events |
| Modules lib | supabase/server · auth/admin-api · events/tickets-store |
| Traitement | Voir fichier source — handler App Router Next.js |
| Réponses typiques | JSON ; codes 200/201 succès ; 400 validation ; 401/403 RBAC ; 500 erreur serveur |
| Erreurs | Dépend du handler ; patterns `NextResponse.json({ error })` |
| Tests associés | Voir `08-TESTS` — E2E ou scripts Node selon domaine |

### `GET` /api/caisse/export

| Attribut | Valeur |
|----------|--------|
| Fichier source | `app/api/caisse/export/route.ts` (65 lignes) |
| Permissions | Service role (serveur) |
| Validation Zod détectée | non / partielle |
| Tables Supabase (.from) | invoices |
| Modules lib | auth/admin-api · supabase/config |
| Traitement | Voir fichier source — handler App Router Next.js |
| Réponses typiques | JSON ; codes 200/201 succès ; 400 validation ; 401/403 RBAC ; 500 erreur serveur |
| Erreurs | Dépend du handler ; patterns `NextResponse.json({ error })` |
| Tests associés | Voir `08-TESTS` — E2E ou scripts Node selon domaine |

### `GET, POST` /api/caisse/external-income

| Attribut | Valeur |
|----------|--------|
| Fichier source | `app/api/caisse/external-income/route.ts` (235 lignes) |
| Permissions | Service role (serveur) |
| Validation Zod détectée | non / partielle |
| Tables Supabase (.from) | external_cash_incomes, cash_register_movements |
| Modules lib | auth/admin-api · supabase/config · caisse/audit |
| Traitement | Voir fichier source — handler App Router Next.js |
| Réponses typiques | JSON ; codes 200/201 succès ; 400 validation ; 401/403 RBAC ; 500 erreur serveur |
| Erreurs | Dépend du handler ; patterns `NextResponse.json({ error })` |
| Tests associés | Voir `08-TESTS` — E2E ou scripts Node selon domaine |

### `GET, POST` /api/caisse/guest-sessions

| Attribut | Valeur |
|----------|--------|
| Fichier source | `app/api/caisse/guest-sessions/route.ts` (76 lignes) |
| Permissions | Service role (serveur) |
| Validation Zod détectée | non / partielle |
| Tables Supabase (.from) | guest_sessions, table_sessions |
| Modules lib | auth/admin-api · supabase/config · caisse/audit |
| Traitement | Voir fichier source — handler App Router Next.js |
| Réponses typiques | JSON ; codes 200/201 succès ; 400 validation ; 401/403 RBAC ; 500 erreur serveur |
| Erreurs | Dépend du handler ; patterns `NextResponse.json({ error })` |
| Tests associés | Voir `08-TESTS` — E2E ou scripts Node selon domaine |

### `POST` /api/caisse/invoice-apply-offer

| Attribut | Valeur |
|----------|--------|
| Fichier source | `app/api/caisse/invoice-apply-offer/route.ts` (183 lignes) |
| Permissions | Service role (serveur) |
| Validation Zod détectée | non / partielle |
| Tables Supabase (.from) | invoices, invoice_items, promotional_offers, invoice_offer_redemptions |
| Modules lib | auth/admin-api · supabase/config · caisse/audit · caisse/offer-math · caisse/recalc-invoice |
| Traitement | Voir fichier source — handler App Router Next.js |
| Réponses typiques | JSON ; codes 200/201 succès ; 400 validation ; 401/403 RBAC ; 500 erreur serveur |
| Erreurs | Dépend du handler ; patterns `NextResponse.json({ error })` |
| Tests associés | Voir `08-TESTS` — E2E ou scripts Node selon domaine |

### `POST` /api/caisse/invoice-hospitality

| Attribut | Valeur |
|----------|--------|
| Fichier source | `app/api/caisse/invoice-hospitality/route.ts` (131 lignes) |
| Permissions | Service role (serveur) |
| Validation Zod détectée | non / partielle |
| Tables Supabase (.from) | invoices, invoice_items |
| Modules lib | auth/admin-api · supabase/config · caisse/audit · caisse/process-payment · caisse/recalc-invoice · caisse/friendly-payment-error · caisse/resolve-staff-user-id |
| Traitement | Voir fichier source — handler App Router Next.js |
| Réponses typiques | JSON ; codes 200/201 succès ; 400 validation ; 401/403 RBAC ; 500 erreur serveur |
| Erreurs | Dépend du handler ; patterns `NextResponse.json({ error })` |
| Tests associés | Voir `08-TESTS` — E2E ou scripts Node selon domaine |

### `POST` /api/caisse/invoice-items/cancel

| Attribut | Valeur |
|----------|--------|
| Fichier source | `app/api/caisse/invoice-items/cancel/route.ts` (109 lignes) |
| Permissions | Service role (serveur) |
| Validation Zod détectée | non / partielle |
| Tables Supabase (.from) | invoice_items, invoices |
| Modules lib | auth/admin-api · supabase/config · caisse/audit · caisse/recalc-invoice |
| Traitement | Voir fichier source — handler App Router Next.js |
| Réponses typiques | JSON ; codes 200/201 succès ; 400 validation ; 401/403 RBAC ; 500 erreur serveur |
| Erreurs | Dépend du handler ; patterns `NextResponse.json({ error })` |
| Tests associés | Voir `08-TESTS` — E2E ou scripts Node selon domaine |

### `GET` /api/caisse/invoices

| Attribut | Valeur |
|----------|--------|
| Fichier source | `app/api/caisse/invoices/route.ts` (90 lignes) |
| Permissions | Service role (serveur) |
| Validation Zod détectée | non / partielle |
| Tables Supabase (.from) | invoices |
| Modules lib | auth/admin-api · supabase/config · caisse/recalc-invoice |
| Traitement | Voir fichier source — handler App Router Next.js |
| Réponses typiques | JSON ; codes 200/201 succès ; 400 validation ; 401/403 RBAC ; 500 erreur serveur |
| Erreurs | Dépend du handler ; patterns `NextResponse.json({ error })` |
| Tests associés | Voir `08-TESTS` — E2E ou scripts Node selon domaine |

### `POST` /api/caisse/mark-table-cleaned

| Attribut | Valeur |
|----------|--------|
| Fichier source | `app/api/caisse/mark-table-cleaned/route.ts` (63 lignes) |
| Permissions | Service role (serveur) |
| Validation Zod détectée | non / partielle |
| Tables Supabase (.from) | restaurant_tables |
| Modules lib | auth/admin-api · supabase/config · caisse/audit · table-lifecycle · caisse/resolve-staff-user-id |
| Traitement | Voir fichier source — handler App Router Next.js |
| Réponses typiques | JSON ; codes 200/201 succès ; 400 validation ; 401/403 RBAC ; 500 erreur serveur |
| Erreurs | Dépend du handler ; patterns `NextResponse.json({ error })` |
| Tests associés | Voir `08-TESTS` — E2E ou scripts Node selon domaine |

### `POST, GET` /api/caisse/merge-tables

| Attribut | Valeur |
|----------|--------|
| Fichier source | `app/api/caisse/merge-tables/route.ts` (420 lignes) |
| Permissions | Service role (serveur) |
| Validation Zod détectée | non / partielle |
| Tables Supabase (.from) | table_sessions, restaurant_tables, orders, invoices, table_session_merges |
| Modules lib | auth/admin-api · supabase/config · caisse/audit |
| Traitement | Voir fichier source — handler App Router Next.js |
| Réponses typiques | JSON ; codes 200/201 succès ; 400 validation ; 401/403 RBAC ; 500 erreur serveur |
| Erreurs | Dépend du handler ; patterns `NextResponse.json({ error })` |
| Tests associés | Voir `08-TESTS` — E2E ou scripts Node selon domaine |

### `POST` /api/caisse/movement-attachment

| Attribut | Valeur |
|----------|--------|
| Fichier source | `app/api/caisse/movement-attachment/route.ts` (80 lignes) |
| Permissions | Service role (serveur) |
| Validation Zod détectée | non / partielle |
| Tables Supabase (.from) | — (requête SQL autre ou indirect) |
| Modules lib | auth/admin-api · supabase/config |
| Traitement | Voir fichier source — handler App Router Next.js |
| Réponses typiques | JSON ; codes 200/201 succès ; 400 validation ; 401/403 RBAC ; 500 erreur serveur |
| Erreurs | Dépend du handler ; patterns `NextResponse.json({ error })` |
| Tests associés | Voir `08-TESTS` — E2E ou scripts Node selon domaine |

### `POST` /api/caisse/payment

| Attribut | Valeur |
|----------|--------|
| Fichier source | `app/api/caisse/payment/route.ts` (54 lignes) |
| Permissions | Service role (serveur) |
| Validation Zod détectée | non / partielle |
| Tables Supabase (.from) | — (requête SQL autre ou indirect) |
| Modules lib | auth/admin-api · supabase/config · caisse/process-payment · caisse/friendly-payment-error · caisse/resolve-staff-user-id |
| Traitement | Voir fichier source — handler App Router Next.js |
| Réponses typiques | JSON ; codes 200/201 succès ; 400 validation ; 401/403 RBAC ; 500 erreur serveur |
| Erreurs | Dépend du handler ; patterns `NextResponse.json({ error })` |
| Tests associés | Voir `08-TESTS` — E2E ou scripts Node selon domaine |

### `GET` /api/caisse/reports

| Attribut | Valeur |
|----------|--------|
| Fichier source | `app/api/caisse/reports/route.ts` (187 lignes) |
| Permissions | Service role (serveur) |
| Validation Zod détectée | non / partielle |
| Tables Supabase (.from) | finance_tax_settings, payments, invoices, cash_day_closings, cash_register_movements, employee_advances |
| Modules lib | auth/admin-api · supabase/config · caisse/vat · caisse/split-vat · caisse/cash-movements |
| Traitement | Voir fichier source — handler App Router Next.js |
| Réponses typiques | JSON ; codes 200/201 succès ; 400 validation ; 401/403 RBAC ; 500 erreur serveur |
| Erreurs | Dépend du handler ; patterns `NextResponse.json({ error })` |
| Tests associés | Voir `08-TESTS` — E2E ou scripts Node selon domaine |

### `POST` /api/caisse/request-payment

| Attribut | Valeur |
|----------|--------|
| Fichier source | `app/api/caisse/request-payment/route.ts` (58 lignes) |
| Permissions | Service role (serveur) |
| Validation Zod détectée | non / partielle |
| Tables Supabase (.from) | invoices |
| Modules lib | auth/admin-api · supabase/config · caisse/audit · caisse/resolve-staff-user-id |
| Traitement | Voir fichier source — handler App Router Next.js |
| Réponses typiques | JSON ; codes 200/201 succès ; 400 validation ; 401/403 RBAC ; 500 erreur serveur |
| Erreurs | Dépend du handler ; patterns `NextResponse.json({ error })` |
| Tests associés | Voir `08-TESTS` — E2E ou scripts Node selon domaine |

### `GET` /api/caisse/revenue/daily

| Attribut | Valeur |
|----------|--------|
| Fichier source | `app/api/caisse/revenue/daily/route.ts` (44 lignes) |
| Permissions | Service role (serveur) |
| Validation Zod détectée | non / partielle |
| Tables Supabase (.from) | — (requête SQL autre ou indirect) |
| Modules lib | auth/admin-api · supabase/config · revenue/daily-breakdown |
| Traitement | Voir fichier source — handler App Router Next.js |
| Réponses typiques | JSON ; codes 200/201 succès ; 400 validation ; 401/403 RBAC ; 500 erreur serveur |
| Erreurs | Dépend du handler ; patterns `NextResponse.json({ error })` |
| Tests associés | Voir `08-TESTS` — E2E ou scripts Node selon domaine |

### `GET` /api/caisse/session-financials

| Attribut | Valeur |
|----------|--------|
| Fichier source | `app/api/caisse/session-financials/route.ts` (25 lignes) |
| Permissions | Service role (serveur) |
| Validation Zod détectée | non / partielle |
| Tables Supabase (.from) | — (requête SQL autre ou indirect) |
| Modules lib | auth/admin-api · supabase/config · caisse/session-financials |
| Traitement | Voir fichier source — handler App Router Next.js |
| Réponses typiques | JSON ; codes 200/201 succès ; 400 validation ; 401/403 RBAC ; 500 erreur serveur |
| Erreurs | Dépend du handler ; patterns `NextResponse.json({ error })` |
| Tests associés | Voir `08-TESTS` — E2E ou scripts Node selon domaine |

### `POST` /api/caisse/sortie/annuler

| Attribut | Valeur |
|----------|--------|
| Fichier source | `app/api/caisse/sortie/annuler/route.ts` (110 lignes) |
| Permissions | ADMIN (requireAdmin) |
| Validation Zod détectée | non / partielle |
| Tables Supabase (.from) | cash_register_movements |
| Modules lib | auth/admin-api · supabase/config |
| Traitement | Voir fichier source — handler App Router Next.js |
| Réponses typiques | JSON ; codes 200/201 succès ; 400 validation ; 401/403 RBAC ; 500 erreur serveur |
| Erreurs | Dépend du handler ; patterns `NextResponse.json({ error })` |
| Tests associés | Voir `08-TESTS` — E2E ou scripts Node selon domaine |

### `GET` /api/caisse/staff-list

| Attribut | Valeur |
|----------|--------|
| Fichier source | `app/api/caisse/staff-list/route.ts` (57 lignes) |
| Permissions | Service role (serveur) |
| Validation Zod détectée | non / partielle |
| Tables Supabase (.from) | staff, users |
| Modules lib | auth/admin-api · supabase/config |
| Traitement | Voir fichier source — handler App Router Next.js |
| Réponses typiques | JSON ; codes 200/201 succès ; 400 validation ; 401/403 RBAC ; 500 erreur serveur |
| Erreurs | Dépend du handler ; patterns `NextResponse.json({ error })` |
| Tests associés | Voir `08-TESTS` — E2E ou scripts Node selon domaine |

### `GET` /api/caisse/tables-overview

| Attribut | Valeur |
|----------|--------|
| Fichier source | `app/api/caisse/tables-overview/route.ts` (373 lignes) |
| Permissions | Service role (serveur) |
| Validation Zod détectée | non / partielle |
| Tables Supabase (.from) | restaurant_tables, table_sessions, invoices, table_alerts, table_session_merges, guest_sessions |
| Modules lib | auth/admin-api · supabase/config · table-status/unified |
| Traitement | Voir fichier source — handler App Router Next.js |
| Réponses typiques | JSON ; codes 200/201 succès ; 400 validation ; 401/403 RBAC ; 500 erreur serveur |
| Erreurs | Dépend du handler ; patterns `NextResponse.json({ error })` |
| Tests associés | Voir `08-TESTS` — E2E ou scripts Node selon domaine |

### `POST` /api/caisse/transfer-table

| Attribut | Valeur |
|----------|--------|
| Fichier source | `app/api/caisse/transfer-table/route.ts` (120 lignes) |
| Permissions | Service role (serveur) |
| Validation Zod détectée | non / partielle |
| Tables Supabase (.from) | table_sessions, restaurant_tables, orders, table_session_transfers |
| Modules lib | auth/admin-api · supabase/config · caisse/audit |
| Traitement | Voir fichier source — handler App Router Next.js |
| Réponses typiques | JSON ; codes 200/201 succès ; 400 validation ; 401/403 RBAC ; 500 erreur serveur |
| Erreurs | Dépend du handler ; patterns `NextResponse.json({ error })` |
| Tests associés | Voir `08-TESTS` — E2E ou scripts Node selon domaine |

### `GET` /api/caisse/urgent-purchases

| Attribut | Valeur |
|----------|--------|
| Fichier source | `app/api/caisse/urgent-purchases/route.ts` (49 lignes) |
| Permissions | Service role (serveur) |
| Validation Zod détectée | non / partielle |
| Tables Supabase (.from) | v_urgent_purchases |
| Modules lib | auth/admin-api · supabase/config · purchases/types |
| Traitement | Voir fichier source — handler App Router Next.js |
| Réponses typiques | JSON ; codes 200/201 succès ; 400 validation ; 401/403 RBAC ; 500 erreur serveur |
| Erreurs | Dépend du handler ; patterns `NextResponse.json({ error })` |
| Tests associés | Voir `08-TESTS` — E2E ou scripts Node selon domaine |

### `POST` /api/caisse/verify-online-payment

| Attribut | Valeur |
|----------|--------|
| Fichier source | `app/api/caisse/verify-online-payment/route.ts` (104 lignes) |
| Permissions | Service role (serveur) |
| Validation Zod détectée | non / partielle |
| Tables Supabase (.from) | payments |
| Modules lib | auth/admin-api · caisse/friendly-payment-error · supabase/config · payments/online-provider · stripe |
| Traitement | Voir fichier source — handler App Router Next.js |
| Réponses typiques | JSON ; codes 200/201 succès ; 400 validation ; 401/403 RBAC ; 500 erreur serveur |
| Erreurs | Dépend du handler ; patterns `NextResponse.json({ error })` |
| Tests associés | Voir `08-TESTS` — E2E ou scripts Node selon domaine |

### `POST` /api/payments/stripe

| Attribut | Valeur |
|----------|--------|
| Fichier source | `app/api/payments/stripe/route.ts` (82 lignes) |
| Permissions | Public ou contrôle implicite — vérifier source |
| Validation Zod détectée | non / partielle |
| Tables Supabase (.from) | — (requête SQL autre ou indirect) |
| Modules lib | stripe · security/hardening |
| Traitement | Voir fichier source — handler App Router Next.js |
| Réponses typiques | JSON ; codes 200/201 succès ; 400 validation ; 401/403 RBAC ; 500 erreur serveur |
| Erreurs | Dépend du handler ; patterns `NextResponse.json({ error })` |
| Tests associés | Voir `08-TESTS` — E2E ou scripts Node selon domaine |

