# Chapitre 4 — Architecture Logicielle, Microservices et Modélisation de la Base de Données

## 1. Choix d'une architecture hybride pragmatique

Le dépôt [`pfe-main/`](file:///c:/Users/MSI/Downloads/pfe-main/pfe-main) met en œuvre une **architecture hybride évolutive** combinant :
1. **Un cœur web & API modulaire Next.js 16.4.6 (App Router, React 19, TypeScript strict, Turbopack)** hébergeant **108 pages** et **167 routes API** (202 routes compilées), déployable sur Vercel ou conteneur standalone Docker (`DOCKER_BUILD=1`).
2. **Une couche de 5 microservices découplés Fastify / TypeScript** (`services/`) orchestrée par un **API Gateway** et couplée à un broker asynchrone **RabbitMQ**, activable en mode primaire via `lib/microservices/gateway.ts` (`isMicroservicesPrimary()`).
3. **Une source unique de vérité PostgreSQL / Supabase** enrichie de `pgvector` (embeddings 1536 dimensions), de Supabase Storage (images produits), de Supabase Realtime et d'un bus client `BroadcastChannel` (`lib/realtime/bus.ts`).

Ce choix architectural évite le piège de la sur-ingénierie précoce (tout réécrire en vingt microservices inutiles) tout en démontrant la capacité à isoler les domaines critiques à forte charge (Authentification, Catalogue, Commandes, Réservations).

---

## 2. Vue d'ensemble de l'architecture globale

```mermaid
flowchart TB
  subgraph Clients["Couche Présentation (108 pages · 4 langues FR/EN/DE/AR + RTL)"]
    PUB["Site Public & Menu (/menu, /events, /reservation)"]
    QR["Menu QR Mobile (/table/[id]/menu)"]
    OPS["Interfaces Opérationnelles (/server, /pos, /caisse, /kitchen, /bar, /shisha, /driver)"]
    ADM["Portail Direction (/admin, /admin/bi, /admin/ops-hub, /admin/ai/*)"]
  end

  subgraph WebCore["Next.js 16.4.6 App Router (167 API Routes)"]
    GUARD["Couche Auth/RBAC & Hardening OWASP (lib/auth, lib/security)"]
    ERP["Logique Métier ERP, Caisse, TVA, OCR, Crédits"]
    BI["BI Studio · DataOps · MLOps · AgentOps"]
  end

  subgraph Micro["Couche Microservices Fastify (services/)"]
    GW["api-gateway (:4000) · /ready · x-correlation-id · 503 isolé"]
    S1["auth-service (:4001) · JWT & /users/:id"]
    S2["menu-service (:4002) · Allowlist SQL"]
    S3["order-service (:4003) · Commandes QR & Statuts"]
    S4["reservation-service (:4004) · Réservations"]
    RMQ(("RabbitMQ · Exchange jannat.orders + DLQ"))
  end

  subgraph Data["Persistance & Stockage"]
    PG[("PostgreSQL / Supabase (114 tables · 70 RLS · 64 triggers)")]
    VEC[("pgvector (client_memory_embeddings 1536d)")]
    STG[("Supabase Storage (menu-product-images)")]
    RED[("Redis optionnel (chat_sessions)")]
  end

  PUB & QR & OPS & ADM --> GUARD
  GUARD --> ERP & BI
  ERP --> PG & STG
  BI --> PG & VEC & RED
  ERP -. "Mode microservices primaire" .-> GW
  GW --> S1 & S2 & S3 & S4
  S3 --> RMQ
  S1 & S2 & S3 & S4 --> PG
```

---

## 3. Architecture détaillée des 5 microservices et résilience

| Service (`services/*`) | Port | Responsabilités & Contrats clés `[CODE VÉRIFIÉ]` | Mécanismes de sécurité & résilience |
|---|---:|---|---|
| **`api-gateway`** | `4000` | Reverse proxy REST (`/api/auth`, `/api/menu`, `/api/orders`, `/api/reservations`, `/api/stations`), propagation `x-correlation-id`, agrégation `/health` et `/ready` | `try/catch` amont retournant **`HTTP 503 UPSTREAM_UNAVAILABLE`** sans faire tomber les autres services ; sondage live des 4 services dans `/ready` |
| **`auth-service`** | `4001` | Authentification JWT, profil utilisateur `GET /users/:id`, validation token | Middleware `verifyBearer` + contrôle anti-IDOR (utilisateur lui-même ou rôle admin/manager/staff) |
| **`menu-service`** | `4002` | Lecture/mutation catalogue produits, catégories, extras et stock | Liste blanche SQL stricte `ALLOWED_PRODUCT_UPDATE_FIELDS` (anti-injection colonne), défaut `stock_quantity = 100` pour produits disponibles |
| **`order-service`** | `4003` | Création commandes QR (`create-qr-order.ts`), vérification menu via `menu-client.ts`, publication/consommation événements | Liste blanche des statuts, publication RabbitMQ persistante sur topic durable `jannat.orders` (`order.*`), queue durable `order.events` et **Dead Letter Queue `order.events.dlq`** (`services/order-service/src/events/rabbitmq.ts`) |
| **`reservation-service`** | `4004` | Création/consultation/mise à jour réservations de tables | Liste blanche des statuts, bornes du nombre de convives, démarrage propre si DB non configurée, `x-correlation-id` |

**Preuve expérimentale de résilience** : le test automatisé [`scripts/test-microservices-fault-isolation.mjs`](file:///c:/Users/MSI/Downloads/pfe-main/pfe-main/scripts/test-microservices-fault-isolation.mjs) démarre en conditions réelles `auth-service`, `reservation-service` et `api-gateway`, puis **tue brutalement `reservation-service`** : l'API Gateway retourne immédiatement `503 UPSTREAM_UNAVAILABLE` sur `/api/reservations` tout en maintenant `/api/auth` parfaitement opérationnel (**PASS en 2,43 s**).

---

## 4. Architecture de la base de données PostgreSQL / Supabase

L'inventaire en lecture seule des **96 scripts SQL** (`docs/DATABASE_SCHEMA.sql`, `scripts/01-...` à `42+`, `supabase/migrations/`) révèle un schéma riche de **114 tables uniques**, **70 politiques Row Level Security (`CREATE POLICY`)** et **64 triggers PostgreSQL (`CREATE TRIGGER`)**, structuré en **10 domaines de données** :

| Domaine de données | Tables représentatives vérifiées dans les scripts SQL |
|---|---|
| **1. Identité, RBAC & Personnel** | `users`, `profiles`, `user_roles`, `staff`, `staff_profiles`, `shifts`, `attendance` |
| **2. Catalogue & Merchandising** | `categories`, `products`, `product_variant_groups`, `product_variants`, `product_modifier_groups`, `product_modifiers`, `product_recommendations`, `menu_homepage_sections`, `menu_items`, `menu_item_variants`, `menu_item_addons` |
| **3. Tables, Sessions & QR** | `restaurants`, `restaurant_tables`, `tables`, `table_sessions`, `guest_sessions`, `table_session_merges`, `table_session_transfers`, `table_transfers`, `table_alerts` |
| **4. Commandes, KDS & Livraison** | `orders`, `order_items`, `order_item_refusals`, `order_tracking`, `station_availability`, `station_availability_log`, `drivers`, `delivery_zones`, `delivery_trackings` |
| **5. Caisse, Facturation & Crédits** | `invoices`, `invoice_items`, `invoice_offer_redemptions`, `payments`, `cash_register_movements`, `cash_day_closings`, `external_cash_incomes`, `employee_advances`, `client_credit_limits`, `client_credit_payments`, `client_credit_reminders`, `finance_tax_settings`, `expenses`, `expense_categories`, `budgets` |
| **6. Stocks, Achats & Fournisseurs** | `ingredients`, `product_ingredients`, `inventory_items`, `inventory_transactions`, `stock_movements`, `suppliers`, `supplier_invoices`, `supplier_invoice_items`, `purchases`, `reorder_requests`, `purchase_recommendation_log`, `purchase_notification_seen` |
| **7. Réservations & Événements** | `reservations`, `table_reservations`, `reservation_reminders`, `events`, `event_packages`, `event_bookings`, `event_reservations`, `event_tickets`, `event_waitlist`, `event_requests`, `event_quotes`, `event_preparation_items`, `event_assignments`, `private_event_status_history`, `event_notification_log`, `event_reminder_log` |
| **8. CRM, Fidélité, Avis & Marketing** | `reviews`, `promotions`, `promotional_offers`, `coupons`, `loyalty_accounts`, `loyalty_points`, `loyalty_rewards`, `loyalty_transactions`, `notifications`, `user_addresses`, `user_preferences`, `user_interactions`, `customer_journey_events`, `ab_tests`, `ab_test_variants`, `ab_test_results` |
| **9. BI, IA, RAG & Observabilité ML** | `daily_metrics`, `product_analytics`, `sales_reports`, `agent_executions`, `agent_decisions`, `agent_feedback`, `ai_recommendations`, `anomalies_detected`, `caisse_intelligence_alerts`, `client_memory`, `client_memory_embeddings` (`pgvector` 1536d), `chat_sessions`, `model_registry`, `model_versions` |
| **10. Audit, Traduction & Gouvernance** | `audit_logs`, `translation_cache`, `restaurant_settings`, `integrations`, `schema_migrations` |

### Schéma Entité-Relation simplifié du noyau transactionnel & analytique

```mermaid
erDiagram
  CATEGORIES ||--o{ PRODUCTS : "contient"
  PRODUCTS ||--o{ PRODUCT_VARIANTS : "propose"
  PRODUCTS ||--o{ PRODUCT_MODIFIERS : "accepte"
  RESTAURANT_TABLES ||--o{ TABLE_SESSIONS : "ouvre"
  TABLE_SESSIONS ||--o{ ORDERS : "regroupe"
  ORDERS ||--|{ ORDER_ITEMS : "détaille"
  PRODUCTS ||--o{ ORDER_ITEMS : "référence"
  ORDERS ||--o| INVOICES : "génère"
  INVOICES ||--o{ PAYMENTS : "encaisse"
  USERS ||--o{ AUDIT_LOGS : "trace"
  USERS ||--o{ AGENT_EXECUTIONS : "déclenche"
  CLIENT_MEMORY ||--o{ CLIENT_MEMORY_EMBEDDINGS : "vectorise_1536d"
```

---

## 5. Architecture de synchronisation temps réel du catalogue (Source unique)

Un défaut critique d'incohérence entre l'interface Admin et les interfaces consommatrices (Site public, QR, Serveur, POS, Livraison) a été résolu par une chaîne multi-couches vérifiée (`test:menu-i18n` : **7/7 PASS**) :
1. **Côté serveur** : toutes les mutations produits/catégories appellent `invalidateMenuCache()` et `GET /api/menu` sert `Cache-Control: no-store, no-cache, must-revalidate`, `CDN-Cache-Control: no-store`, `Vercel-CDN-Cache-Control: no-store`.
2. **Côté navigateur** : `lib/realtime/bus.ts` diffuse l'invalidation entre onglets via `BroadcastChannel` (avec repli `localStorage` `storage` event) et `visibilitychange` déclenche un rafraîchissement à la reprise d'onglet avec paramètre cache-busting `&_=` et `locale` active.
3. **Côté stock** : tout nouveau produit créé disponible reçoit par défaut `stock_quantity = 100` (évitant le blocage silencieux en rupture `0`).
