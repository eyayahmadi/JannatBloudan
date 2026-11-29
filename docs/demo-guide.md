# Guide de démonstration (rapport PFE)

## Prérequis

- Docker Desktop
- Fichier `.env.microservices` (copie de `.env.microservices.example`) avec URLs Postgres lecture/écriture **de test** de préférence

## Commandes

```bash
cd pfe-main
docker compose --env-file .env.microservices up --build -d
docker compose ps
npm run microservices:smoke
```

## Captures d’écran recommandées

1. `docker compose ps` — 6 conteneurs (gateway, 4 services, rabbitmq)
2. Swagger : `localhost:3001/docs` … `3004/docs` et `8080/docs`
3. `GET http://localhost:8080/api/menu` — JSON `source: menu-service`
4. Création produit via Menu Service (admin) puis même produit visible QR (après branchement gateway menu)
5. `POST http://localhost:8080/api/orders` avec `productId` valide — commande créée
6. RabbitMQ UI : `http://localhost:15672` (guest/guest) — message `order.created`
7. `docker compose stop reservation-service` — menu toujours OK
8. `docker compose start reservation-service`
9. `docker compose build menu-service` sans rebuild des autres

## Frontend

```env
USE_API_GATEWAY=1
NEXT_PUBLIC_API_GATEWAY_URL=http://localhost:8080
```

Avec `USE_API_GATEWAY=1` : menu live, admin catalog (base), réservations, checkout QR.

## Critères d’acceptation

Voir `testing.md`. Caisse / modifiers / i18n menu enrichi : monolithe — voir `DEMARRAGE-MAINTENANT.md`.