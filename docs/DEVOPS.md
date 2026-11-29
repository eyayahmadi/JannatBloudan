# DevOps — Jannat Bloudan PFE

## Vue d’ensemble

| Composant | Outil |
|-----------|--------|
| Frontend | **Vercel** (build `npm run build`) |
| Backend MS | **Docker Compose** (local + VPS prod) |
| CI | **GitHub Actions** (`.github/workflows/`) |
| HTTPS API prod | **Caddy** (exemple `infrastructure/caddy/`) |
| Message broker | **RabbitMQ** (compose) |
| Observabilité | Health `/health`, `/ready`, smoke scripts |

```mermaid
flowchart LR
  Dev[Developpeur] -->|push| GH[GitHub Actions]
  GH -->|typecheck build| OK[Artefacts validés]
  Dev -->|docker compose| Local[Stack locale]
  Local --> GW[Gateway :8080]
  VPS[VPS prod] -->|docker-compose.prod| GW
  Vercel[Vercel] -->|HTTPS| Users[Clients]
  Vercel -. API_GATEWAY_URL .-> GW
```

## Commandes quotidiennes (Windows)

```powershell
cd pfe-main
docker compose --env-file .env.microservices up -d --build
npm run microservices:compose:ps
powershell -File infrastructure/scripts/healthcheck-all.ps1
npm run microservices:smoke
```

## Commandes package.json

| Script | Rôle |
|--------|------|
| `microservices:compose:up` | Démarrer stack |
| `microservices:compose:build-only` | Build sans secrets réels |
| `microservices:smoke` | Smoke HTTP gateway |
| `microservices:install:win` | Compile tous les services |
| `final:validate` | typecheck + build + rapport JSON |
| `test:load:k6` | Charge légère menu (k6 installé) |

## CI GitHub Actions

### `ci.yml`

- `npm run typecheck` + `npm run build` (Next)
- Compilation des 5 microservices
- `test:tax`, `test:invoice-remaining`

### `docker-microservices.yml`

- `docker compose build` sur changements `services/` (manuel + push main)

**À faire une fois chez vous** : pousser le dépôt sur GitHub pour activer la CI.

## Production backend (VPS)

1. Copier `.env.production.microservices.example` → `.env.production.microservices`
2. Sur le serveur : `bash infrastructure/scripts/deploy-vps.sh .env.production.microservices`
3. Configurer **Caddy** : `infrastructure/caddy/Caddyfile.example`
4. Vercel : `API_GATEWAY_URL=https://api.votredomaine.com`

Détail : `DEPLOIEMENT-PRODUCTION-VPS.md`

## Santé et redémarrage

Chaque service Docker :

- `restart: unless-stopped`
- `healthcheck` HTTP
- Réseau isolé `jannat_net`

Ordre de démarrage : RabbitMQ + Menu healthy → Order → Gateway.

## Sécurité ops

- Ne jamais committer `.env.microservices` / `.env.production.microservices`
- `INTERNAL_SERVICE_TOKEN` + `BFF_SERVICE_TOKEN` identiques entre VPS et Vercel
- Pas de `strict-ssl=false` npm en prod

## DataOps / MLOps

Voir **`docs/DATAOPS-MLOPS.md`** (RAG, pgvector, agents, rapports).

## Captures PFE DevOps

1. `docker compose ps` (healthy)
2. Écran GitHub Actions CI verte
3. `GET /health` gateway JSON
4. RabbitMQ Management (queues `order.events`)
5. Schéma dans ce fichier (export Mermaid → PNG)