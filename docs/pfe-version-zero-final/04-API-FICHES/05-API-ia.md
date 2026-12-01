# API — domaine : ia

### `GET` /api/agents/stats

| Attribut | Valeur |
|----------|--------|
| Fichier source | `app/api/agents/stats/route.ts` (86 lignes) |
| Permissions | ADMIN (requireAdmin) |
| Validation Zod détectée | non / partielle |
| Tables Supabase (.from) | v_agent_stats, agent_executions, model_registry |
| Modules lib | supabase/server · supabase/config · auth/admin-api |
| Traitement | Voir fichier source — handler App Router Next.js |
| Réponses typiques | JSON ; codes 200/201 succès ; 400 validation ; 401/403 RBAC ; 500 erreur serveur |
| Erreurs | Dépend du handler ; patterns `NextResponse.json({ error })` |
| Tests associés | Voir `08-TESTS` — E2E ou scripts Node selon domaine |

### `GET` /api/ai/anomalies

| Attribut | Valeur |
|----------|--------|
| Fichier source | `app/api/ai/anomalies/route.ts` (102 lignes) |
| Permissions | Public ou contrôle implicite — vérifier source |
| Validation Zod détectée | non / partielle |
| Tables Supabase (.from) | — (requête SQL autre ou indirect) |
| Modules lib | — |
| Traitement | Voir fichier source — handler App Router Next.js |
| Réponses typiques | JSON ; codes 200/201 succès ; 400 validation ; 401/403 RBAC ; 500 erreur serveur |
| Erreurs | Dépend du handler ; patterns `NextResponse.json({ error })` |
| Tests associés | Voir `08-TESTS` — E2E ou scripts Node selon domaine |

### `GET` /api/ai/auto-decisions

| Attribut | Valeur |
|----------|--------|
| Fichier source | `app/api/ai/auto-decisions/route.ts` (77 lignes) |
| Permissions | Public ou contrôle implicite — vérifier source |
| Validation Zod détectée | non / partielle |
| Tables Supabase (.from) | — (requête SQL autre ou indirect) |
| Modules lib | agent-context/context |
| Traitement | Voir fichier source — handler App Router Next.js |
| Réponses typiques | JSON ; codes 200/201 succès ; 400 validation ; 401/403 RBAC ; 500 erreur serveur |
| Erreurs | Dépend du handler ; patterns `NextResponse.json({ error })` |
| Tests associés | Voir `08-TESTS` — E2E ou scripts Node selon domaine |

### `GET, POST` /api/ai/coordinator

| Attribut | Valeur |
|----------|--------|
| Fichier source | `app/api/ai/coordinator/route.ts` (591 lignes) |
| Permissions | ADMIN (requireAdmin) |
| Validation Zod détectée | non / partielle |
| Tables Supabase (.from) | orders, products, ingredients, table_reservations, events, audit_logs, agent_executions |
| Modules lib | agent-context/context · ai/observability · auth/admin-api · llm/chat · supabase/config · supabase/server |
| Traitement | Voir fichier source — handler App Router Next.js |
| Réponses typiques | JSON ; codes 200/201 succès ; 400 validation ; 401/403 RBAC ; 500 erreur serveur |
| Erreurs | Dépend du handler ; patterns `NextResponse.json({ error })` |
| Tests associés | Voir `08-TESTS` — E2E ou scripts Node selon domaine |

### `GET` /api/ai/customer-journey

| Attribut | Valeur |
|----------|--------|
| Fichier source | `app/api/ai/customer-journey/route.ts` (82 lignes) |
| Permissions | Public ou contrôle implicite — vérifier source |
| Validation Zod détectée | non / partielle |
| Tables Supabase (.from) | — (requête SQL autre ou indirect) |
| Modules lib | — |
| Traitement | Voir fichier source — handler App Router Next.js |
| Réponses typiques | JSON ; codes 200/201 succès ; 400 validation ; 401/403 RBAC ; 500 erreur serveur |
| Erreurs | Dépend du handler ; patterns `NextResponse.json({ error })` |
| Tests associés | Voir `08-TESTS` — E2E ou scripts Node selon domaine |

### `POST` /api/ai/event-planner

| Attribut | Valeur |
|----------|--------|
| Fichier source | `app/api/ai/event-planner/route.ts` (277 lignes) |
| Permissions | Public ou contrôle implicite — vérifier source |
| Validation Zod détectée | non / partielle |
| Tables Supabase (.from) | — (requête SQL autre ou indirect) |
| Modules lib | llm/chat |
| Traitement | Voir fichier source — handler App Router Next.js |
| Réponses typiques | JSON ; codes 200/201 succès ; 400 validation ; 401/403 RBAC ; 500 erreur serveur |
| Erreurs | Dépend du handler ; patterns `NextResponse.json({ error })` |
| Tests associés | Voir `08-TESTS` — E2E ou scripts Node selon domaine |

