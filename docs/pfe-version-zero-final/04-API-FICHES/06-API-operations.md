# API — domaine : operations

### `GET, PATCH` /api/orders/[id]

| Attribut | Valeur |
|----------|--------|
| Fichier source | `app/api/orders/[id]/route.ts` (91 lignes) |
| Permissions | Service role (serveur) |
| Validation Zod détectée | non / partielle |
| Tables Supabase (.from) | orders |
| Modules lib | auth/admin-api · supabase/config · orders/guest-tracking |
| Traitement | Voir fichier source — handler App Router Next.js |
| Réponses typiques | JSON ; codes 200/201 succès ; 400 validation ; 401/403 RBAC ; 500 erreur serveur |
| Erreurs | Dépend du handler ; patterns `NextResponse.json({ error })` |
| Tests associés | Voir `08-TESTS` — E2E ou scripts Node selon domaine |

### `GET` /api/orders/live

| Attribut | Valeur |
|----------|--------|
| Fichier source | `app/api/orders/live/route.ts` (76 lignes) |
| Permissions | Service role (serveur) |
| Validation Zod détectée | non / partielle |
| Tables Supabase (.from) | orders, order_items |
| Modules lib | auth/admin-api · supabase/config · orders/live-order-mapper · orders/order-item-fields |
| Traitement | Voir fichier source — handler App Router Next.js |
| Réponses typiques | JSON ; codes 200/201 succès ; 400 validation ; 401/403 RBAC ; 500 erreur serveur |
| Erreurs | Dépend du handler ; patterns `NextResponse.json({ error })` |
| Tests associés | Voir `08-TESTS` — E2E ou scripts Node selon domaine |

### `POST` /api/orders/qr

| Attribut | Valeur |
|----------|--------|
| Fichier source | `app/api/orders/qr/route.ts` (163 lignes) |
| Permissions | Service role (serveur) |
| Validation Zod détectée | non / partielle |
| Tables Supabase (.from) | — (requête SQL autre ou indirect) |
| Modules lib | auth/admin-api · supabase/config · restaurant/resolve-table · orders/create-table-order · orders/customer-display · microservices/order-gateway |
| Traitement | Voir fichier source — handler App Router Next.js |
| Réponses typiques | JSON ; codes 200/201 succès ; 400 validation ; 401/403 RBAC ; 500 erreur serveur |
| Erreurs | Dépend du handler ; patterns `NextResponse.json({ error })` |
| Tests associés | Voir `08-TESTS` — E2E ou scripts Node selon domaine |

### `GET, POST` /api/orders

| Attribut | Valeur |
|----------|--------|
| Fichier source | `app/api/orders/route.ts` (115 lignes) |
| Permissions | Public ou contrôle implicite — vérifier source |
| Validation Zod détectée | non / partielle |
| Tables Supabase (.from) | orders, order_items |
| Modules lib | supabase/server · stock/validate-order |
| Traitement | Voir fichier source — handler App Router Next.js |
| Réponses typiques | JSON ; codes 200/201 succès ; 400 validation ; 401/403 RBAC ; 500 erreur serveur |
| Erreurs | Dépend du handler ; patterns `NextResponse.json({ error })` |
| Tests associés | Voir `08-TESTS` — E2E ou scripts Node selon domaine |

### `POST` /api/orders/server

| Attribut | Valeur |
|----------|--------|
| Fichier source | `app/api/orders/server/route.ts` (117 lignes) |
| Permissions | Service role (serveur) |
| Validation Zod détectée | non / partielle |
| Tables Supabase (.from) | — (requête SQL autre ou indirect) |
| Modules lib | auth/admin-api · supabase/config · restaurant/resolve-table · orders/create-table-order |
| Traitement | Voir fichier source — handler App Router Next.js |
| Réponses typiques | JSON ; codes 200/201 succès ; 400 validation ; 401/403 RBAC ; 500 erreur serveur |
| Erreurs | Dépend du handler ; patterns `NextResponse.json({ error })` |
| Tests associés | Voir `08-TESTS` — E2E ou scripts Node selon domaine |

### `POST` /api/orders/walk-in

