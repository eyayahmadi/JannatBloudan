# Décisions d’architecture (ADR)

## ADR-01 — Fastify plutôt que NestJS

**Contexte** : monolithe Next.js déjà en TypeScript ; besoin de services légers et indépendants.

**Décision** : Fastify + `@fastify/swagger` par service.

**Conséquences** : boot rapide, peu de magie ; pas de DI framework.

## ADR-02 — Supabase Postgres en transition

**Décision** : propriété logique par service, une URL par service ; en prod une seule instance jusqu’à migration approuvée.

## ADR-03 — Validation commande via API Menu

**Décision** : `POST /internal/validate-items` ; interdiction de SQL cross-domaine depuis Order.

## ADR-04 — RabbitMQ pour OrderCreated

**Décision** : exchange topic `jannat.orders` ; DLQ `order.events.dlq` ; pas de file sans consommateur métier (projections stations = phase suivante).

## ADR-05 — Frontend Vercel inchangé

**Décision** : flag `USE_API_GATEWAY` pour bascule progressive ; pas de hébergement RabbitMQ sur Vercel.