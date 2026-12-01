# API — domaine : catalogue-admin

### `GET` /api/admin/audit-logs/[id]

| Attribut | Valeur |
|----------|--------|
| Fichier source | `app/api/admin/audit-logs/[id]/route.ts` (31 lignes) |
| Permissions | ADMIN (requireAdmin) |
| Validation Zod détectée | non / partielle |
| Tables Supabase (.from) | audit_logs |
| Modules lib | auth/admin-api · audit/audit-display |
| Traitement | Voir fichier source — handler App Router Next.js |
| Réponses typiques | JSON ; codes 200/201 succès ; 400 validation ; 401/403 RBAC ; 500 erreur serveur |
| Erreurs | Dépend du handler ; patterns `NextResponse.json({ error })` |
| Tests associés | Voir `08-TESTS` — E2E ou scripts Node selon domaine |

### `GET` /api/admin/audit-logs

| Attribut | Valeur |
|----------|--------|
| Fichier source | `app/api/admin/audit-logs/route.ts` (103 lignes) |
| Permissions | ADMIN (requireAdmin) |
| Validation Zod détectée | non / partielle |
| Tables Supabase (.from) | audit_logs |
| Modules lib | auth/admin-api · audit/audit-display |
| Traitement | Voir fichier source — handler App Router Next.js |
| Réponses typiques | JSON ; codes 200/201 succès ; 400 validation ; 401/403 RBAC ; 500 erreur serveur |
| Erreurs | Dépend du handler ; patterns `NextResponse.json({ error })` |
| Tests associés | Voir `08-TESTS` — E2E ou scripts Node selon domaine |

### `GET` /api/admin/catalog

| Attribut | Valeur |
|----------|--------|
| Fichier source | `app/api/admin/catalog/route.ts` (75 lignes) |
| Permissions | ADMIN (requireAdmin) |
| Validation Zod détectée | non / partielle |
| Tables Supabase (.from) | ingredients, product_recommendations, product_modifier_groups, product_modifiers, product_variant_groups, product_variants |
| Modules lib | auth/admin-api · supabase/config · menu/menu-catalog-service · menu/menu-order |
| Traitement | Voir fichier source — handler App Router Next.js |
| Réponses typiques | JSON ; codes 200/201 succès ; 400 validation ; 401/403 RBAC ; 500 erreur serveur |
| Erreurs | Dépend du handler ; patterns `NextResponse.json({ error })` |
| Tests associés | Voir `08-TESTS` — E2E ou scripts Node selon domaine |

### `PATCH, DELETE` /api/admin/categories/[id]

| Attribut | Valeur |
|----------|--------|
| Fichier source | `app/api/admin/categories/[id]/route.ts` (59 lignes) |
| Permissions | ADMIN (requireAdmin) |
| Validation Zod détectée | non / partielle |
| Tables Supabase (.from) | categories |
| Modules lib | auth/admin-api · supabase/config · menu/menu-catalog-service |
| Traitement | Voir fichier source — handler App Router Next.js |
| Réponses typiques | JSON ; codes 200/201 succès ; 400 validation ; 401/403 RBAC ; 500 erreur serveur |
| Erreurs | Dépend du handler ; patterns `NextResponse.json({ error })` |
| Tests associés | Voir `08-TESTS` — E2E ou scripts Node selon domaine |

### `POST` /api/admin/categories/reorder

| Attribut | Valeur |
|----------|--------|
| Fichier source | `app/api/admin/categories/reorder/route.ts` (30 lignes) |
| Permissions | ADMIN (requireAdmin) |
| Validation Zod détectée | non / partielle |
| Tables Supabase (.from) | categories |
| Modules lib | auth/admin-api · supabase/config · menu/menu-catalog-service |
| Traitement | Voir fichier source — handler App Router Next.js |
| Réponses typiques | JSON ; codes 200/201 succès ; 400 validation ; 401/403 RBAC ; 500 erreur serveur |
| Erreurs | Dépend du handler ; patterns `NextResponse.json({ error })` |
| Tests associés | Voir `08-TESTS` — E2E ou scripts Node selon domaine |

### `POST` /api/admin/categories

| Attribut | Valeur |
|----------|--------|
| Fichier source | `app/api/admin/categories/route.ts` (64 lignes) |
| Permissions | ADMIN (requireAdmin) |
| Validation Zod détectée | non / partielle |
| Tables Supabase (.from) | categories |
| Modules lib | auth/admin-api · supabase/config · menu/menu-catalog-service · microservices/bff-proxy · microservices/primary-mode |
| Traitement | Voir fichier source — handler App Router Next.js |
| Réponses typiques | JSON ; codes 200/201 succès ; 400 validation ; 401/403 RBAC ; 500 erreur serveur |
| Erreurs | Dépend du handler ; patterns `NextResponse.json({ error })` |
| Tests associés | Voir `08-TESTS` — E2E ou scripts Node selon domaine |

### `GET, PATCH` /api/admin/finance-tax-settings

| Attribut | Valeur |
|----------|--------|
| Fichier source | `app/api/admin/finance-tax-settings/route.ts` (80 lignes) |
| Permissions | ADMIN (requireAdmin) |
| Validation Zod détectée | non / partielle |
| Tables Supabase (.from) | finance_tax_settings |
| Modules lib | auth/admin-api · supabase/config |
| Traitement | Voir fichier source — handler App Router Next.js |
| Réponses typiques | JSON ; codes 200/201 succès ; 400 validation ; 401/403 RBAC ; 500 erreur serveur |
| Erreurs | Dépend du handler ; patterns `NextResponse.json({ error })` |
| Tests associés | Voir `08-TESTS` — E2E ou scripts Node selon domaine |

