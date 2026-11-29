# Architecture microservices implémentée (Node.js / Next.js)

> Ce document décrit l’**implémentation réelle** dans `pfe-main/` (Fastify, Docker).  
> L’ancien document `ARCHITECTURE.md` (Spring Boot) est conservé à titre historique / PFE initial.

Voir `microservices.md`, `database-ownership.md`, `demo-guide.md`.

```mermaid
flowchart LR
  Next[Next.js Vercel] --> GW[API Gateway 8080]
  GW --> A[Auth 3001]
  GW --> M[Menu 3002]
  GW --> O[Order 3003]
  GW --> R[Reservation 3004]
  O -->|REST validate-items| M
  O --> Q[RabbitMQ]
```

**Menu canonique** : une seule source `categories` / `products` via Menu Service.

**Statut** : avec `USE_API_GATEWAY=1`, le catalogue live, l’admin catalog (base), les réservations et le checkout QR passent par le gateway. Enrichissement menu (modifiers/i18n), caisse POS complète et stations temps réel restent sur le monolithe jusqu’à migration finale.