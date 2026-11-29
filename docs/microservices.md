# Microservices — fiches techniques

## Auth Service (port 3001)

- **Stack** : Node.js, TypeScript, Fastify, Jose (JWT), Supabase JWKS
- **Endpoints** : `GET /health`, `GET /ready`, `GET /users/me`, `POST /auth/verify`
- **Docs** : `http://localhost:3001/docs`
- **Données** : profils utilisateurs / rôles (ownership Auth) — connexion `AUTH_DATABASE_URL`

## Menu Service (port 3002)

- **Responsabilité** : catalogue canonique (catégories, produits, menu live)
- **Endpoints publics** : `GET /menu`, `/categories`, `/products`, `/products/:id`, `POST /categories`
- **Interne** : `POST /internal/validate-items` (Order Service uniquement)
- **Docs** : `http://localhost:3002/docs`

## Order Service (port 3003)

- **Responsabilité** : commandes, tables (lecture), événements commande
- **Appels synchrones** : Menu Service pour validation prix/disponibilité
- **Asynchrone** : RabbitMQ exchange `jannat.orders`, clé `order.created`
- **Docs** : `http://localhost:3003/docs`

## Reservation Service (port 3004)

- **Table** : `table_reservations`
- **Endpoints** : CRUD + `GET /reservations/availability`
- **Docs** : `http://localhost:3004/docs`

## API Gateway (port 8080)

- Routage `/api/*` vers les services (voir `api-gateway.md`)
- **Docs** : `http://localhost:8080/docs`

## Démarrage Docker

```bash
cp .env.microservices.example .env.microservices
# Renseigner MENU_DATABASE_URL, ORDER_DATABASE_URL, etc.
docker compose --env-file .env.microservices up --build -d
docker compose ps
```