### `GET` /api/admin/ingredients

| Attribut | Valeur |
|----------|--------|
| Fichier source | `app/api/admin/ingredients/route.ts` (30 lignes) |
| Permissions | ADMIN (requireAdmin) |
| Validation Zod détectée | non / partielle |
| Tables Supabase (.from) | ingredients |
| Modules lib | auth/admin-api · supabase/config |
| Traitement | Voir fichier source — handler App Router Next.js |
| Réponses typiques | JSON ; codes 200/201 succès ; 400 validation ; 401/403 RBAC ; 500 erreur serveur |
| Erreurs | Dépend du handler ; patterns `NextResponse.json({ error })` |
| Tests associés | Voir `08-TESTS` — E2E ou scripts Node selon domaine |

### `GET, PUT` /api/admin/menu-homepage

| Attribut | Valeur |
|----------|--------|
| Fichier source | `app/api/admin/menu-homepage/route.ts` (115 lignes) |
| Permissions | ADMIN (requireAdmin) |
| Validation Zod détectée | non / partielle |
| Tables Supabase (.from) | menu_homepage_sections, products |
| Modules lib | auth/admin-api · supabase/config · menu/menu-homepage-sections · menu/menu-catalog-service |
| Traitement | Voir fichier source — handler App Router Next.js |
| Réponses typiques | JSON ; codes 200/201 succès ; 400 validation ; 401/403 RBAC ; 500 erreur serveur |
| Erreurs | Dépend du handler ; patterns `NextResponse.json({ error })` |
| Tests associés | Voir `08-TESTS` — E2E ou scripts Node selon domaine |

### `GET` /api/admin/mlops-experiment

| Attribut | Valeur |
|----------|--------|
| Fichier source | `app/api/admin/mlops-experiment/route.ts` (32 lignes) |
| Permissions | Public ou contrôle implicite — vérifier source |
| Validation Zod détectée | non / partielle |
| Tables Supabase (.from) | — (requête SQL autre ou indirect) |
| Modules lib | auth/admin-api · mlops/load-artifact |
| Traitement | Voir fichier source — handler App Router Next.js |
| Réponses typiques | JSON ; codes 200/201 succès ; 400 validation ; 401/403 RBAC ; 500 erreur serveur |
| Erreurs | Dépend du handler ; patterns `NextResponse.json({ error })` |
| Tests associés | Voir `08-TESTS` — E2E ou scripts Node selon domaine |

### `PATCH, DELETE` /api/admin/modifiers/[id]

| Attribut | Valeur |
|----------|--------|
| Fichier source | `app/api/admin/modifiers/[id]/route.ts` (46 lignes) |
| Permissions | ADMIN (requireAdmin) |
| Validation Zod détectée | non / partielle |
| Tables Supabase (.from) | product_modifiers |
| Modules lib | auth/admin-api · supabase/config · menu/menu-catalog-service |
| Traitement | Voir fichier source — handler App Router Next.js |
| Réponses typiques | JSON ; codes 200/201 succès ; 400 validation ; 401/403 RBAC ; 500 erreur serveur |
| Erreurs | Dépend du handler ; patterns `NextResponse.json({ error })` |
| Tests associés | Voir `08-TESTS` — E2E ou scripts Node selon domaine |

### `GET, POST` /api/admin/modifiers

| Attribut | Valeur |
|----------|--------|
| Fichier source | `app/api/admin/modifiers/route.ts` (92 lignes) |
| Permissions | ADMIN (requireAdmin) |
| Validation Zod détectée | non / partielle |
| Tables Supabase (.from) | product_modifier_groups, product_modifiers |
| Modules lib | auth/admin-api · supabase/config · menu/menu-catalog-service |
| Traitement | Voir fichier source — handler App Router Next.js |
| Réponses typiques | JSON ; codes 200/201 succès ; 400 validation ; 401/403 RBAC ; 500 erreur serveur |
| Erreurs | Dépend du handler ; patterns `NextResponse.json({ error })` |
| Tests associés | Voir `08-TESTS` — E2E ou scripts Node selon domaine |

### `GET` /api/admin/place-summary

| Attribut | Valeur |
|----------|--------|
| Fichier source | `app/api/admin/place-summary/route.ts` (71 lignes) |
| Permissions | ADMIN (requireAdmin) |
| Validation Zod détectée | non / partielle |
| Tables Supabase (.from) | — (requête SQL autre ou indirect) |
| Modules lib | auth/admin-api · server/env-providers |
| Traitement | Voir fichier source — handler App Router Next.js |
| Réponses typiques | JSON ; codes 200/201 succès ; 400 validation ; 401/403 RBAC ; 500 erreur serveur |
| Erreurs | Dépend du handler ; patterns `NextResponse.json({ error })` |
| Tests associés | Voir `08-TESTS` — E2E ou scripts Node selon domaine |

### `PATCH, DELETE` /api/admin/private-events/[id]/preparation-items/[itemId]

