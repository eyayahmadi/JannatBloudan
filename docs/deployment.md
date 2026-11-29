# Déploiement

> Guide DevOps complet (CI, healthchecks, VPS) : **`docs/DEVOPS.md`**.

## Frontend

- **Vercel** : inchangé.
- Variables : `USE_API_GATEWAY`, `NEXT_PUBLIC_API_GATEWAY_URL` (URL HTTPS publique du gateway).

## Backend

- Héberger **Docker Compose** ou orchestrateur (VPS, Railway, Fly.io, Kubernetes) pour :
  - api-gateway, auth, menu, order, reservation, RabbitMQ
- Postgres : conserver **Supabase** en production ; connexions pooler par service.

## Commandes locales

```bash
docker compose --env-file .env.microservices up --build -d
docker compose logs -f menu-service
docker compose stop reservation-service
docker compose build menu-service
```

**Non automatique** : déploiement prod sans approbation explicite.