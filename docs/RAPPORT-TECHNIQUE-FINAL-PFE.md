# Dossier Technique Final PFE — Plateforme ERP, Microservices & BI Temps Réel « Jannat Bloudan »

> **Document de référence pour le rapport de Projet de Fin d'Études (PFE) et la soutenance.**
> Toutes les architectures, métriques, résultats de tests et états de déploiement décrits ci-dessous correspondent strictement à l'implémentation réelle vérifiée dans le dépôt local.

---

## 1. Synthèse de l'état du projet (Transparence académique)

| Périmètre | Implémenté & testé localement | Prêt pour déploiement production | Déjà déployé en production |
| --- | :---: | :---: | :---: |
| Frontend Next.js 16 (Site public, Menu QR, POS, Caisse, Serveur, KDS/Bar/Chicha, Admin, Studio BI, Copilot IA) | ✅ Oui (202+ routes compilées) | ✅ Oui (`next build` PASS) | ✅ Version précédente sur Vercel (en attente de votre `git push` final) |
| Synchronisation canonique du menu + i18n 4 langues (FR/EN/DE/AR RTL) | ✅ Oui (testé) | ✅ Oui | ⏳ Après votre `git push` |
| Studio BI Interactif & Décisions Temps Réel (`/admin/bi`, `/api/admin/bi`) | ✅ Oui (testé) | ✅ Oui | ⏳ Après votre `git push` |
| Sécurité JWT (`auth.getUser()`) & couverture RBAC 100 % des routes sensibles | ✅ Oui (15 tests RBAC + 19 E2E) | ✅ Oui | ⏳ Après votre `git push` |
| 5 Microservices Fastify + API Gateway + Swagger/OpenAPI + RabbitMQ + Dockerfiles | ✅ Oui (5/5 compilés + test d'isolation de panne live PASS) | ✅ Oui (`render.yaml`, `docker-compose.prod.yml`, `.env.production.microservices.example`) | ⏳ À activer sur Render/VPS + variables Vercel (`USE_API_GATEWAY=1`) |

---

## 2. Architecture Générale (ERP + Microservices + Collecte BI)

```mermaid
flowchart LR
  subgraph Clients["Interfaces Clients & Staff (Next.js 16 / React 19 / Tailwind v4)"]
    WEB["Site Public & Menu (/menu)"]
    QR["Menu QR Table (/table/[id]/menu)"]
    STAFF["Serveur, POS, Caisse, KDS, Bar, Chicha"]
    ADMIN["Portail Admin + Studio BI (/admin/bi) + Copilot IA"]
  end

  subgraph BFF["Next.js App Router (BFF / Routes API & SSE/Realtime)"]
    NEXTAPI["/api/menu, /api/admin/bi, /api/chatbot, /api/ai/*, /api/caisse/*"]
    GWCLIENT["lib/microservices/* (USE_API_GATEWAY / MICROSERVICES_PRIMARY)"]
  end

  subgraph Microservices["Stack Microservices Conteneurisée (Fastify + Docker)"]
    GW["API Gateway (:8080)\nCORS · Rate-Limit · Auth Hook · Correlation-ID · /ready"]
    AUTH["Auth Service (:3001)\nJWT · Profils · Rôles"]
    MENU["Menu Service (:3002)\nCatalogue canonique · Validation prix interne"]
    ORDER["Order Service (:3003)\nCommandes QR · Stations · Transactions SQL"]
    RES["Reservation Service (:3004)\nDisponibilités · Anti-conflits"]
    MQ["RabbitMQ (:5672 / :15672)\nÉvénements order.created / order.status_changed"]
  end

  subgraph Data["Données & Services Managés"]
    DB[("PostgreSQL / Supabase\nRLS + Realtime")]
    STRIPE["Stripe Paiements"]
    TR["DeepL / Seed i18n"]
  end

  WEB & QR & STAFF & ADMIN --> NEXTAPI
  NEXTAPI --> GWCLIENT
  GWCLIENT --> GW
  NEXTAPI --> DB
  GW --> AUTH & MENU & ORDER & RES
  ORDER -->|"HTTP + INTERNAL_SERVICE_TOKEN"| MENU
  ORDER --> MQ
  AUTH & MENU & ORDER & RES --> DB
  NEXTAPI --> STRIPE & TR
```

---

## 3. Architecture Microservices & Isolation de Pannes

### 3.1 Responsabilités & Propriété des Données

```mermaid
flowchart TD
  GW["api-gateway (:8080)\nSwagger /docs · /health · /ready · 503 maîtrisé"]
  GW --> AUTH["auth-service (:3001)\nTables: profiles / users (Auth JWT + Anti-IDOR)"]
  GW --> MENU["menu-service (:3002)\nTables: categories, products, variants, modifiers"]
  GW --> ORDER["order-service (:3003)\nTables: orders, order_items, restaurant_tables"]
  GW --> RES["reservation-service (:3004)\nTable: table_reservations"]
  ORDER -->|"POST /internal/validate-items"| MENU
  ORDER -->|"AMQP Topic"| RMQ["RabbitMQ\norder.created · order.status_changed"]
```

> **Note d'honnêteté sur les données** : dans la configuration actuelle, tous les microservices partagent l'instance PostgreSQL Supabase existante (pour préserver les données de production sans duplication), avec une **propriété logique par domaine** (`DATABASE_URL` dédiée par service permettant une séparation physique ultérieure sans réécriture).

### 3.2 Séquence 1 — Commande QR Table avec validation inter-services & RabbitMQ

```mermaid
sequenceDiagram
  actor Client
  participant QR as Menu QR (/table/[id]/menu)
  participant GW as API Gateway (:8080)
  participant ORD as Order Service (:3003)
  participant MNU as Menu Service (:3002)
  participant DB as PostgreSQL / Supabase
  participant MQ as RabbitMQ

  Client->>QR: Sélectionne plats + variantes + extras
  QR->>GW: POST /api/orders/qr
  GW->>ORD: Forward + x-correlation-id
  ORD->>MNU: POST /internal/validate-items (x-internal-token)
  MNU->>DB: Vérifie existence, prix canoniques et disponibilité
  MNU-->>ORD: Prix validés serveur + station (KITCHEN/BAR/SHISHA)
  ORD->>DB: Transaction SQL (BEGIN → INSERT orders & order_items → COMMIT)
  ORD->>MQ: Publish order.created
  ORD-->>GW: 201 Created (order_number, total, items)
  GW-->>QR: 201 Created
  QR-->>Client: Confirmation + suivi en temps réel
```

### 3.3 Séquence 2 — Modification Menu Admin & Synchronisation Canonique

```mermaid
sequenceDiagram
  actor Admin
  participant UI as Admin Menu CMS (/admin/menu/products)
  participant API as /api/admin/products
  participant DB as PostgreSQL / Supabase
  participant BUS as Realtime Bus (BroadcastChannel + Storage)
  participant VIEWS as Client / QR / Serveur / POS

  Admin->>UI: Crée ou modifie un produit (prix, dispo, stock, nom AR)
  UI->>API: POST/PATCH /api/admin/products (RBAC requireAdmin)
  API->>DB: UPDATE products (stock auto >= 100 si Disponible)
  API->>API: invalidateMenuCache() (revalidateTag + revalidatePath)
  API-->>UI: 200 OK
  UI->>BUS: invalidateMenuCacheClient() → dispatchRealtimeRefresh("menu")
  BUS-->>VIEWS: Notification instantanée inter-onglets
  VIEWS->>API: GET /api/menu?include_unavailable=1&locale={fr|en|de|ar}&_={ts}
  API-->>VIEWS: Catalogue canonique localisé (0 cache périmé)
```

---

## 4. Architecture de Déploiement Production

```mermaid
flowchart LR
  USER["Navigateurs Clients & Staff (HTTPS)"] --> VERCEL["Vercel\nNext.js 16 Frontend + BFF\nUSE_API_GATEWAY=1"]
  VERCEL -->|"HTTPS + CORS strict"| RENDER["Render / VPS Docker Prod\nAPI Gateway (:8080)"]
  subgraph PrivateNet["Réseau Privé Microservices"]
    RENDER --> S1["auth-service (:3001)"]
    RENDER --> S2["menu-service (:3002)"]
    RENDER --> S3["order-service (:3003)"]
    RENDER --> S4["reservation-service (:3004)"]
    S3 --> AMQP["RabbitMQ / CloudAMQP"]
  end
  S1 & S2 & S3 & S4 --> SUPA[("Supabase PostgreSQL + Auth + Storage")]
```

Fichiers de déploiement prêts dans le dépôt :
- `docker-compose.yml` (développement local)
- `docker-compose.prod.yml` (production VPS avec `restart: unless-stopped`, réseau privé interne et healthchecks stricts)
- `render.yaml` (Blueprint Render prêt à l'import en 1 clic)
- `.env.production.microservices.example` (modèle de variables production + variables Vercel)

---

## 5. Sécurité & Matrice RBAC (8 Rôles)

- **Rôles canoniques** (`lib/auth/roles.ts`) : `ADMIN`, `MANAGER`, `SERVER`, `CASHIER`, `KITCHEN`, `BAR`, `SHISHA`, `CLIENT`.
- **Validation JWT serveur** : `lib/auth/admin-api.ts` utilise `supabase.auth.getUser()` (validation cryptographique serveur, jamais `getSession()` seul).
- **Couverture RBAC 100 % vérifiée** : toutes les routes sous `/api/admin/*`, `/api/caisse/*`, `/api/staff/*`, `/api/stock/*`, `/api/expenses/*`, `/api/settings`, `/api/pos/*`, `/api/agents/*`, `/api/ai/coordinator`, `/api/ai/analytics`, `/api/invoices/[id]` (`PATCH`/`DELETE`), `/api/products` (`POST`/`PATCH`/`DELETE`) et `/api/chatbot` (`role=admin`).
- **Corrections sécurité microservices** :
  - `menu-service` `PATCH /products/:id` : remplacement de la blocklist par une **allowlist stricte de colonnes** (élimination du risque d'injection SQL sur les noms de colonnes).
  - `auth-service` `GET /users/:id` : ajout de la vérification `Authorization: Bearer` + contrôle propriétaire/rôle privilégié (correction IDOR).
  - `api-gateway` : gestion `try/catch` sur tous les appels upstream (`503 UPSTREAM_UNAVAILABLE` + `x-correlation-id`, jamais de crash `500` ni de fuite de stack trace).
  - `.gitignore` exclut `.env*`, `.env.local` et `.env.microservices`.

---

## 6. Collecte ERP, Studio BI, DevOps · DataOps · MLOps & Décision Temps Réel

- **Studio BI** : `/admin/bi` et `/admin/ai/analytics` · **API** : `GET /api/admin/bi` (protégée `ADMIN`/`STAFF`).
- **Cockpit DevOps · DataOps · MLOps** : `/admin/ops-hub` · **API** : `GET / POST /api/admin/ops-hub` (protégée `ADMIN`/`STAFF`).
- **Pipeline DevOps CI/CD** : `.github/workflows/ci-cd.yml` (3 jobs : Frontend + TypeScript + Security/BI/Ops tests + Next Build, Build des 5 Microservices + test live d'isolation de pannes, et validation `docker compose config` Dev & Prod).
- **DataOps & Feature Store IA** : audit qualité 4 axes (*Complétude, Fraîcheur, Cohérence, Validité* → Score 0–100 + Grade A–D) et extraction temps réel de 7 features normalisées (`demand_velocity_delta_pct`, `avg_basket_eur`, `stock_rupture_risk_idx`, `qr_channel_adoption_pct`, `order_cancellation_rate_pct`, `operating_expense_ratio_pct`, `kds_kitchen_load_share_pct`) transmises aux 5 agents IA.
- **MLOps & Prise de Décision** : registre versionné des 5 modèles/agents IA (confiance %, score de drift, latence ms), déclenchement live en 1 clic du pipeline *ERP → DataOps → Feature Store → Multi-Agents → Consensus Décisionnel* avec trace chronométrée par étape.
- **8 collecteurs ERP tracés** : `orders`, `order_items`, `products`, `payments`, `expenses`, `ingredients`, `restaurant_tables`, `reservations`.
- **Exploration libre (`Métrique × Dimension × Visualisation`)** :
  - 5 KPIs : Chiffre d'affaires (€), Commandes, Panier moyen (€), Quantités vendues, Marge estimée (€).
  - 8 dimensions : Jour, Heure (0h–23h), Jour de semaine, Catégorie, Produit (Menu Engineering), Canal ERP, Station, Mode de paiement.
  - 10 graphiques Recharts + recommandation IA automatique : Combiné, Aire, Courbe, Histogramme, Barres classées, Donut, Matrice BCG/Menu Engineering (Scatter), Radar, Heatmap Jour × Tranche horaire, Tableau + Export CSV.
- **Décisions temps réel** : alertes ruptures stock, pics horaires staffing, plats Stars à promouvoir, catégories faibles, dérive annulations/dépenses — avec lien direct vers l'écran ERP d'action.

---

## 7. Résultats Réels des Tests Exécutés (Mesurés localement)

### 7.1 Tests Unitaires, Sécurité, Sync Menu, BI & Isolation Microservices

Commande : `npm run test:all` + `npm run typecheck` + build des 5 microservices

| Suite | Résultat réel | Couverture |
| --- | :---: | --- |
| `test:tax` (`scripts/test-tax.mjs`) | **3/3 PASS** | Calcul TVA TTC/HT 19% |
| `test:invoice-remaining` (`scripts/test-invoice-remaining.mjs`) | **5/5 PASS** | Facturation & paiements partiels |
| `test:prep-ticket` (`scripts/test-prep-ticket.mjs`) | **7/7 PASS** | Tickets cuisine/bar bilingues DE/AR |
| `test:security` (`scripts/test-rbac-and-guards.mjs`) | **15/15 PASS** | 100 % routes protégées + JWT + absence fuite `SERVICE_ROLE` |
| `test:menu-i18n` (`scripts/test-menu-sync-and-i18n.mjs`) | **7/7 PASS** | Sync inter-onglets, stock défaut, cache, localisation 4 langues |
| `test:bi` (`scripts/test-bi-engine.mjs`) | **5/5 PASS** | Moteur BI, Menu Engineering, décisions, recommandation graphique |
| `test:microservices:fault` (`scripts/test-microservices-fault-isolation.mjs`) | **1/1 PASS (1,25s)** | Démarrage live `auth-service` + `reservation-service` + `api-gateway`, test IDOR `401`, validation `400`, arrêt live de `reservation-service` → `503 UPSTREAM_UNAVAILABLE` pendant qu'`auth-service` reste opérationnel |
| TypeScript (`tsc --noEmit`) | **0 erreur** | Monorepo frontend + 5/5 microservices (`dist/` générés) |
| Build Next.js (`npm run build`) | **PASS (9,9s)** | 202+ routes statiques et dynamiques |

### 7.2 Tests End-to-End Playwright (`next start`)

| Suite Playwright | Résultat réel | Scénarios validés |
| --- | :---: | --- |
| `e2e/api-security.spec.ts` | **14/14 PASS** | Refus `401` sur toutes les API sensibles + en-têtes HTTP + chatbot client `quickActions` |
| `e2e/pfe-critical-workflows.spec.ts` | **5/5 PASS** | Bascule `FR`/`AR` RTL (`dir="rtl"`), Menu QR mobile 375px (`0px` overflow), RBAC BI/Analytics/Products, redirection `/admin/bi → /login`, formulaire `/reservation` |
| `e2e/smoke-routes.spec.ts` | **PASS (0 échec)** | Chargement public & redirections protégées multi-viewports |

### 7.3 Tests de Charge Réels (`scripts/load-test.mjs` — 29 571 requêtes HTTP mesurées)

Exécutés localement sur le build de production (`next start` + `api-gateway` compilé) avec 10, 50 et 100 utilisateurs virtuels concurrents (3 s par palier, 0 % d'erreur) :

| Cible | Endpoint | 10 VU (req/s · p50 · p95) | 50 VU (req/s · p50 · p95) | 100 VU (req/s · p50 · p95) | Erreurs |
| --- | --- | --- | --- | --- | :---: |
| **Next.js Prod** | `/` | 340,2 req/s · 28,0 ms · 40,0 ms | 364,1 req/s · 128,8 ms · 191,8 ms | 292,4 req/s · 336,8 ms · 378,1 ms | **0 %** |
| **Next.js Prod** | `/menu` | 358,0 req/s · 27,3 ms · 38,5 ms | 406,9 req/s · 121,8 ms · 163,9 ms | 422,2 req/s · 231,6 ms · 296,3 ms | **0 %** |
| **Next.js Prod** | `/table/1/menu` | 154,0 req/s · 60,5 ms · 80,2 ms | 179,2 req/s · 275,8 ms · 303,8 ms | 183,5 req/s · 540,0 ms · 576,8 ms | **0 %** |
| **API Gateway** | `/health` | 1 119,7 req/s · 8,6 ms · 10,8 ms | 1 164,2 req/s · 42,1 ms · 67,4 ms | 1 161,4 req/s · 83,1 ms · 116,6 ms | **0 %** |
| **API Gateway** | `/ready` | 1 119,4 req/s · 8,6 ms · 10,8 ms | 1 218,1 req/s · 40,3 ms · 64,3 ms | 1 183,3 req/s · 83,6 ms · 109,9 ms | **0 %** |

> Un script `k6` équivalent est également fourni dans `scripts/load-test-k6.js`.

---

## 8. Checklist des Captures d'Écran pour le Rapport PFE

Lancer en local (`npm run dev` dans `pfe-main`) ou sur votre URL Vercel après `git push` :

| # | Capture recommandée | URL / Commande |
| :---: | --- | --- |
| 1 | Page d'accueil & identité restaurant | `/` (Desktop 1440px + Mobile 375px) |
| 2 | Menu public + filtres + recherche sans accents | `/menu` (FR et AR RTL) |
| 3 | Menu QR Table mobile + personnalisation extras/variantes | `/table/1/menu` (Mobile 375px) |
| 4 | Portail Admin (Sidebar accordéon Management Suite + KPIs) | `/admin` |
| 5 | **Studio BI & Prise de Décision Temps Réel** (Pipeline + Explorateur + Heatmap + Menu Engineering) | `/admin/bi` |
| 6 | Gestion Menu Admin + synchronisation instantanée sur `/menu` et `/pos` | `/admin/menu/products` + `/pos` |
| 7 | Écran POS / Caisse & Plan de salle / Serveur | `/pos`, `/caisse`, `/server/tables` |
| 8 | Écrans Stations temps réel (Cuisine KDS / Bar / Chicha) | `/kitchen`, `/bar`, `/shisha` |
| 9 | Centre IA, Coordinateur Multi-Agents & Copilot ERP | `/admin/ai`, `/admin/ai/coordinator`, `/admin/copilot` |
| 10 | Documentation Swagger/OpenAPI API Gateway & Microservices | `http://localhost:8080/docs` (après `npm run microservices:compose:up`) |
| 11 | Console RabbitMQ Management | `http://localhost:15672` (user/pass `guest`) |
| 12 | Résultats tests automatisés + test de charge | Capture terminal : `npm run test:all` et `npm run test:load` |

---

## 9. Scénario de Démonstration Jury (10 minutes)

1. **Parcours Client QR (2 min)** : ouvrir `/table/1/menu` en mobile, basculer en arabe (RTL), ajouter un plat personnalisé, valider la commande → montrer l'arrivée temps réel en `/kitchen` et `/caisse`.
2. **Synchronisation Canonique du Menu (2 min)** : modifier un prix ou créer un produit dans `/admin/menu/products` → montrer la mise à jour immédiate sur `/menu`, `/table/1/menu` et `/pos` sans redéploiement.
3. **Collecte ERP → Studio BI & Décisions (2 min 30)** : ouvrir `/admin/bi`, montrer les 8 sources ERP collectées, basculer entre *Tendance CA & Trafic*, *Heatmap Affluence* et *Menu Engineering (Scatter)*, puis cliquer sur une décision prioritaire.
4. **IA & Multi-Agents (1 min 30)** : ouvrir `/admin/ai/coordinator` (lancer un cycle d'orchestration) et `/admin/copilot` (poser une question métier).
5. **Microservices, Sécurité & Résilience (2 min)** : montrer `http://localhost:8080/docs`, `/ready`, puis lancer `npm run test:microservices:fault` pour prouver l'isolation de panne en direct (`503` maîtrisé + `auth-service` toujours actif).

---

## 10. Limites Connues & Perspectives

- **Limites actuelles** :
  - L'instance PostgreSQL Supabase est actuellement partagée logiquement entre microservices (base par service prête via `DATABASE_URL` distinctes, non encore séparée physiquement).
  - La traduction automatique DeepL dépend du quota API externe (couverte par un dictionnaire statique + cache Postgres + repli sans empoisonnement de cache).
  - Les tests de charge ont été exécutés localement (hors production Vercel/Supabase) afin de préserver les données réelles.
- **Perspectives** :
  - Séparation physique des bases PostgreSQL par microservice + réplication asynchrone par événements RabbitMQ (pattern Outbox).
  - Déploiement Kubernetes (Helm) avec autoscaling HPA et observabilité OpenTelemetry / Prometheus / Grafana.
  - Application mobile native livreurs / serveurs connectée à l'API Gateway.