| Attribut | Valeur |
|----------|--------|
| Fichier source | `app/api/orders/walk-in/route.ts` (114 lignes) |
| Permissions | Service role (serveur) |
| Validation Zod détectée | non / partielle |
| Tables Supabase (.from) | — (requête SQL autre ou indirect) |
| Modules lib | auth/admin-api · supabase/config · orders/create-walk-in-order |
| Traitement | Voir fichier source — handler App Router Next.js |
| Réponses typiques | JSON ; codes 200/201 succès ; 400 validation ; 401/403 RBAC ; 500 erreur serveur |
| Erreurs | Dépend du handler ; patterns `NextResponse.json({ error })` |
| Tests associés | Voir `08-TESTS` — E2E ou scripts Node selon domaine |

### `POST` /api/stations/[station]/refuse-bulk

| Attribut | Valeur |
|----------|--------|
| Fichier source | `app/api/stations/[station]/refuse-bulk/route.ts` (244 lignes) |
| Permissions | Service role (serveur) |
| Validation Zod détectée | non / partielle |
| Tables Supabase (.from) | order_items, order_item_refusals |
| Modules lib | auth/admin-api · supabase/config · caisse/audit · caisse/sync-order-invoice · stations/config · stations/refusal-reasons · auth/roles |
| Traitement | Voir fichier source — handler App Router Next.js |
| Réponses typiques | JSON ; codes 200/201 succès ; 400 validation ; 401/403 RBAC ; 500 erreur serveur |
| Erreurs | Dépend du handler ; patterns `NextResponse.json({ error })` |
| Tests associés | Voir `08-TESTS` — E2E ou scripts Node selon domaine |

### `GET` /api/stations/[station]

| Attribut | Valeur |
|----------|--------|
| Fichier source | `app/api/stations/[station]/route.ts` (87 lignes) |
| Permissions | Public ou contrôle implicite — vérifier source |
| Validation Zod détectée | non / partielle |
| Tables Supabase (.from) | v_station_queue, v_station_stats |
| Modules lib | supabase/server · stations/config |
| Traitement | Voir fichier source — handler App Router Next.js |
| Réponses typiques | JSON ; codes 200/201 succès ; 400 validation ; 401/403 RBAC ; 500 erreur serveur |
| Erreurs | Dépend du handler ; patterns `NextResponse.json({ error })` |
| Tests associés | Voir `08-TESTS` — E2E ou scripts Node selon domaine |

### `GET, PATCH` /api/stations/availability/[station]

| Attribut | Valeur |
|----------|--------|
| Fichier source | `app/api/stations/availability/[station]/route.ts` (250 lignes) |
| Permissions | Service role (serveur) |
| Validation Zod détectée | non / partielle |
| Tables Supabase (.from) | station_availability |
| Modules lib | auth/admin-api · supabase/config · caisse/audit · stations/config · stations/availability · auth/roles |
| Traitement | Voir fichier source — handler App Router Next.js |
| Réponses typiques | JSON ; codes 200/201 succès ; 400 validation ; 401/403 RBAC ; 500 erreur serveur |
| Erreurs | Dépend du handler ; patterns `NextResponse.json({ error })` |
| Tests associés | Voir `08-TESTS` — E2E ou scripts Node selon domaine |

### `GET` /api/stations/availability

| Attribut | Valeur |
|----------|--------|
| Fichier source | `app/api/stations/availability/route.ts` (121 lignes) |
| Permissions | Public ou contrôle implicite — vérifier source |
| Validation Zod détectée | non / partielle |
| Tables Supabase (.from) | station_availability |
| Modules lib | supabase/server · supabase/config · stations/config · stations/availability |
| Traitement | Voir fichier source — handler App Router Next.js |
| Réponses typiques | JSON ; codes 200/201 succès ; 400 validation ; 401/403 RBAC ; 500 erreur serveur |
| Erreurs | Dépend du handler ; patterns `NextResponse.json({ error })` |
| Tests associés | Voir `08-TESTS` — E2E ou scripts Node selon domaine |

### `POST` /api/stations/items/[id]/accept

