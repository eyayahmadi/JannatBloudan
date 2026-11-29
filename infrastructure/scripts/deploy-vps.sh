#!/usr/bin/env bash
# Déploiement VPS — usage sur le serveur (après git clone / pull).
set -euo pipefail
cd "$(dirname "$0")/../.."

ENV_FILE="${1:-.env.production.microservices}"
if [[ ! -f "$ENV_FILE" ]]; then
  echo "Missing $ENV_FILE — copy .env.production.microservices.example"
  exit 1
fi

docker compose -f docker-compose.prod.yml --env-file "$ENV_FILE" pull 2>/dev/null || true
docker compose -f docker-compose.prod.yml --env-file "$ENV_FILE" build --no-cache
docker compose -f docker-compose.prod.yml --env-file "$ENV_FILE" up -d
docker compose -f docker-compose.prod.yml --env-file "$ENV_FILE" ps

echo "Health:"
sleep 5
curl -sf "http://127.0.0.1:${GATEWAY_PUBLIC_PORT:-8080}/health" || echo "Gateway not ready yet — check logs"