| Attribut | Valeur |
|----------|--------|
| Fichier source | `app/api/admin/private-events/[id]/preparation-items/[itemId]/route.ts` (68 lignes) |
| Permissions | Service role (serveur) |
| Validation Zod détectée | non / partielle |
| Tables Supabase (.from) | event_preparation_items |
| Modules lib | auth/admin-api · supabase/config |
| Traitement | Voir fichier source — handler App Router Next.js |
| Réponses typiques | JSON ; codes 200/201 succès ; 400 validation ; 401/403 RBAC ; 500 erreur serveur |
| Erreurs | Dépend du handler ; patterns `NextResponse.json({ error })` |
| Tests associés | Voir `08-TESTS` — E2E ou scripts Node selon domaine |

### `GET, POST` /api/admin/private-events/[id]/preparation-items

| Attribut | Valeur |
|----------|--------|
| Fichier source | `app/api/admin/private-events/[id]/preparation-items/route.ts` (62 lignes) |
| Permissions | Service role (serveur) |
| Validation Zod détectée | non / partielle |
| Tables Supabase (.from) | event_preparation_items |
| Modules lib | auth/admin-api · supabase/config |
| Traitement | Voir fichier source — handler App Router Next.js |
| Réponses typiques | JSON ; codes 200/201 succès ; 400 validation ; 401/403 RBAC ; 500 erreur serveur |
| Erreurs | Dépend du handler ; patterns `NextResponse.json({ error })` |
| Tests associés | Voir `08-TESTS` — E2E ou scripts Node selon domaine |

### `GET, PATCH` /api/admin/private-events/[id]

| Attribut | Valeur |
|----------|--------|
| Fichier source | `app/api/admin/private-events/[id]/route.ts` (156 lignes) |
| Permissions | Service role (serveur) |
| Validation Zod détectée | non / partielle |
| Tables Supabase (.from) | event_requests, event_preparation_items, private_event_status_history, event_reminder_log |
| Modules lib | auth/admin-api · supabase/config |
| Traitement | Voir fichier source — handler App Router Next.js |
| Réponses typiques | JSON ; codes 200/201 succès ; 400 validation ; 401/403 RBAC ; 500 erreur serveur |
| Erreurs | Dépend du handler ; patterns `NextResponse.json({ error })` |
| Tests associés | Voir `08-TESTS` — E2E ou scripts Node selon domaine |

### `GET` /api/admin/private-events

| Attribut | Valeur |
|----------|--------|
| Fichier source | `app/api/admin/private-events/route.ts` (110 lignes) |
| Permissions | Service role (serveur) |
| Validation Zod détectée | non / partielle |
| Tables Supabase (.from) | event_requests, event_packages |
| Modules lib | auth/admin-api · events/private-event-filters · supabase/config |
| Traitement | Voir fichier source — handler App Router Next.js |
| Réponses typiques | JSON ; codes 200/201 succès ; 400 validation ; 401/403 RBAC ; 500 erreur serveur |
| Erreurs | Dépend du handler ; patterns `NextResponse.json({ error })` |
| Tests associés | Voir `08-TESTS` — E2E ou scripts Node selon domaine |

### `GET` /api/admin/private-events/upcoming

| Attribut | Valeur |
|----------|--------|
| Fichier source | `app/api/admin/private-events/upcoming/route.ts` (58 lignes) |
| Permissions | Service role (serveur) |
| Validation Zod détectée | non / partielle |
| Tables Supabase (.from) | event_requests |
| Modules lib | auth/admin-api · supabase/config |
| Traitement | Voir fichier source — handler App Router Next.js |
| Réponses typiques | JSON ; codes 200/201 succès ; 400 validation ; 401/403 RBAC ; 500 erreur serveur |
| Erreurs | Dépend du handler ; patterns `NextResponse.json({ error })` |
| Tests associés | Voir `08-TESTS` — E2E ou scripts Node selon domaine |

### `PUT` /api/admin/product-ingredients/[productId]

| Attribut | Valeur |
|----------|--------|
| Fichier source | `app/api/admin/product-ingredients/[productId]/route.ts` (44 lignes) |
| Permissions | ADMIN (requireAdmin) |
| Validation Zod détectée | non / partielle |
| Tables Supabase (.from) | product_ingredients |
| Modules lib | auth/admin-api · supabase/config · menu/menu-catalog-service |
| Traitement | Voir fichier source — handler App Router Next.js |
| Réponses typiques | JSON ; codes 200/201 succès ; 400 validation ; 401/403 RBAC ; 500 erreur serveur |
| Erreurs | Dépend du handler ; patterns `NextResponse.json({ error })` |
| Tests associés | Voir `08-TESTS` — E2E ou scripts Node selon domaine |

### `GET, PUT` /api/admin/product-recommendations/[productId]

| Attribut | Valeur |
|----------|--------|
| Fichier source | `app/api/admin/product-recommendations/[productId]/route.ts` (60 lignes) |
| Permissions | ADMIN (requireAdmin) |
| Validation Zod détectée | non / partielle |
| Tables Supabase (.from) | product_recommendations |
| Modules lib | auth/admin-api · supabase/config · menu/menu-catalog-service |
| Traitement | Voir fichier source — handler App Router Next.js |
| Réponses typiques | JSON ; codes 200/201 succès ; 400 validation ; 401/403 RBAC ; 500 erreur serveur |
| Erreurs | Dépend du handler ; patterns `NextResponse.json({ error })` |
| Tests associés | Voir `08-TESTS` — E2E ou scripts Node selon domaine |

