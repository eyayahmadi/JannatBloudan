# Documentation API

Chaque microservice expose Swagger UI :

| Service | URL locale |
|---------|------------|
| Auth | http://localhost:3001/docs |
| Menu | http://localhost:3002/docs |
| Order | http://localhost:3003/docs |
| Reservation | http://localhost:3004/docs |
| Gateway | http://localhost:8080/docs |

Les schémas OpenAPI sont générés par Fastify Swagger à partir des routes réellement enregistrées.

Endpoints Next.js historiques : voir `API_ENDPOINTS.md` (monolithe).