### `GET` /api/ai/forecast

| Attribut | Valeur |
|----------|--------|
| Fichier source | `app/api/ai/forecast/route.ts` (124 lignes) |
| Permissions | Service role (serveur) |
| Validation Zod détectée | non / partielle |
| Tables Supabase (.from) | orders |
| Modules lib | auth/admin-api · supabase/config · ai/observability · ml/sales-forecast-model |
| Traitement | Voir fichier source — handler App Router Next.js |
| Réponses typiques | JSON ; codes 200/201 succès ; 400 validation ; 401/403 RBAC ; 500 erreur serveur |
| Erreurs | Dépend du handler ; patterns `NextResponse.json({ error })` |
| Tests associés | Voir `08-TESTS` — E2E ou scripts Node selon domaine |

### `GET` /api/ai/kitchen

| Attribut | Valeur |
|----------|--------|
| Fichier source | `app/api/ai/kitchen/route.ts` (63 lignes) |
| Permissions | Public ou contrôle implicite — vérifier source |
| Validation Zod détectée | non / partielle |
| Tables Supabase (.from) | — (requête SQL autre ou indirect) |
| Modules lib | — |
| Traitement | Voir fichier source — handler App Router Next.js |
| Réponses typiques | JSON ; codes 200/201 succès ; 400 validation ; 401/403 RBAC ; 500 erreur serveur |
| Erreurs | Dépend du handler ; patterns `NextResponse.json({ error })` |
| Tests associés | Voir `08-TESTS` — E2E ou scripts Node selon domaine |

### `GET` /api/ai/learning

| Attribut | Valeur |
|----------|--------|
| Fichier source | `app/api/ai/learning/route.ts` (52 lignes) |
| Permissions | Public ou contrôle implicite — vérifier source |
| Validation Zod détectée | non / partielle |
| Tables Supabase (.from) | — (requête SQL autre ou indirect) |
| Modules lib | — |
| Traitement | Voir fichier source — handler App Router Next.js |
| Réponses typiques | JSON ; codes 200/201 succès ; 400 validation ; 401/403 RBAC ; 500 erreur serveur |
| Erreurs | Dépend du handler ; patterns `NextResponse.json({ error })` |
| Tests associés | Voir `08-TESTS` — E2E ou scripts Node selon domaine |

### `POST` /api/ai/loyalty

| Attribut | Valeur |
|----------|--------|
| Fichier source | `app/api/ai/loyalty/route.ts` (71 lignes) |
| Permissions | Public ou contrôle implicite — vérifier source |
| Validation Zod détectée | non / partielle |
| Tables Supabase (.from) | — (requête SQL autre ou indirect) |
| Modules lib | — |
| Traitement | Voir fichier source — handler App Router Next.js |
| Réponses typiques | JSON ; codes 200/201 succès ; 400 validation ; 401/403 RBAC ; 500 erreur serveur |
| Erreurs | Dépend du handler ; patterns `NextResponse.json({ error })` |
| Tests associés | Voir `08-TESTS` — E2E ou scripts Node selon domaine |

### `GET` /api/ai/marketing

| Attribut | Valeur |
|----------|--------|
| Fichier source | `app/api/ai/marketing/route.ts` (110 lignes) |
| Permissions | Public ou contrôle implicite — vérifier source |
| Validation Zod détectée | non / partielle |
| Tables Supabase (.from) | — (requête SQL autre ou indirect) |
| Modules lib | — |
| Traitement | Voir fichier source — handler App Router Next.js |
| Réponses typiques | JSON ; codes 200/201 succès ; 400 validation ; 401/403 RBAC ; 500 erreur serveur |
| Erreurs | Dépend du handler ; patterns `NextResponse.json({ error })` |
| Tests associés | Voir `08-TESTS` — E2E ou scripts Node selon domaine |

### `GET, POST` /api/ai/memory

| Attribut | Valeur |
|----------|--------|
| Fichier source | `app/api/ai/memory/route.ts` (37 lignes) |
| Permissions | Public ou contrôle implicite — vérifier source |
| Validation Zod détectée | non / partielle |
| Tables Supabase (.from) | — (requête SQL autre ou indirect) |
| Modules lib | agent-memory/store · agent-memory/pinecone |
| Traitement | Voir fichier source — handler App Router Next.js |
| Réponses typiques | JSON ; codes 200/201 succès ; 400 validation ; 401/403 RBAC ; 500 erreur serveur |
| Erreurs | Dépend du handler ; patterns `NextResponse.json({ error })` |
| Tests associés | Voir `08-TESTS` — E2E ou scripts Node selon domaine |