### `POST` /api/admin/products/[id]/duplicate

| Attribut | Valeur |
|----------|--------|
| Fichier source | `app/api/admin/products/[id]/duplicate/route.ts` (90 lignes) |
| Permissions | ADMIN (requireAdmin) |
| Validation Zod détectée | non / partielle |
| Tables Supabase (.from) | products, product_modifier_groups, product_variant_groups, product_recommendations, product_modifiers, product_variants |
| Modules lib | auth/admin-api · supabase/config · menu/menu-catalog-service |
| Traitement | Voir fichier source — handler App Router Next.js |
| Réponses typiques | JSON ; codes 200/201 succès ; 400 validation ; 401/403 RBAC ; 500 erreur serveur |
| Erreurs | Dépend du handler ; patterns `NextResponse.json({ error })` |
| Tests associés | Voir `08-TESTS` — E2E ou scripts Node selon domaine |

### `PATCH, DELETE` /api/admin/products/[id]

| Attribut | Valeur |
|----------|--------|
| Fichier source | `app/api/admin/products/[id]/route.ts` (128 lignes) |
| Permissions | ADMIN (requireAdmin) |
| Validation Zod détectée | non / partielle |
| Tables Supabase (.from) | products |
| Modules lib | auth/admin-api · supabase/config · caisse/audit · menu/product-attributes · menu/menu-catalog-service |
| Traitement | Voir fichier source — handler App Router Next.js |
| Réponses typiques | JSON ; codes 200/201 succès ; 400 validation ; 401/403 RBAC ; 500 erreur serveur |
| Erreurs | Dépend du handler ; patterns `NextResponse.json({ error })` |
| Tests associés | Voir `08-TESTS` — E2E ou scripts Node selon domaine |

### `POST` /api/admin/products/reorder

| Attribut | Valeur |
|----------|--------|
| Fichier source | `app/api/admin/products/reorder/route.ts` (31 lignes) |
| Permissions | ADMIN (requireAdmin) |
| Validation Zod détectée | non / partielle |
| Tables Supabase (.from) | products |
| Modules lib | auth/admin-api · supabase/config · menu/menu-catalog-service |
| Traitement | Voir fichier source — handler App Router Next.js |
| Réponses typiques | JSON ; codes 200/201 succès ; 400 validation ; 401/403 RBAC ; 500 erreur serveur |
| Erreurs | Dépend du handler ; patterns `NextResponse.json({ error })` |
| Tests associés | Voir `08-TESTS` — E2E ou scripts Node selon domaine |

### `POST` /api/admin/products

| Attribut | Valeur |
|----------|--------|
| Fichier source | `app/api/admin/products/route.ts` (69 lignes) |
| Permissions | ADMIN (requireAdmin) |
| Validation Zod détectée | non / partielle |
| Tables Supabase (.from) | products |
| Modules lib | auth/admin-api · supabase/config · menu/product-attributes · menu/menu-catalog-service |
| Traitement | Voir fichier source — handler App Router Next.js |
| Réponses typiques | JSON ; codes 200/201 succès ; 400 validation ; 401/403 RBAC ; 500 erreur serveur |
| Erreurs | Dépend du handler ; patterns `NextResponse.json({ error })` |
| Tests associés | Voir `08-TESTS` — E2E ou scripts Node selon domaine |

### `POST` /api/admin/products/upload-image

| Attribut | Valeur |
|----------|--------|
| Fichier source | `app/api/admin/products/upload-image/route.ts` (63 lignes) |
| Permissions | ADMIN (requireAdmin) |
| Validation Zod détectée | non / partielle |
| Tables Supabase (.from) | — (requête SQL autre ou indirect) |
| Modules lib | auth/admin-api · supabase/config · server/admin-public-image-upload · security/hardening |
| Traitement | Voir fichier source — handler App Router Next.js |
| Réponses typiques | JSON ; codes 200/201 succès ; 400 validation ; 401/403 RBAC ; 500 erreur serveur |
| Erreurs | Dépend du handler ; patterns `NextResponse.json({ error })` |
| Tests associés | Voir `08-TESTS` — E2E ou scripts Node selon domaine |

### `POST` /api/admin/promotional-offers/[id]/duplicate

| Attribut | Valeur |
|----------|--------|
| Fichier source | `app/api/admin/promotional-offers/[id]/duplicate/route.ts` (55 lignes) |
| Permissions | ADMIN (requireAdmin) |
| Validation Zod détectée | non / partielle |
| Tables Supabase (.from) | promotional_offers |
| Modules lib | auth/admin-api · supabase/config |
| Traitement | Voir fichier source — handler App Router Next.js |
| Réponses typiques | JSON ; codes 200/201 succès ; 400 validation ; 401/403 RBAC ; 500 erreur serveur |
| Erreurs | Dépend du handler ; patterns `NextResponse.json({ error })` |
| Tests associés | Voir `08-TESTS` — E2E ou scripts Node selon domaine |

### `PATCH, DELETE` /api/admin/promotional-offers/[id]

