# API — domaine : analytique

### `GET` /api/admin/bi

| Attribut | Valeur |
|----------|--------|
| Fichier source | `app/api/admin/bi/route.ts` (721 lignes) |
| Permissions | Service role (serveur) |
| Validation Zod détectée | non / partielle |
| Tables Supabase (.from) | orders, products, ingredients, payments, expenses, restaurant_tables, reservations |
| Modules lib | auth/admin-api · supabase/config · bi/bi-engine |
| Traitement | Voir fichier source — handler App Router Next.js |
| Réponses typiques | JSON ; codes 200/201 succès ; 400 validation ; 401/403 RBAC ; 500 erreur serveur |
| Erreurs | Dépend du handler ; patterns `NextResponse.json({ error })` |
| Tests associés | Voir `08-TESTS` — E2E ou scripts Node selon domaine |

### `GET` /api/ai/analytics

| Attribut | Valeur |
|----------|--------|
| Fichier source | `app/api/ai/analytics/route.ts` (165 lignes) |
| Permissions | Service role (serveur) |
| Validation Zod détectée | non / partielle |
| Tables Supabase (.from) | orders |
| Modules lib | auth/admin-api · supabase/config · bi/bi-engine |
| Traitement | Voir fichier source — handler App Router Next.js |
| Réponses typiques | JSON ; codes 200/201 succès ; 400 validation ; 401/403 RBAC ; 500 erreur serveur |
| Erreurs | Dépend du handler ; patterns `NextResponse.json({ error })` |
| Tests associés | Voir `08-TESTS` — E2E ou scripts Node selon domaine |

