# Microservices Jannat Bloudan

Architecture distribuée **réelle** (Fastify + Docker Compose + RabbitMQ).

## Build local Windows

Si `npm install` échoue avec `UNABLE_TO_VERIFY_LEAF_SIGNATURE` :

```powershell
$env:NODE_OPTIONS="--use-system-ca"
cd services\menu-service
npm install
npm run build
```

Sinon, préférer **`docker compose build`** (les dépendances s’installent dans l’image Linux).

## DevOps

Voir **`docs/DEVOPS.md`** (CI GitHub, healthchecks, VPS, Caddy).

```powershell
npm run devops:stack:up
npm run devops:health
```

## Démarrage rapide

```bash
cp .env.microservices.example .env.microservices
# Coller les DATABASE_URL Supabase (pooler) par service (même instance = OK en transition)

docker compose --env-file .env.microservices up --build -d
docker compose ps
npm run microservices:smoke
npm run microservices:test:integration
```

## Frontend local

```env
USE_API_GATEWAY=1
NEXT_PUBLIC_API_GATEWAY_URL=http://localhost:8080
```

Effets : catalogue live, admin catalog (base), réservations, checkout QR via gateway.

## URLs

| Service | Port | Swagger |
|---------|------|---------|
| Auth | 3001 | /docs |
| Menu | 3002 | /docs |
| Order | 3003 | /docs |
| Reservation | 3004 | /docs |
| Gateway | 8080 | /docs |

Documentation détaillée : `docs/architecture-microservices.md`, `docs/demo-guide.md`.

## Production

Ne pas activer `USE_API_GATEWAY` sur Vercel tant que les tests d’acceptation ne sont pas verts. Héberger les conteneurs backend + RabbitMQ sur un VPS / plateforme Docker.