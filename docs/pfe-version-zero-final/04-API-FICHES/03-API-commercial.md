# API — domaine : commercial

### `GET` /api/events/[id]/availability

| Attribut | Valeur |
|----------|--------|
| Fichier source | `app/api/events/[id]/availability/route.ts` (47 lignes) |
| Permissions | Public ou contrôle implicite — vérifier source |
| Validation Zod détectée | non / partielle |
| Tables Supabase (.from) | — (requête SQL autre ou indirect) |
| Modules lib | events/event-availability · events/event-pricing · events/event-queries |
| Traitement | Voir fichier source — handler App Router Next.js |
| Réponses typiques | JSON ; codes 200/201 succès ; 400 validation ; 401/403 RBAC ; 500 erreur serveur |
| Erreurs | Dépend du handler ; patterns `NextResponse.json({ error })` |
| Tests associés | Voir `08-TESTS` — E2E ou scripts Node selon domaine |

### `POST` /api/events/[id]/cancel

| Attribut | Valeur |
|----------|--------|
| Fichier source | `app/api/events/[id]/cancel/route.ts` (44 lignes) |
| Permissions | Public ou contrôle implicite — vérifier source |
| Validation Zod détectée | non / partielle |
| Tables Supabase (.from) | — (requête SQL autre ou indirect) |
| Modules lib | events/tickets-store · events/event-pricing · events/waitlist-service · events/event-queries |
| Traitement | Voir fichier source — handler App Router Next.js |
| Réponses typiques | JSON ; codes 200/201 succès ; 400 validation ; 401/403 RBAC ; 500 erreur serveur |
| Erreurs | Dépend du handler ; patterns `NextResponse.json({ error })` |
| Tests associés | Voir `08-TESTS` — E2E ou scripts Node selon domaine |

### `POST` /api/events/[id]/payment

| Attribut | Valeur |
|----------|--------|
| Fichier source | `app/api/events/[id]/payment/route.ts` (41 lignes) |
| Permissions | Public ou contrôle implicite — vérifier source |
| Validation Zod détectée | non / partielle |
| Tables Supabase (.from) | — (requête SQL autre ou indirect) |
| Modules lib | events/tickets-store |
| Traitement | Voir fichier source — handler App Router Next.js |
| Réponses typiques | JSON ; codes 200/201 succès ; 400 validation ; 401/403 RBAC ; 500 erreur serveur |
| Erreurs | Dépend du handler ; patterns `NextResponse.json({ error })` |
| Tests associés | Voir `08-TESTS` — E2E ou scripts Node selon domaine |

### `POST` /api/events/[id]/release-seat

| Attribut | Valeur |
|----------|--------|
| Fichier source | `app/api/events/[id]/release-seat/route.ts` (45 lignes) |
| Permissions | Public ou contrôle implicite — vérifier source |
| Validation Zod détectée | non / partielle |
| Tables Supabase (.from) | — (requête SQL autre ou indirect) |
| Modules lib | auth/admin-api · events/tickets-store · events/waitlist-service · events/event-queries · events/event-pricing |
| Traitement | Voir fichier source — handler App Router Next.js |
| Réponses typiques | JSON ; codes 200/201 succès ; 400 validation ; 401/403 RBAC ; 500 erreur serveur |
| Erreurs | Dépend du handler ; patterns `NextResponse.json({ error })` |
| Tests associés | Voir `08-TESTS` — E2E ou scripts Node selon domaine |

### `GET, PATCH` /api/events/[id]

| Attribut | Valeur |
|----------|--------|
| Fichier source | `app/api/events/[id]/route.ts` (139 lignes) |
| Permissions | Public ou contrôle implicite — vérifier source |
| Validation Zod détectée | non / partielle |
| Tables Supabase (.from) | events |
| Modules lib | auth/admin-api · supabase/server · events/event-availability · events/event-pricing · events/event-queries |
| Traitement | Voir fichier source — handler App Router Next.js |
| Réponses typiques | JSON ; codes 200/201 succès ; 400 validation ; 401/403 RBAC ; 500 erreur serveur |
| Erreurs | Dépend du handler ; patterns `NextResponse.json({ error })` |
| Tests associés | Voir `08-TESTS` — E2E ou scripts Node selon domaine |

### `POST, GET` /api/events/[id]/waiting-list

| Attribut | Valeur |
|----------|--------|
| Fichier source | `app/api/events/[id]/waiting-list/route.ts` (70 lignes) |
| Permissions | Public ou contrôle implicite — vérifier source |
| Validation Zod détectée | non / partielle |
| Tables Supabase (.from) | — (requête SQL autre ou indirect) |
| Modules lib | auth/admin-api · events/event-availability · events/waitlist-service · events/event-queries |
| Traitement | Voir fichier source — handler App Router Next.js |
| Réponses typiques | JSON ; codes 200/201 succès ; 400 validation ; 401/403 RBAC ; 500 erreur serveur |
| Erreurs | Dépend du handler ; patterns `NextResponse.json({ error })` |
| Tests associés | Voir `08-TESTS` — E2E ou scripts Node selon domaine |

### `GET, POST` /api/events/private/[id]/quotes

| Attribut | Valeur |
|----------|--------|
| Fichier source | `app/api/events/private/[id]/quotes/route.ts` (101 lignes) |
| Permissions | Public ou contrôle implicite — vérifier source |
| Validation Zod détectée | non / partielle |
| Tables Supabase (.from) | event_quotes, event_requests |
| Modules lib | supabase/server · supabase/config · caisse/recalc-invoice · tax/calculate-tax |
| Traitement | Voir fichier source — handler App Router Next.js |
| Réponses typiques | JSON ; codes 200/201 succès ; 400 validation ; 401/403 RBAC ; 500 erreur serveur |
| Erreurs | Dépend du handler ; patterns `NextResponse.json({ error })` |
| Tests associés | Voir `08-TESTS` — E2E ou scripts Node selon domaine |

