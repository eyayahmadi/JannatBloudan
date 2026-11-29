# Communication inter-services

## Synchrone (REST)

```mermaid
sequenceDiagram
  participant C as Client QR
  participant GW as API Gateway
  participant M as Menu Service
  participant O as Order Service
  C->>GW: POST /api/orders
  GW->>O: POST /orders
  O->>M: POST /internal/validate-items
  M-->>O: prix + disponibilité
  O->>O: INSERT orders + items
  O-->>GW: 201
  GW-->>C: 201
```

## Asynchrone (RabbitMQ)

- **Publisher** : Order Service après commit transaction.
- **Routing key** : `order.created`.
- **Queue** : `order.events` (durable).

Les tableaux de bord cuisine/bar/chicha continuent de s’appuyer sur l’Order Service (polling / existant) ; consommateurs RabbitMQ optionnels pour notifications.

## Défaillance

Si Menu Service indisponible : création de commande **échoue** (pas de fallback menu local).