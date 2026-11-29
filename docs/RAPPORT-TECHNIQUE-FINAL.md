# Rapport technique final — Jannat Bloudan PFE

*Généré pour le mémoire — reflète l’état réel du dépôt, sans survente.*

## 1. Architecture globale

| Couche | Technologie | Rôle |
|--------|-------------|------|
| Frontend | Next.js 16, React, TypeScript, Tailwind | Site, admin, QR, POS, stations |
| Backend principal | Routes API Next.js + Supabase | Auth, caisse, stations, admin CRUD |
| Microservices (option) | Fastify, Docker, RabbitMQ | Menu, commandes, réservations, gateway |
| Données | PostgreSQL (Supabase) | Source unique prod |
| Déploiement frontend | Vercel | Production actuelle |
| Déploiement backends long | Docker Compose local / VPS futur | Microservices |

### Schéma

```mermaid
flowchart TB
  subgraph users [Utilisateurs]
    Public[Site public]
    QR[Menu QR]
    Admin[Administration]
    Ops[Serveur / Caisse / Stations]
  end
  Vercel[Next.js Vercel]
  SB[(Supabase PostgreSQL)]
  GW[API Gateway :8080]
  MS[Microservices Docker]

  users --> Vercel
  Vercel --> SB
  Vercel -. USE_API_GATEWAY=1 .-> GW
  GW --> MS
  MS --> SB
```

## 2. Rôles métier

Admin, Manager, Serveur, Caisse, Cuisine, Bar, Shisha, Client — interfaces distinctes, **pas** un microservice par rôle.

## 3. Menu canonique

- Tables `categories` / `products` (Supabase).
- Lecture centralisée : `lib/menu/menu-catalog-service.ts`, `GET /api/menu`, `GET /api/admin/catalog`.
- Admin = source de vérité ; QR / site / POS consomment le **même catalogue live**.
- Pas de seeds menu en prod ; icône chicha : composant **Wind** (fumée), pas cigarette.

Avec microservices activés : Menu Service lit les mêmes tables ; fallback Supabase direct si gateway indisponible (même Postgres).

## 4. Microservices (implémentés)

| Service | Port | Responsabilité réelle |
|---------|------|------------------------|
| Auth | 3001 | JWT Supabase, `/auth/verify`, profils |
| Menu | 3002 | CRUD catalogue, `/admin/catalog`, validation items |
| Order | 3003 | Commandes, QR checkout, RabbitMQ `order.created` |
| Reservation | 3004 | `table_reservations` |
| Gateway | 8080 | Routage `/api/*`, CORS, rate limit, auth admin |

**Reste monolithe** : enrichissement menu (modifiers/i18n runtime), caisse, paiements, stations WebSocket/polling, IA admin.

## 5. Sécurité

- Supabase Auth + RLS (prod).
- `SUPABASE_SERVICE_ROLE` uniquement côté serveur Next.
- Gateway : JWT sur `/api/admin`, `/api/users`.
- Token interne `INTERNAL_SERVICE_TOKEN` pour `/internal/validate-items`.
- `.env.microservices` ignoré par Git.

## 6. Tests exécutés (session finale)

| Commande | Résultat |
|----------|----------|
| `npm run typecheck` | **OK** |
| `npm run build` | **OK** (202 routes) |
| `npm run test:tax` | **3/3 OK** |
| `npm run test:invoice-remaining` | **5/5 OK** |
| `npm run i18n:audit:soft` | Clés fr/en/de/ar **0 manquantes** ; ~665 chaînes FR encore candidats à `<Mt>` (non bloquant) |
| `npm run microservices:smoke` | **À lancer** avec Docker + `.env.microservices` |
| Playwright e2e | Non exécuté automatiquement (nécessite env + serveur) |

## 7. Limites connues (honnêtes)

1. Microservices non branchés sur **Vercel prod** par défaut (`USE_API_GATEWAY=0`).
2. Validation commande microservice : prix catalogue, pas tous les variants/modifiers.
3. i18n : textes admin partiellement en dur (audit soft).
4. Tests E2E QR complets non automatisés dans la CI locale.
5. Séparation physique des 4 bases Postgres : non faite (ownership logique).

## 8. Perspectives

- Héberger gateway + RabbitMQ sur VPS HTTPS.
- Étendre Menu Service (variants, modifiers).
- CI GitHub : `typecheck`, `build`, `microservices:compose:build-only`.

## 9. Captures mémoire

Voir `docs/CAPTURES-PFE.md` et `docs/demo-guide.md`.