| Attribut | Valeur |
|----------|--------|
| Fichier source | `app/api/admin/promotional-offers/[id]/route.ts` (57 lignes) |
| Permissions | ADMIN (requireAdmin) |
| Validation Zod détectée | non / partielle |
| Tables Supabase (.from) | promotional_offers |
| Modules lib | auth/admin-api · supabase/config · promotions/admin-payload |
| Traitement | Voir fichier source — handler App Router Next.js |
| Réponses typiques | JSON ; codes 200/201 succès ; 400 validation ; 401/403 RBAC ; 500 erreur serveur |
| Erreurs | Dépend du handler ; patterns `NextResponse.json({ error })` |
| Tests associés | Voir `08-TESTS` — E2E ou scripts Node selon domaine |

### `GET, POST` /api/admin/promotional-offers

| Attribut | Valeur |
|----------|--------|
| Fichier source | `app/api/admin/promotional-offers/route.ts` (106 lignes) |
| Permissions | ADMIN (requireAdmin) |
| Validation Zod détectée | non / partielle |
| Tables Supabase (.from) | promotional_offers |
| Modules lib | auth/admin-api · supabase/config |
| Traitement | Voir fichier source — handler App Router Next.js |
| Réponses typiques | JSON ; codes 200/201 succès ; 400 validation ; 401/403 RBAC ; 500 erreur serveur |
| Erreurs | Dépend du handler ; patterns `NextResponse.json({ error })` |
| Tests associés | Voir `08-TESTS` — E2E ou scripts Node selon domaine |

### `GET` /api/admin/promotions-analytics

| Attribut | Valeur |
|----------|--------|
| Fichier source | `app/api/admin/promotions-analytics/route.ts` (102 lignes) |
| Permissions | Service role (serveur) |
| Validation Zod détectée | non / partielle |
| Tables Supabase (.from) | invoice_offer_redemptions, promotional_offers |
| Modules lib | auth/admin-api · supabase/config |
| Traitement | Voir fichier source — handler App Router Next.js |
| Réponses typiques | JSON ; codes 200/201 succès ; 400 validation ; 401/403 RBAC ; 500 erreur serveur |
| Erreurs | Dépend du handler ; patterns `NextResponse.json({ error })` |
| Tests associés | Voir `08-TESTS` — E2E ou scripts Node selon domaine |

### `GET, POST` /api/admin/purchases/notifications

| Attribut | Valeur |
|----------|--------|
| Fichier source | `app/api/admin/purchases/notifications/route.ts` (121 lignes) |
| Permissions | Service role (serveur) |
| Validation Zod détectée | non / partielle |
| Tables Supabase (.from) | v_purchase_recommendations, purchase_notification_seen |
| Modules lib | auth/admin-api · supabase/config · purchases/rules · purchases/types |
| Traitement | Voir fichier source — handler App Router Next.js |
| Réponses typiques | JSON ; codes 200/201 succès ; 400 validation ; 401/403 RBAC ; 500 erreur serveur |
| Erreurs | Dépend du handler ; patterns `NextResponse.json({ error })` |
| Tests associés | Voir `08-TESTS` — E2E ou scripts Node selon domaine |

### `PATCH, DELETE` /api/admin/purchases/recommendations/[id]

| Attribut | Valeur |
|----------|--------|
| Fichier source | `app/api/admin/purchases/recommendations/[id]/route.ts` (327 lignes) |
| Permissions | ADMIN (requireAdmin) |
| Validation Zod détectée | non / partielle |
| Tables Supabase (.from) | reorder_requests, stock_movements, ingredients, expenses, purchase_recommendation_log |
| Modules lib | auth/admin-api · supabase/config · caisse/audit · purchases/types |
| Traitement | Voir fichier source — handler App Router Next.js |
| Réponses typiques | JSON ; codes 200/201 succès ; 400 validation ; 401/403 RBAC ; 500 erreur serveur |
| Erreurs | Dépend du handler ; patterns `NextResponse.json({ error })` |
| Tests associés | Voir `08-TESTS` — E2E ou scripts Node selon domaine |

### `POST` /api/admin/purchases/recommendations/generate

| Attribut | Valeur |
|----------|--------|
| Fichier source | `app/api/admin/purchases/recommendations/generate/route.ts` (175 lignes) |
| Permissions | ADMIN (requireAdmin) |
| Validation Zod détectée | non / partielle |
| Tables Supabase (.from) | ingredients, stock_movements, reorder_requests, purchase_recommendation_log |
| Modules lib | auth/admin-api · supabase/config · caisse/audit · purchases/rules |
| Traitement | Voir fichier source — handler App Router Next.js |
| Réponses typiques | JSON ; codes 200/201 succès ; 400 validation ; 401/403 RBAC ; 500 erreur serveur |
| Erreurs | Dépend du handler ; patterns `NextResponse.json({ error })` |
| Tests associés | Voir `08-TESTS` — E2E ou scripts Node selon domaine |

### `GET, POST` /api/admin/purchases/recommendations

| Attribut | Valeur |
|----------|--------|
| Fichier source | `app/api/admin/purchases/recommendations/route.ts` (208 lignes) |
| Permissions | ADMIN (requireAdmin) |
| Validation Zod détectée | non / partielle |
| Tables Supabase (.from) | v_purchase_recommendations, reorder_requests, purchase_recommendation_log |
| Modules lib | auth/admin-api · supabase/config · caisse/audit · purchases/types |
| Traitement | Voir fichier source — handler App Router Next.js |
| Réponses typiques | JSON ; codes 200/201 succès ; 400 validation ; 401/403 RBAC ; 500 erreur serveur |
| Erreurs | Dépend du handler ; patterns `NextResponse.json({ error })` |
| Tests associés | Voir `08-TESTS` — E2E ou scripts Node selon domaine |

