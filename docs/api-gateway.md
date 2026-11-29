# API Gateway

Port **8080**. Aucune logique métier ; routage HTTP uniquement.

| Préfixe public | Service | Chemin amont |
|----------------|---------|--------------|
| `/api/menu` | Menu | `/menu` |
| `/api/categories` | Menu | `/categories` |
| `/api/products` | Menu | `/products` |
| `/api/orders` | Order | `/orders` |
| `/api/tables` | Order | `/tables` |
| `/api/reservations` | Reservation | `/reservations` |
| `/api/auth` | Auth | `/auth` |
| `/api/users` | Auth | `/users` |

Fonctions : CORS, rate limiting (300 req/min), `x-correlation-id`, timeouts via Undici.

**À renforcer** : validation JWT centralisée avant routes admin (Auth Service).