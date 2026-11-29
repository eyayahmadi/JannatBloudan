# Propriété des données

## Cible locale (Docker Compose)

Chaque service reçoit sa variable `*_DATABASE_URL`. Pour la démo sans migration, **les quatre URLs peuvent pointer vers le même Postgres Supabase** ; l’ownership est alors **logique** (code n’accède qu’aux tables de son domaine).

| Service | Tables principales (ownership) |
|---------|-------------------------------|
| Auth | `profiles`, rôles staff (évolution) |
| Menu | `categories`, `products`, variantes liées au catalogue |
| Order | `orders`, `order_items`, `restaurant_tables`, sessions |
| Reservation | `table_reservations` |

## Interdictions

- Pas de jointures SQL inter-services.
- Order Service : **interdit** de lire `products` en direct ; utiliser l’API Menu.

## Production Supabase

- Aucune seed destructive ni migration historique automatique.
- Séparation physique (bases ou rôles Postgres restreints) : **plan revu + approbation explicite**.

## Snapshots commande

Les lignes `order_items` conservent `product_name`, `unit_price`, etc., pour l’historique facturation.