# 03 — Architecture Logicielle, Microservices et Coexistence Hybride

## 1. Distinction rigoureuse : Monolithe modulaire vs Architecture hybride actuelle

Conformément à la rigueur exigée, le système **Jannat Bloudan** ne doit **pas** être présenté comme un système 100 % microservices : il s'agit d'une **architecture hybride de transition maîtrisée** :

| Composant / Périmètre | Mode d'exécution réel vérifié | Statut de déploiement & validation |
|---|---|---|
| **Cœur applicatif Next.js 16.4.6 (`app/`, `lib/`, `components/`)** | **108 pages + 167 routes API** assurant l'intégralité du métier (ERP, Caisse, BI, DataOps, MLOps, IA, Événements, Livraison) | **Actif en production Vercel** (`jannat-bloudan.vercel.app`) & validé localement (`202/202` routes, `10 461` req charge) |
| **5 Microservices Fastify (`services/*`) + RabbitMQ** | Découplage des 4 domaines cœur (`auth`, `menu`, `order`, `reservation`) derrière `api-gateway` (`:4000`), activable en mode primaire par variable d'environnement (`lib/microservices/gateway.ts`) | **Compilés (`5/5 tsc` PASS) et validés localement en live (`test:microservices:fault` PASS)** ; manifestes prêts pour Docker Compose (`docker-compose.prod.yml`) et Render (`render.yaml`) — **non déployés automatiquement** |
| **Persistance PostgreSQL / Supabase** | Base relationnelle partagée (`114` tables) + `pgvector` + Storage + Realtime | Source unique de vérité ; schéma SQL complet dans le dépôt, **référence `.env.local` locale à actualiser (`NXDOMAIN`)** |

---

## 2. Architecture logique (en couches)

1. **Couche Présentation (`app/**/page.tsx`, `components/`)** : React 19, Tailwind CSS, Radix UI, Recharts, Leaflet, `I18nProvider` (FR/EN/DE/AR + RTL), bus temps réel `BroadcastChannel`.
2. **Couche Exposition & Sécurité (`app/api/**/route.ts`, `services/api-gateway`)** : validation JWT serveur, contrôle RBAC 8 rôles, en-têtes CSP/HSTS, rate-limiting, corrélation `x-correlation-id`.
3. **Couche Métier & Analytique (`lib/*`, `services/*/src/services`)** : moteurs purs découplés et testables unitairement (`tax`, `caisse`, `bi`, `dataops`, `ml`, `ai/agentops`, `security/hardening`, `supplier-invoices`, `compliance`).
4. **Couche Messagerie & Événements (`RabbitMQ`, `Supabase Realtime`, `BroadcastChannel`)** : découplage asynchrone des événements de commande (`jannat.orders` / `order.events` / `order.events.dlq`) et diffusion temps réel vers les écrans KDS/salle/catalogue.
5. **Couche Persistance (`PostgreSQL/Supabase`, `pgvector`, `Storage`, `Redis` optionnel)** : transactions ACID, 27 RPC SQL, 64 triggers, 70 politiques RLS.

---

## 3. Architecture des 5 microservices Fastify (`services/`)

| Microservice | Port | Fichiers clés vérifiés | Dépendances externes | Mécanismes de sécurité & résilience |
|---|---:|---|---|---|
| **`api-gateway`** | `4000` | `server.ts`, `proxy.ts`, `auth-hook.ts` | Les 4 services amont | Sonde live `/ready`, propagation `x-correlation-id`, `try/catch` amont retournant `503 UPSTREAM_UNAVAILABLE` (isolation de panne prouvée) |
| **`auth-service`** | `4001` | `server.ts`, `middleware/jwt.ts` | PostgreSQL (`pg`) | `verifyBearer` sur `GET /users/:id` + contrôle anti-IDOR (soi-même ou `admin`/`manager`/`staff`) |
| **`menu-service`** | `4002` | `server.ts`, `routes/menu.ts`, `repositories/{catalog,menu-extras}.ts`, `middleware/internal.ts` | PostgreSQL (`pg`) | Allowlist SQL stricte `ALLOWED_PRODUCT_UPDATE_FIELDS`, stock par défaut `100`, endpoint `/health` |
| **`order-service`** | `4003` | `server.ts`, `routes/orders.ts`, `services/create-qr-order.ts`, `clients/menu-client.ts`, `events/{rabbitmq,consumer}.ts` | PostgreSQL (`pg`), `menu-service`, RabbitMQ (`amqplib`) | Liste blanche statuts, appel REST vers `menu-service`, topic durable `jannat.orders` + queue durable `order.events` + **DLQ `order.events.dlq`** |
| **`reservation-service`** | `4004` | `server.ts` | PostgreSQL (`pg`) | Liste blanche statuts, bornes convives, démarrage tolérant si DB absente, `x-correlation-id` |

### Propriété & isolation des données
Actuellement, les microservices partagent la même base PostgreSQL/Supabase (*Shared Database pattern*) afin de préserver la cohérence transactionnelle immédiate avec les 167 routes Next.js et éviter une duplication risquée des données financières. Chaque service n'accède toutefois qu'à son périmètre logique (`users`, `products`/`categories`, `orders`/`order_items`/`tables`, `reservations`).

---

## 4. Comparaison argumentée : Monolithe initial vs Architecture hybride actuelle

| Critère | Monolithe Next.js initial (Cycle 1–2) | Architecture hybride actuelle (Cycle 3–5) |
|---|---|---|
| **Vitesse d'itération terrain** | Très élevée (un seul dépôt, un seul déploiement Vercel) | Préservée sur les modules ERP/BI/IA via Next.js |
| **Isolation des pannes** | Une erreur non gérée ou saturation impacte tout le serveur | Prouvée sur les 4 domaines découplés : l'arrêt de `reservation-service` laisse `auth-service` sain (`test:microservices:fault`) |
| **Scalabilité ciblée** | Horizontale globale uniquement | Possibilité de scaler indépendamment `menu-service` (forte lecture) ou `order-service` (pics ven/sam) |
| **Traitement asynchrone** | Appels HTTP synchrones ou *fire-and-forget* | Broker **RabbitMQ** persistant avec routage `order.*` et **Dead Letter Queue** |
| **Complexité d'exploitation** | Faible (1 build) | Modérée et maîtrisée (Docker Compose, `render.yaml`, CI multi-jobs) |

---

## 5. Architecture physique et de déploiement

- **Frontend / API Next.js** : Vercel (production sans `output: "standalone"` afin d'éviter l'erreur Turbopack `next-server.js.nft.json` documentée dans `next.config.mjs` et commit `3f9f143`) ou conteneur Docker (`DOCKER_BUILD=1`, `Dockerfile` multi-étapes).
- **Microservices & Broker** : conteneurs Docker Node 22 (`services/*/Dockerfile`) orchestrés par `docker-compose.yml` (dev), `docker-compose.prod.yml` (prod), `infrastructure/monitoring/docker-compose.monitoring.yml` (Watchtower optionnel), reverse proxy `infrastructure/caddy/Caddyfile.example` ou déploiement PaaS via `render.yaml`.
- **Base de données & Stockage** : Supabase Cloud (UE `eu-west-1`, Session Pooler IPv4 `:5432` recommandé).