### `GET` /api/admin/purchases/reports

| Attribut | Valeur |
|----------|--------|
| Fichier source | `app/api/admin/purchases/reports/route.ts` (99 lignes) |
| Permissions | ADMIN (requireAdmin) |
| Validation Zod détectée | non / partielle |
| Tables Supabase (.from) | v_purchase_recommendations |
| Modules lib | auth/admin-api · supabase/config · purchases/types |
| Traitement | Voir fichier source — handler App Router Next.js |
| Réponses typiques | JSON ; codes 200/201 succès ; 400 validation ; 401/403 RBAC ; 500 erreur serveur |
| Erreurs | Dépend du handler ; patterns `NextResponse.json({ error })` |
| Tests associés | Voir `08-TESTS` — E2E ou scripts Node selon domaine |

### `GET` /api/admin/reports-data

| Attribut | Valeur |
|----------|--------|
| Fichier source | `app/api/admin/reports-data/route.ts` (499 lignes) |
| Permissions | ADMIN (requireAdmin) |
| Validation Zod détectée | non / partielle |
| Tables Supabase (.from) | payments, invoices, invoice_items, invoice_offer_redemptions, expenses, stock_movements, cash_register_movements, orders, users, products, v_low_stock |
| Modules lib | auth/admin-api · supabase/config · insights/ops-rules |
| Traitement | Voir fichier source — handler App Router Next.js |
| Réponses typiques | JSON ; codes 200/201 succès ; 400 validation ; 401/403 RBAC ; 500 erreur serveur |
| Erreurs | Dépend du handler ; patterns `NextResponse.json({ error })` |
| Tests associés | Voir `08-TESTS` — E2E ou scripts Node selon domaine |

### `PATCH, DELETE` /api/admin/restaurant-tables/[id]

| Attribut | Valeur |
|----------|--------|
| Fichier source | `app/api/admin/restaurant-tables/[id]/route.ts` (175 lignes) |
| Permissions | Service role (serveur) |
| Validation Zod détectée | oui |
| Tables Supabase (.from) | restaurant_tables |
| Modules lib | auth/admin-api · supabase/config · admin/restaurant-tables |
| Traitement | Voir fichier source — handler App Router Next.js |
| Réponses typiques | JSON ; codes 200/201 succès ; 400 validation ; 401/403 RBAC ; 500 erreur serveur |
| Erreurs | Dépend du handler ; patterns `NextResponse.json({ error })` |
| Tests associés | Voir `08-TESTS` — E2E ou scripts Node selon domaine |

### `GET, POST` /api/admin/restaurant-tables

| Attribut | Valeur |
|----------|--------|
| Fichier source | `app/api/admin/restaurant-tables/route.ts` (179 lignes) |
| Permissions | Service role (serveur) |
| Validation Zod détectée | oui |
| Tables Supabase (.from) | restaurant_tables |
| Modules lib | auth/admin-api · supabase/config · admin/restaurant-tables · site/public-url |
| Traitement | Voir fichier source — handler App Router Next.js |
| Réponses typiques | JSON ; codes 200/201 succès ; 400 validation ; 401/403 RBAC ; 500 erreur serveur |
| Erreurs | Dépend du handler ; patterns `NextResponse.json({ error })` |
| Tests associés | Voir `08-TESTS` — E2E ou scripts Node selon domaine |

### `GET, POST` /api/admin/staff

| Attribut | Valeur |
|----------|--------|
| Fichier source | `app/api/admin/staff/route.ts` (321 lignes) |
| Permissions | ADMIN (requireAdmin) |
| Validation Zod détectée | non / partielle |
| Tables Supabase (.from) | user_roles, staff, users |
| Modules lib | supabase/server · auth/admin-api |
| Traitement | Voir fichier source — handler App Router Next.js |
| Réponses typiques | JSON ; codes 200/201 succès ; 400 validation ; 401/403 RBAC ; 500 erreur serveur |
| Erreurs | Dépend du handler ; patterns `NextResponse.json({ error })` |
| Tests associés | Voir `08-TESTS` — E2E ou scripts Node selon domaine |

### `GET, PATCH, DELETE` /api/admin/supplier-invoices/[id]

| Attribut | Valeur |
|----------|--------|
| Fichier source | `app/api/admin/supplier-invoices/[id]/route.ts` (174 lignes) |
| Permissions | ADMIN (requireAdmin) |
| Validation Zod détectée | non / partielle |
| Tables Supabase (.from) | supplier_invoices, ingredients, supplier_invoice_items |
| Modules lib | auth/admin-api · supabase/config · supplier-invoices/match · supplier-invoices/types |
| Traitement | Voir fichier source — handler App Router Next.js |
| Réponses typiques | JSON ; codes 200/201 succès ; 400 validation ; 401/403 RBAC ; 500 erreur serveur |
| Erreurs | Dépend du handler ; patterns `NextResponse.json({ error })` |
| Tests associés | Voir `08-TESTS` — E2E ou scripts Node selon domaine |

### `POST` /api/admin/supplier-invoices/[id]/upload