| Attribut | Valeur |
|----------|--------|
| Fichier source | `app/api/stations/items/[id]/accept/route.ts` (127 lignes) |
| Permissions | Service role (serveur) |
| Validation Zod détectée | non / partielle |
| Tables Supabase (.from) | order_items |
| Modules lib | auth/admin-api · supabase/config · caisse/audit · caisse/sync-order-invoice · orders/order-item-fields · stations/config · auth/roles |
| Traitement | Voir fichier source — handler App Router Next.js |
| Réponses typiques | JSON ; codes 200/201 succès ; 400 validation ; 401/403 RBAC ; 500 erreur serveur |
| Erreurs | Dépend du handler ; patterns `NextResponse.json({ error })` |
| Tests associés | Voir `08-TESTS` — E2E ou scripts Node selon domaine |

### `PATCH` /api/stations/items/[id]/advance

| Attribut | Valeur |
|----------|--------|
| Fichier source | `app/api/stations/items/[id]/advance/route.ts` (113 lignes) |
| Permissions | Service role (serveur) |
| Validation Zod détectée | non / partielle |
| Tables Supabase (.from) | order_items |
| Modules lib | auth/admin-api · supabase/config · caisse/audit · caisse/sync-order-invoice · orders/order-item-fields · stations/config · auth/roles |
| Traitement | Voir fichier source — handler App Router Next.js |
| Réponses typiques | JSON ; codes 200/201 succès ; 400 validation ; 401/403 RBAC ; 500 erreur serveur |
| Erreurs | Dépend du handler ; patterns `NextResponse.json({ error })` |
| Tests associés | Voir `08-TESTS` — E2E ou scripts Node selon domaine |

### `POST` /api/stations/items/[id]/refuse

| Attribut | Valeur |
|----------|--------|
| Fichier source | `app/api/stations/items/[id]/refuse/route.ts` (187 lignes) |
| Permissions | Service role (serveur) |
| Validation Zod détectée | non / partielle |
| Tables Supabase (.from) | order_items, order_item_refusals |
| Modules lib | auth/admin-api · supabase/config · caisse/audit · caisse/sync-order-invoice · stations/refusal-reasons · orders/order-item-fields · stations/config · auth/roles |
| Traitement | Voir fichier source — handler App Router Next.js |
| Réponses typiques | JSON ; codes 200/201 succès ; 400 validation ; 401/403 RBAC ; 500 erreur serveur |
| Erreurs | Dépend du handler ; patterns `NextResponse.json({ error })` |
| Tests associés | Voir `08-TESTS` — E2E ou scripts Node selon domaine |

### `POST` /api/stations/items/[id]/replace

| Attribut | Valeur |
|----------|--------|
| Fichier source | `app/api/stations/items/[id]/replace/route.ts` (279 lignes) |
| Permissions | Service role (serveur) |
| Validation Zod détectée | non / partielle |
| Tables Supabase (.from) | order_items, products, order_item_refusals |
| Modules lib | auth/admin-api · supabase/config · caisse/audit · caisse/sync-order-invoice · stations/config · stations/refusal-reasons · auth/roles |
| Traitement | Voir fichier source — handler App Router Next.js |
| Réponses typiques | JSON ; codes 200/201 succès ; 400 validation ; 401/403 RBAC ; 500 erreur serveur |
| Erreurs | Dépend du handler ; patterns `NextResponse.json({ error })` |
| Tests associés | Voir `08-TESTS` — E2E ou scripts Node selon domaine |

### `POST` /api/stations/print-ticket

| Attribut | Valeur |
|----------|--------|
| Fichier source | `app/api/stations/print-ticket/route.ts` (55 lignes) |
| Permissions | Public ou contrôle implicite — vérifier source |
| Validation Zod détectée | non / partielle |
| Tables Supabase (.from) | — (requête SQL autre ou indirect) |
| Modules lib | auth/admin-api · hooks/useRealtimeOrders · print/kitchen-ticket · site-config · stations/config |
| Traitement | Voir fichier source — handler App Router Next.js |
| Réponses typiques | JSON ; codes 200/201 succès ; 400 validation ; 401/403 RBAC ; 500 erreur serveur |
| Erreurs | Dépend du handler ; patterns `NextResponse.json({ error })` |
| Tests associés | Voir `08-TESTS` — E2E ou scripts Node selon domaine |

