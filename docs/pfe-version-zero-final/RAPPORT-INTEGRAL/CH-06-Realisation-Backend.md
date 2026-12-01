# Chapitre 6 — Réalisation : backend, API et persistance

## 6.1 Paradigme App Router

Chaque capacité HTTP est un **route handler** `route.ts` exportant `GET`/`POST`/etc. La logique métier est déléguée à `lib/` pour testabilité et réutilisation. **167 routes** documentées fichier par fichier dans `../04-API-FICHES/`.

## 6.2 Autorisation

Les routes d'administration sensibles appellent `requireAdmin()` `[C]` `lib/auth/admin-api.ts`. Les tests RBAC `[D]` couvrent un échantillon représentatif des endpoints admin/BI/forecast.

## 6.3 Persistance et RPC

Au-delà des requêtes Supabase client, des **fonctions PostgreSQL** assurent l'intégrité :

- `insert_table_order_with_items` (QR transactionnel) ;
- triggers `sync_order_from_items`, `auto_dispatch_station` ;
- `recompute_invoice_credit_state` pour le crédit client.

Ces mécanismes doivent apparaître au mémoire dans des **encadrés techniques** — ils distinguent le projet d'une application CRUD générée.

## 6.4 Catalogue API

L'index `04-API-FICHES/00-INDEX-API.md` classe les routes par domaine (finance, analytique, ia, operations, etc.). Les fiches approfondies incluent extraits sources pour : `orders/qr`, `caisse/payment`, `admin/bi`, `chatbot`, `payments/stripe`, `admin/ops-hub` — `99-API-APPROFONDIES-CRITIQUES.md`.

## 6.5 Communication événementielle

RabbitMQ est utilisé dans la stack microservices order-service. Le diagramme `rabbitmq-flux.mmd` décrit le patron générique ; le détail des bindings doit être confirmé par lecture de `services/order-service` si le jury approfondit l'option distribuée.

## 6.6 Conclusion

Le backend combine **handlers fins** et **règles riches** en bibliothèque et en SQL. La traçabilité API complète est fournie en annexe pour éviter un chapitre 6 illisible de plusieurs centaines de pages — chaque route reste néanmoins **documentée** dans les fiches générées.