| Attribut | Valeur |
|----------|--------|
| Fichier source | `app/api/admin/supplier-invoices/[id]/upload/route.ts` (161 lignes) |
| Permissions | ADMIN (requireAdmin) |
| Validation Zod détectée | non / partielle |
| Tables Supabase (.from) | supplier_invoices, ingredients, supplier_invoice_items |
| Modules lib | auth/admin-api · supabase/config · supplier-invoices/extract · supplier-invoices/match · supplier-invoices/types |
| Traitement | Voir fichier source — handler App Router Next.js |
| Réponses typiques | JSON ; codes 200/201 succès ; 400 validation ; 401/403 RBAC ; 500 erreur serveur |
| Erreurs | Dépend du handler ; patterns `NextResponse.json({ error })` |
| Tests associés | Voir `08-TESTS` — E2E ou scripts Node selon domaine |

### `POST` /api/admin/supplier-invoices/[id]/validate

| Attribut | Valeur |
|----------|--------|
| Fichier source | `app/api/admin/supplier-invoices/[id]/validate/route.ts` (279 lignes) |
| Permissions | ADMIN (requireAdmin) |
| Validation Zod détectée | non / partielle |
| Tables Supabase (.from) | supplier_invoices, ingredients, expense_categories, stock_movements, expenses, supplier_invoice_items, suppliers |
| Modules lib | auth/admin-api · supabase/config · supplier-invoices/types |
| Traitement | Voir fichier source — handler App Router Next.js |
| Réponses typiques | JSON ; codes 200/201 succès ; 400 validation ; 401/403 RBAC ; 500 erreur serveur |
| Erreurs | Dépend du handler ; patterns `NextResponse.json({ error })` |
| Tests associés | Voir `08-TESTS` — E2E ou scripts Node selon domaine |

### `GET, POST` /api/admin/supplier-invoices

| Attribut | Valeur |
|----------|--------|
| Fichier source | `app/api/admin/supplier-invoices/route.ts` (153 lignes) |
| Permissions | ADMIN (requireAdmin) |
| Validation Zod détectée | non / partielle |
| Tables Supabase (.from) | supplier_invoices, suppliers, supplier_invoice_items |
| Modules lib | auth/admin-api · supabase/config · supplier-invoices/types |
| Traitement | Voir fichier source — handler App Router Next.js |
| Réponses typiques | JSON ; codes 200/201 succès ; 400 validation ; 401/403 RBAC ; 500 erreur serveur |
| Erreurs | Dépend du handler ; patterns `NextResponse.json({ error })` |
| Tests associés | Voir `08-TESTS` — E2E ou scripts Node selon domaine |

### `GET` /api/admin/supplier-stats

| Attribut | Valeur |
|----------|--------|
| Fichier source | `app/api/admin/supplier-stats/route.ts` (62 lignes) |
| Permissions | ADMIN (requireAdmin) |
| Validation Zod détectée | non / partielle |
| Tables Supabase (.from) | supplier_invoices |
| Modules lib | auth/admin-api · supabase/config |
| Traitement | Voir fichier source — handler App Router Next.js |
| Réponses typiques | JSON ; codes 200/201 succès ; 400 validation ; 401/403 RBAC ; 500 erreur serveur |
| Erreurs | Dépend du handler ; patterns `NextResponse.json({ error })` |
| Tests associés | Voir `08-TESTS` — E2E ou scripts Node selon domaine |

### `POST` /api/admin/upload-image

| Attribut | Valeur |
|----------|--------|
| Fichier source | `app/api/admin/upload-image/route.ts` (69 lignes) |
| Permissions | ADMIN (requireAdmin) |
| Validation Zod détectée | non / partielle |
| Tables Supabase (.from) | — (requête SQL autre ou indirect) |
| Modules lib | auth/admin-api · supabase/config · admin/image-upload-scope · server/admin-public-image-upload · security/hardening |
| Traitement | Voir fichier source — handler App Router Next.js |
| Réponses typiques | JSON ; codes 200/201 succès ; 400 validation ; 401/403 RBAC ; 500 erreur serveur |
| Erreurs | Dépend du handler ; patterns `NextResponse.json({ error })` |
| Tests associés | Voir `08-TESTS` — E2E ou scripts Node selon domaine |

### `PATCH, DELETE` /api/admin/users/[id]

| Attribut | Valeur |
|----------|--------|
| Fichier source | `app/api/admin/users/[id]/route.ts` (137 lignes) |
| Permissions | ADMIN (requireAdmin) |
| Validation Zod détectée | non / partielle |
| Tables Supabase (.from) | — (requête SQL autre ou indirect) |
| Modules lib | auth/admin-api · auth/roles |
| Traitement | Voir fichier source — handler App Router Next.js |
| Réponses typiques | JSON ; codes 200/201 succès ; 400 validation ; 401/403 RBAC ; 500 erreur serveur |
| Erreurs | Dépend du handler ; patterns `NextResponse.json({ error })` |
| Tests associés | Voir `08-TESTS` — E2E ou scripts Node selon domaine |

### `GET, POST` /api/admin/users

| Attribut | Valeur |
|----------|--------|
| Fichier source | `app/api/admin/users/route.ts` (101 lignes) |
| Permissions | ADMIN (requireAdmin) |
| Validation Zod détectée | non / partielle |
| Tables Supabase (.from) | — (requête SQL autre ou indirect) |
| Modules lib | auth/admin-api · auth/roles |
| Traitement | Voir fichier source — handler App Router Next.js |
| Réponses typiques | JSON ; codes 200/201 succès ; 400 validation ; 401/403 RBAC ; 500 erreur serveur |
| Erreurs | Dépend du handler ; patterns `NextResponse.json({ error })` |
| Tests associés | Voir `08-TESTS` — E2E ou scripts Node selon domaine |