### `GET` /api/ai/menu-engineering

| Attribut | Valeur |
|----------|--------|
| Fichier source | `app/api/ai/menu-engineering/route.ts` (104 lignes) |
| Permissions | Public ou contrôle implicite — vérifier source |
| Validation Zod détectée | non / partielle |
| Tables Supabase (.from) | — (requête SQL autre ou indirect) |
| Modules lib | — |
| Traitement | Voir fichier source — handler App Router Next.js |
| Réponses typiques | JSON ; codes 200/201 succès ; 400 validation ; 401/403 RBAC ; 500 erreur serveur |
| Erreurs | Dépend du handler ; patterns `NextResponse.json({ error })` |
| Tests associés | Voir `08-TESTS` — E2E ou scripts Node selon domaine |

### `GET` /api/ai/next-gen

| Attribut | Valeur |
|----------|--------|
| Fichier source | `app/api/ai/next-gen/route.ts` (78 lignes) |
| Permissions | Public ou contrôle implicite — vérifier source |
| Validation Zod détectée | non / partielle |
| Tables Supabase (.from) | — (requête SQL autre ou indirect) |
| Modules lib | — |
| Traitement | Voir fichier source — handler App Router Next.js |
| Réponses typiques | JSON ; codes 200/201 succès ; 400 validation ; 401/403 RBAC ; 500 erreur serveur |
| Erreurs | Dépend du handler ; patterns `NextResponse.json({ error })` |
| Tests associés | Voir `08-TESTS` — E2E ou scripts Node selon domaine |

### `GET` /api/ai/pricing

| Attribut | Valeur |
|----------|--------|
| Fichier source | `app/api/ai/pricing/route.ts` (80 lignes) |
| Permissions | Public ou contrôle implicite — vérifier source |
| Validation Zod détectée | non / partielle |
| Tables Supabase (.from) | — (requête SQL autre ou indirect) |
| Modules lib | — |
| Traitement | Voir fichier source — handler App Router Next.js |
| Réponses typiques | JSON ; codes 200/201 succès ; 400 validation ; 401/403 RBAC ; 500 erreur serveur |
| Erreurs | Dépend du handler ; patterns `NextResponse.json({ error })` |
| Tests associés | Voir `08-TESTS` — E2E ou scripts Node selon domaine |

### `GET` /api/ai/quality

| Attribut | Valeur |
|----------|--------|
| Fichier source | `app/api/ai/quality/route.ts` (48 lignes) |
| Permissions | Public ou contrôle implicite — vérifier source |
| Validation Zod détectée | non / partielle |
| Tables Supabase (.from) | — (requête SQL autre ou indirect) |
| Modules lib | — |
| Traitement | Voir fichier source — handler App Router Next.js |
| Réponses typiques | JSON ; codes 200/201 succès ; 400 validation ; 401/403 RBAC ; 500 erreur serveur |
| Erreurs | Dépend du handler ; patterns `NextResponse.json({ error })` |
| Tests associés | Voir `08-TESTS` — E2E ou scripts Node selon domaine |

### `GET` /api/ai/realtime-ops

| Attribut | Valeur |
|----------|--------|
| Fichier source | `app/api/ai/realtime-ops/route.ts` (70 lignes) |
| Permissions | Public ou contrôle implicite — vérifier source |
| Validation Zod détectée | non / partielle |
| Tables Supabase (.from) | — (requête SQL autre ou indirect) |
| Modules lib | agent-context/context |
| Traitement | Voir fichier source — handler App Router Next.js |
| Réponses typiques | JSON ; codes 200/201 succès ; 400 validation ; 401/403 RBAC ; 500 erreur serveur |
| Erreurs | Dépend du handler ; patterns `NextResponse.json({ error })` |
| Tests associés | Voir `08-TESTS` — E2E ou scripts Node selon domaine |

### `POST` /api/ai/recommendations

| Attribut | Valeur |
|----------|--------|
| Fichier source | `app/api/ai/recommendations/route.ts` (195 lignes) |
| Permissions | Public ou contrôle implicite — vérifier source |
| Validation Zod détectée | non / partielle |
| Tables Supabase (.from) | — (requête SQL autre ou indirect) |
| Modules lib | agent-context/context · agent-memory/store · supabase/server · menu/menu-catalog-service |
| Traitement | Voir fichier source — handler App Router Next.js |
| Réponses typiques | JSON ; codes 200/201 succès ; 400 validation ; 401/403 RBAC ; 500 erreur serveur |
| Erreurs | Dépend du handler ; patterns `NextResponse.json({ error })` |
| Tests associés | Voir `08-TESTS` — E2E ou scripts Node selon domaine |

