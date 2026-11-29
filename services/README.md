# Microservices Jannat

Services indépendants sous `services/` :

| Dossier | Port |
|---------|------|
| `auth-service` | 3001 |
| `menu-service` | 3002 |
| `order-service` | 3003 |
| `reservation-service` | 3004 |
| `api-gateway` | 8080 |

Démarrage recommandé : `docker compose` depuis la racine `pfe-main/`.

Développement unitaire :

```bash
cd services/menu-service
cp .env.example .env
npm install
npm run dev
```