### `PATCH, DELETE` /api/admin/variants/[id]

| Attribut | Valeur |
|----------|--------|
| Fichier source | `app/api/admin/variants/[id]/route.ts` (46 lignes) |
| Permissions | ADMIN (requireAdmin) |
| Validation Zod détectée | non / partielle |
| Tables Supabase (.from) | product_variants |
| Modules lib | auth/admin-api · supabase/config · menu/menu-catalog-service |
| Traitement | Voir fichier source — handler App Router Next.js |
| Réponses typiques | JSON ; codes 200/201 succès ; 400 validation ; 401/403 RBAC ; 500 erreur serveur |
| Erreurs | Dépend du handler ; patterns `NextResponse.json({ error })` |
| Tests associés | Voir `08-TESTS` — E2E ou scripts Node selon domaine |

### `GET, POST` /api/admin/variants

| Attribut | Valeur |
|----------|--------|
| Fichier source | `app/api/admin/variants/route.ts` (89 lignes) |
| Permissions | ADMIN (requireAdmin) |
| Validation Zod détectée | non / partielle |
| Tables Supabase (.from) | product_variant_groups, product_variants |
| Modules lib | auth/admin-api · supabase/config · menu/menu-catalog-service |
| Traitement | Voir fichier source — handler App Router Next.js |
| Réponses typiques | JSON ; codes 200/201 succès ; 400 validation ; 401/403 RBAC ; 500 erreur serveur |
| Erreurs | Dépend du handler ; patterns `NextResponse.json({ error })` |
| Tests associés | Voir `08-TESTS` — E2E ou scripts Node selon domaine |

### `GET` /api/menu/health

| Attribut | Valeur |
|----------|--------|
| Fichier source | `app/api/menu/health/route.ts` (38 lignes) |
| Permissions | Public ou contrôle implicite — vérifier source |
| Validation Zod détectée | non / partielle |
| Tables Supabase (.from) | — (requête SQL autre ou indirect) |
| Modules lib | supabase/server · supabase/config · menu/menu-catalog-service · microservices/gateway |
| Traitement | Voir fichier source — handler App Router Next.js |
| Réponses typiques | JSON ; codes 200/201 succès ; 400 validation ; 401/403 RBAC ; 500 erreur serveur |
| Erreurs | Dépend du handler ; patterns `NextResponse.json({ error })` |
| Tests associés | Voir `08-TESTS` — E2E ou scripts Node selon domaine |

### `GET` /api/menu

| Attribut | Valeur |
|----------|--------|
| Fichier source | `app/api/menu/route.ts` (702 lignes) |
| Permissions | Service role (serveur) |
| Validation Zod détectée | non / partielle |
| Tables Supabase (.from) | product_recommendations, product_modifier_groups, product_modifiers, product_variant_groups, product_variants, order_items, station_availability |
| Modules lib | supabase/server · auth/admin-api · supabase/config · menu/availability · menu/build-pairs · menu/menu-constants · i18n/config · server/translation-service · menu/menu-i18n · menu/digital-menu-product · menu/filter-menu-client · menu/menu-order |
| Traitement | Voir fichier source — handler App Router Next.js |
| Réponses typiques | JSON ; codes 200/201 succès ; 400 validation ; 401/403 RBAC ; 500 erreur serveur |
| Erreurs | Dépend du handler ; patterns `NextResponse.json({ error })` |
| Tests associés | Voir `08-TESTS` — E2E ou scripts Node selon domaine |

### `GET, PATCH, DELETE` /api/products/[id]

| Attribut | Valeur |
|----------|--------|
| Fichier source | `app/api/products/[id]/route.ts` (81 lignes) |
| Permissions | ADMIN (requireAdmin) |
| Validation Zod détectée | non / partielle |
| Tables Supabase (.from) | products |
| Modules lib | supabase/server · menu/menu-visibility · menu/menu-catalog-service · auth/admin-api |
| Traitement | Voir fichier source — handler App Router Next.js |
| Réponses typiques | JSON ; codes 200/201 succès ; 400 validation ; 401/403 RBAC ; 500 erreur serveur |
| Erreurs | Dépend du handler ; patterns `NextResponse.json({ error })` |
| Tests associés | Voir `08-TESTS` — E2E ou scripts Node selon domaine |

### `GET, POST` /api/products

| Attribut | Valeur |
|----------|--------|
| Fichier source | `app/api/products/route.ts` (127 lignes) |
| Permissions | ADMIN (requireAdmin) |
| Validation Zod détectée | non / partielle |
| Tables Supabase (.from) | products |
| Modules lib | supabase/server · menu/menu-order · menu/menu-catalog-service · auth/admin-api |
| Traitement | Voir fichier source — handler App Router Next.js |
| Réponses typiques | JSON ; codes 200/201 succès ; 400 validation ; 401/403 RBAC ; 500 erreur serveur |
| Erreurs | Dépend du handler ; patterns `NextResponse.json({ error })` |
| Tests associés | Voir `08-TESTS` — E2E ou scripts Node selon domaine |