### `GET, PATCH` /api/events/private/[id]

| Attribut | Valeur |
|----------|--------|
| Fichier source | `app/api/events/private/[id]/route.ts` (73 lignes) |
| Permissions | Public ou contrôle implicite — vérifier source |
| Validation Zod détectée | non / partielle |
| Tables Supabase (.from) | event_requests |
| Modules lib | supabase/server · supabase/config |
| Traitement | Voir fichier source — handler App Router Next.js |
| Réponses typiques | JSON ; codes 200/201 succès ; 400 validation ; 401/403 RBAC ; 500 erreur serveur |
| Erreurs | Dépend du handler ; patterns `NextResponse.json({ error })` |
| Tests associés | Voir `08-TESTS` — E2E ou scripts Node selon domaine |

### `GET, POST` /api/events/private

| Attribut | Valeur |
|----------|--------|
| Fichier source | `app/api/events/private/route.ts` (126 lignes) |
| Permissions | Public ou contrôle implicite — vérifier source |
| Validation Zod détectée | non / partielle |
| Tables Supabase (.from) | event_requests, event_packages |
| Modules lib | supabase/server · supabase/config |
| Traitement | Voir fichier source — handler App Router Next.js |
| Réponses typiques | JSON ; codes 200/201 succès ; 400 validation ; 401/403 RBAC ; 500 erreur serveur |
| Erreurs | Dépend du handler ; patterns `NextResponse.json({ error })` |
| Tests associés | Voir `08-TESTS` — E2E ou scripts Node selon domaine |

### `GET, POST` /api/events

| Attribut | Valeur |
|----------|--------|
| Fichier source | `app/api/events/route.ts` (135 lignes) |
| Permissions | Public ou contrôle implicite — vérifier source |
| Validation Zod détectée | non / partielle |
| Tables Supabase (.from) | events |
| Modules lib | auth/admin-api · events/event-availability · events/event-pricing · supabase/server |
| Traitement | Voir fichier source — handler App Router Next.js |
| Réponses typiques | JSON ; codes 200/201 succès ; 400 validation ; 401/403 RBAC ; 500 erreur serveur |
| Erreurs | Dépend du handler ; patterns `NextResponse.json({ error })` |
| Tests associés | Voir `08-TESTS` — E2E ou scripts Node selon domaine |

### `GET, POST` /api/events/tickets/[code]

| Attribut | Valeur |
|----------|--------|
| Fichier source | `app/api/events/tickets/[code]/route.ts` (55 lignes) |
| Permissions | Public ou contrôle implicite — vérifier source |
| Validation Zod détectée | non / partielle |
| Tables Supabase (.from) | — (requête SQL autre ou indirect) |
| Modules lib | events/event-pricing · events/event-queries · events/waitlist-service · events/tickets-store |
| Traitement | Voir fichier source — handler App Router Next.js |
| Réponses typiques | JSON ; codes 200/201 succès ; 400 validation ; 401/403 RBAC ; 500 erreur serveur |
| Erreurs | Dépend du handler ; patterns `NextResponse.json({ error })` |
| Tests associés | Voir `08-TESTS` — E2E ou scripts Node selon domaine |

### `GET, POST` /api/events/tickets

| Attribut | Valeur |
|----------|--------|
| Fichier source | `app/api/events/tickets/route.ts` (187 lignes) |
| Permissions | Public ou contrôle implicite — vérifier source |
| Validation Zod détectée | non / partielle |
| Tables Supabase (.from) | — (requête SQL autre ou indirect) |
| Modules lib | events/event-availability · events/event-pricing · events/event-queries · events/tickets-store |
| Traitement | Voir fichier source — handler App Router Next.js |
| Réponses typiques | JSON ; codes 200/201 succès ; 400 validation ; 401/403 RBAC ; 500 erreur serveur |
| Erreurs | Dépend du handler ; patterns `NextResponse.json({ error })` |
| Tests associés | Voir `08-TESTS` — E2E ou scripts Node selon domaine |

### `POST, GET` /api/reservations/reminders

| Attribut | Valeur |
|----------|--------|
| Fichier source | `app/api/reservations/reminders/route.ts` (96 lignes) |
| Permissions | Public ou contrôle implicite — vérifier source |
| Validation Zod détectée | non / partielle |
| Tables Supabase (.from) | reservation_reminders |
| Modules lib | supabase/server · supabase/config |
| Traitement | Voir fichier source — handler App Router Next.js |
| Réponses typiques | JSON ; codes 200/201 succès ; 400 validation ; 401/403 RBAC ; 500 erreur serveur |
| Erreurs | Dépend du handler ; patterns `NextResponse.json({ error })` |
| Tests associés | Voir `08-TESTS` — E2E ou scripts Node selon domaine |

### `GET, POST` /api/reservations

| Attribut | Valeur |
|----------|--------|
| Fichier source | `app/api/reservations/route.ts` (106 lignes) |
| Permissions | Public ou contrôle implicite — vérifier source |
| Validation Zod détectée | non / partielle |
| Tables Supabase (.from) | table_reservations |
| Modules lib | supabase/server · microservices/gateway |
| Traitement | Voir fichier source — handler App Router Next.js |
| Réponses typiques | JSON ; codes 200/201 succès ; 400 validation ; 401/403 RBAC ; 500 erreur serveur |
| Erreurs | Dépend du handler ; patterns `NextResponse.json({ error })` |
| Tests associés | Voir `08-TESTS` — E2E ou scripts Node selon domaine |

