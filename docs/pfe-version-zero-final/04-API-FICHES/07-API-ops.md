# API — domaine : ops

### `GET, POST` /api/admin/ops-hub

| Attribut | Valeur |
|----------|--------|
| Fichier source | `app/api/admin/ops-hub/route.ts` (307 lignes) |
| Permissions | Service role (serveur) |
| Validation Zod détectée | non / partielle |
| Tables Supabase (.from) | orders, products, categories, ingredients, payments, expenses, reservations |
| Modules lib | auth/admin-api · supabase/config · microservices/gateway · ops/devops-dataops-mlops · compliance/de-fiscal-readiness · mlops/load-artifact |
| Traitement | Voir fichier source — handler App Router Next.js |
| Réponses typiques | JSON ; codes 200/201 succès ; 400 validation ; 401/403 RBAC ; 500 erreur serveur |
| Erreurs | Dépend du handler ; patterns `NextResponse.json({ error })` |
| Tests associés | Voir `08-TESTS` — E2E ou scripts Node selon domaine |

### `GET` /api/admin/ops-insights

| Attribut | Valeur |
|----------|--------|
| Fichier source | `app/api/admin/ops-insights/route.ts` (138 lignes) |
| Permissions | ADMIN (requireAdmin) |
| Validation Zod détectée | non / partielle |
| Tables Supabase (.from) | orders, ingredients, caisse_intelligence_alerts |
| Modules lib | auth/admin-api · supabase/config · insights/ops-rules |
| Traitement | Voir fichier source — handler App Router Next.js |
| Réponses typiques | JSON ; codes 200/201 succès ; 400 validation ; 401/403 RBAC ; 500 erreur serveur |
| Erreurs | Dépend du handler ; patterns `NextResponse.json({ error })` |
| Tests associés | Voir `08-TESTS` — E2E ou scripts Node selon domaine |

