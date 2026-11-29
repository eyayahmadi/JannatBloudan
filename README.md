# Jannat Bloudan — Plateforme ERP / POS & Commande de Restaurant (PFE)

> **Plateforme complète de gestion de restaurant end-to-end** conçue pour le restaurant syrien **Jannat Bloudan** (Erfurt, Allemagne).  
> Parcours de démonstration par niveau de maturité → **[`docs/PFE-PARCOURS.md`](docs/PFE-PARCOURS.md)**  
> Guide de soutenance & questions jury → **[`docs/GUIDE-SOUTENANCE-JURY.md`](docs/GUIDE-SOUTENANCE-JURY.md)**  
> Matrice complète des rôles et fonctionnalités → **[`docs/ROLE_FEATURE_MATRIX.md`](docs/ROLE_FEATURE_MATRIX.md)**

---

## 1. Vue d'ensemble

La plateforme réunit en un seul écosystème toutes les opérations d'un restaurant moderne :

* **Site public & Commande QR à table** : vitrine multilingue (FR / DE / EN / AR avec support **RTL**), menu dynamique, commande QR sans connexion, réservations, billetterie événements et livraison à domicile.
* **Salle & Stations KDS en temps réel** : plan de salle serveur (ouverture, transfert, fusion de tables, *walk-in*, partage d'addition) et écrans KDS dédiés par station (**Cuisine**, **Bar**, **Chicha**).
* **Caisse intelligente & POS** : encaissement multi-moyens (cash, carte, Stripe, *split bill*, paiement groupé), remises/offerts (*hospitality*), suivi des plateformes externes (**Lieferando, Wolt, Uber Eats**), sorties de caisse, avances employés, TVA, clôture journalière et exports.
* **Administration ERP & Traçabilité** : gestion catalogue/menu, génération QR codes, stocks & fournisseurs (OCR de factures), promotions, événements privés/publics, RH, rapports financiers et **journal d'audit immuable (`audit_logs`)**.
* **Livraison & Chauffeur** : assignation de courses, suivi temps réel sur carte (**Leaflet**) et encaissement à la livraison.
* **Briques IA & Analytics** : Copilot administrateur, chatbot client, recommandations, rapports agrégés et modules exploratoires (*forecast*, anomalies, pricing dynamique, *supplier intelligence*).

---

## 2. Architecture technique

### Stack principale

| Couche | Technologies |
| :--- | :--- |
| **Frontend & App principale** | **Next.js 16** (App Router), **React 19**, **TypeScript**, **Tailwind CSS 4**, **shadcn/ui (Radix UI)** |
| **Base de données, Auth & Realtime** | **Supabase** (PostgreSQL, Auth JWT, RLS, Realtime channels) |
| **Architecture Microservices** | **Fastify**, **API Gateway**, **RabbitMQ**, **Docker Compose** (`services/`) |
| **Paiements, Cartes & i18n** | **Stripe**, **Leaflet / React-Leaflet**, i18n 4 langues (`fr`, `de`, `en`, `ar` RTL) + DeepL / Google Translate |
| **Qualité & Tests** | `tsc --noEmit`, tests unitaires & sécurité (`node:test`), tests d'intégration microservices, **Playwright E2E** |

### Architecture hybride (*Strangler Fig*)

Le projet adopte une migration progressive maîtrisée vers les microservices (activable via `USE_API_GATEWAY=1`) :

```mermaid
flowchart LR
  Client["Clients / Staff (Next.js 16 App Router)"] --> NextAPI["Routes API Next.js (Caisse, KDS, ERP, IA)"]
  Client -->|USE_API_GATEWAY=1| GW["API Gateway Fastify (:8080)"]
  GW --> Auth["Auth Service (:3001)"]
  GW --> Menu["Menu Service (:3002)"]
  GW --> Order["Order Service (:3003)"]
  GW --> Res["Reservation Service (:3004)"]
  Order -->|Validation synchrone| Menu
  Order -->|Événements asynchrones| MQ["RabbitMQ (:5672)"]
  NextAPI --> DB[("Supabase PostgreSQL + Auth + Realtime")]
  Auth --> DB
  Menu --> DB
  Order --> DB
  Res --> DB
```

* **Services extraits** : `api-gateway`, `auth-service`, `menu-service`, `order-service`, `reservation-service` (voir [`README-MICROSERVICES.md`](README-MICROSERVICES.md) et [`docs/architecture-microservices.md`](docs/architecture-microservices.md)).
* **Monolithe modulaire conservé** : caisse POS avancée, stations KDS temps réel, administration ERP complète et modules IA.

---

## 3. Rôles et contrôle d'accès (RBAC)

8 rôles métier normalisés (`lib/auth/roles.ts`), vérifiés à la fois côté UI (`RequireAuth`) et côté serveur (`requireAdmin()` / `requireRoles()` avec validation JWT via `supabase.auth.getUser()`) :

| Rôle | Dashboard par défaut | Périmètre |
| :--- | :--- | :--- |
| `ADMIN` | `/admin` | ERP complet, catalogue, stocks, finances, RH, audit logs, IA et accès à tous les modules |
| `SERVER` | `/server/tables` | Plan de salle, prise de commande, transfert/fusion de tables, *walk-in*, demande d'addition |
| `CASHIER` | `/caisse` | Caisse intelligente, POS (`/pos`), encaissements, *split*, entrées externes, clôture |
| `KITCHEN` | `/kitchen/orders` | Écran KDS cuisine dédié |
| `BAR` | `/bar/orders` | Écran KDS bar dédié |
| `SHISHA` | `/shisha/orders` | Écran KDS chicha dédié |
| `DELIVERY` | `/delivery/dashboard` | Livraisons assignées et interface carte chauffeur (`/driver`) |
| `CLIENT` | `/account` | Espace client : commandes, réservations, fidélité, billets événements, factures |

---

## 4. Structure du dépôt

```text
pfe-main/
├── app/                    # Pages Next.js App Router et API Routes (app/api/*)
├── components/             # Composants UI (admin, caisse, floor-plan, stations, account, ui...)
├── contexts/               # Contextes React (panier menu, auth, i18n)
├── lib/                    # Logique métier, auth RBAC, fiscalité, i18n, Stripe, Supabase, IA
├── services/               # Microservices Fastify + RabbitMQ (gateway, auth, menu, order, reservation)
├── packages/contracts/     # Contrats partagés microservices
├── scripts/                # Migrations SQL, seeds, audits menu/i18n et tests unitaires/sécurité
├── supabase/migrations/    # Migrations Supabase CLI
├── e2e/                    # Tests End-to-End Playwright (smoke, mobile, sécurité API)
├── docs/                   # Architecture, parcours PFE, matrice RBAC, guide soutenance & démo
├── docker-compose.yml      # Stack Docker des microservices + RabbitMQ
└── next.config.mjs         # Configuration Next.js + en-têtes de sécurité HTTP
```

*(Note : les dossiers `backend/` et `frontend/` correspondent à d'anciens squelettes historiques du début du projet et sont exclus du build Next.js / TypeScript.)*

---

## 5. Démarrage rapide

### Prérequis

* **Node.js** `>= 20.9.0`
* Un projet **Supabase** (PostgreSQL + Auth)
* **Docker & Docker Compose** (uniquement pour lancer la stack microservices)

### 1. Application principale (Next.js + Supabase)

```bash
# 1. Configurer l'environnement
cp .env.example .env.local
# Renseigner NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_ANON_KEY, SUPABASE_SERVICE_ROLE_KEY

# 2. Installer les dépendances
npm install

# 3. Appliquer les migrations SQL et créer les comptes de test par rôle
npm run db:migrate:env
npm run seed:test-accounts

# 4. Lancer en développement
npm run dev
# → http://localhost:3000
```

### 2. Stack Microservices (optionnel — Docker Compose)

```bash
cp .env.microservices.example .env.microservices
# Renseigner les DATABASE_URL par service

docker compose --env-file .env.microservices up --build -d
npm run microservices:smoke
npm run microservices:test:integration
```

Pour connecter Next.js à l'API Gateway :

```env
USE_API_GATEWAY=1
NEXT_PUBLIC_API_GATEWAY_URL=http://localhost:8080
```

---

## 6. Vérification, sécurité & tests

```bash
# Vérification TypeScript stricte
npm run typecheck

# Suite complète de tests unitaires & régression sécurité RBAC
npm run test:all

# Audit i18n (clés manquantes / couverture 4 langues)
npm run i18n:audit:soft

# Build de production complet (typecheck + next build)
npm run verify:deploy

# Tests End-to-End Playwright (avec serveur lancé)
npx playwright test
```

---

## 7. Documentation de référence

* **[`docs/PFE-PARCOURS.md`](docs/PFE-PARCOURS.md)** : Périmètre fonctionnel par niveau (MVP, Avancé, IA).
* **[`docs/ROLE_FEATURE_MATRIX.md`](docs/ROLE_FEATURE_MATRIX.md)** : Matrice détaillée des 8 rôles, écrans, APIs et règles d'audit.
* **[`docs/GUIDE-SOUTENANCE-JURY.md`](docs/GUIDE-SOUTENANCE-JURY.md)** : Plan de soutenance, scénario de démo en 3 couches et réponses aux questions du jury.
* **[`docs/DEMO-FINALE.md`](docs/DEMO-FINALE.md)** : Checklist pas-à-pas de démonstration.
* **[`docs/architecture-microservices.md`](docs/architecture-microservices.md)** & **[`README-MICROSERVICES.md`](README-MICROSERVICES.md)** : Architecture distribuée Fastify / RabbitMQ.
* **[`docs/security.md`](docs/security.md)** : Posture de sécurité (JWT, RBAC, headers HTTP, audit immuable).