### `POST` /api/ai/reservation

| Attribut | Valeur |
|----------|--------|
| Fichier source | `app/api/ai/reservation/route.ts` (56 lignes) |
| Permissions | Public ou contrôle implicite — vérifier source |
| Validation Zod détectée | non / partielle |
| Tables Supabase (.from) | — (requête SQL autre ou indirect) |
| Modules lib | — |
| Traitement | Voir fichier source — handler App Router Next.js |
| Réponses typiques | JSON ; codes 200/201 succès ; 400 validation ; 401/403 RBAC ; 500 erreur serveur |
| Erreurs | Dépend du handler ; patterns `NextResponse.json({ error })` |
| Tests associés | Voir `08-TESTS` — E2E ou scripts Node selon domaine |

### `GET, POST` /api/ai/sentiment

| Attribut | Valeur |
|----------|--------|
| Fichier source | `app/api/ai/sentiment/route.ts` (94 lignes) |
| Permissions | Public ou contrôle implicite — vérifier source |
| Validation Zod détectée | non / partielle |
| Tables Supabase (.from) | — (requête SQL autre ou indirect) |
| Modules lib | — |
| Traitement | Voir fichier source — handler App Router Next.js |
| Réponses typiques | JSON ; codes 200/201 succès ; 400 validation ; 401/403 RBAC ; 500 erreur serveur |
| Erreurs | Dépend du handler ; patterns `NextResponse.json({ error })` |
| Tests associés | Voir `08-TESTS` — E2E ou scripts Node selon domaine |

### `GET` /api/ai/stock

| Attribut | Valeur |
|----------|--------|
| Fichier source | `app/api/ai/stock/route.ts` (53 lignes) |
| Permissions | Public ou contrôle implicite — vérifier source |
| Validation Zod détectée | non / partielle |
| Tables Supabase (.from) | — (requête SQL autre ou indirect) |
| Modules lib | — |
| Traitement | Voir fichier source — handler App Router Next.js |
| Réponses typiques | JSON ; codes 200/201 succès ; 400 validation ; 401/403 RBAC ; 500 erreur serveur |
| Erreurs | Dépend du handler ; patterns `NextResponse.json({ error })` |
| Tests associés | Voir `08-TESTS` — E2E ou scripts Node selon domaine |

### `GET` /api/ai/upsell

| Attribut | Valeur |
|----------|--------|
| Fichier source | `app/api/ai/upsell/route.ts` (64 lignes) |
| Permissions | Public ou contrôle implicite — vérifier source |
| Validation Zod détectée | non / partielle |
| Tables Supabase (.from) | — (requête SQL autre ou indirect) |
| Modules lib | agent-context/context |
| Traitement | Voir fichier source — handler App Router Next.js |
| Réponses typiques | JSON ; codes 200/201 succès ; 400 validation ; 401/403 RBAC ; 500 erreur serveur |
| Erreurs | Dépend du handler ; patterns `NextResponse.json({ error })` |
| Tests associés | Voir `08-TESTS` — E2E ou scripts Node selon domaine |

### `GET` /api/ai/vision

| Attribut | Valeur |
|----------|--------|
| Fichier source | `app/api/ai/vision/route.ts` (39 lignes) |
| Permissions | Public ou contrôle implicite — vérifier source |
| Validation Zod détectée | non / partielle |
| Tables Supabase (.from) | — (requête SQL autre ou indirect) |
| Modules lib | — |
| Traitement | Voir fichier source — handler App Router Next.js |
| Réponses typiques | JSON ; codes 200/201 succès ; 400 validation ; 401/403 RBAC ; 500 erreur serveur |
| Erreurs | Dépend du handler ; patterns `NextResponse.json({ error })` |
| Tests associés | Voir `08-TESTS` — E2E ou scripts Node selon domaine |

### `POST` /api/chatbot

| Attribut | Valeur |
|----------|--------|
| Fichier source | `app/api/chatbot/route.ts` (709 lignes) |
| Permissions | ADMIN (requireAdmin) |
| Validation Zod détectée | non / partielle |
| Tables Supabase (.from) | products, orders, ingredients, table_reservations, events, audit_logs |
| Modules lib | agent-context/context · agent-memory/pinecone · agent-memory/store · ai/observability · ai/agentops · auth/admin-api · llm/chat · redis/chat-session · site-config · supabase/config · supabase/server |
| Traitement | Voir fichier source — handler App Router Next.js |
| Réponses typiques | JSON ; codes 200/201 succès ; 400 validation ; 401/403 RBAC ; 500 erreur serveur |
| Erreurs | Dépend du handler ; patterns `NextResponse.json({ error })` |
| Tests associés | Voir `08-TESTS` — E2E ou scripts Node selon domaine |

