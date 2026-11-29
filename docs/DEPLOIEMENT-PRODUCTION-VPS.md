# Déploiement production — backend microservices

## Recommandation : **VPS unique** (Hetzner CPX11 ~5€/mois ou équivalent)

1. Installer Docker + Docker Compose.
2. Copier le dépôt sur le serveur.
3. Remplir `.env.production.microservices` (voir exemple).
4. `docker compose -f docker-compose.prod.yml --env-file .env.production.microservices up -d --build`
5. Reverse proxy **Caddy** ou **Nginx** avec HTTPS → `api.votre-domaine.com` → port 8080.
6. Sur **Vercel** :
   - `MICROSERVICES_PRIMARY=1`
   - `API_GATEWAY_URL=https://api.votre-domaine.com`
   - `NEXT_PUBLIC_API_GATEWAY_URL=https://api.votre-domaine.com`
   - `BFF_SERVICE_TOKEN` = identique au VPS

Durée setup : ~45–60 min (sans compte : création VPS + DNS).

## Alternative

Railway / Fly.io : un service par conteneur, plus cher, moins manuel sur réseau interne.