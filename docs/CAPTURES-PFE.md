# Checklist captures — rapport & soutenance

## Production (Vercel)

1. Page d’accueil + menu public
2. `/api/menu/health` — `menu_source: live-catalog`, compteurs catégories/produits
3. Admin → Menu → liste produits (preuve menu canonique)
4. QR `/table/[n]/menu` — navigation + icône **chicha** (fumée)
5. Checkout QR test (table démo)

## Microservices (local Docker)

6. `docker compose ps`
7. Swagger : `localhost:8080/docs`, `3001`–`3004/docs`
8. `GET localhost:8080/api/menu` → `"source": "menu-service"`
9. RabbitMQ `localhost:15672` après commande test
10. `docker compose stop reservation-service` → menu encore OK

## Commandes

```powershell
cd pfe-main
npm run build
docker compose --env-file .env.microservices ps
```

## Scénario soutenance (5 min)

1. Montrer prod Vercel + health menu live.
2. Admin modifie prix → refresh QR sans redeploy.
3. Optionnel : stack Docker + gateway + une commande test.
4. Schémas : `docs/architecture-microservices.md`.