# Architecture technique

## 1. Style architectural global

- **Pattern dominant** : application **modulaire monolithique** Next.js 16 (App Router) avec **couche API** riche (BFF interne).
- **Pattern complémentaire** : **microservices** Fastify pour catalogue, commandes, auth JWT, réservations — orchestrés par **API Gateway** et **RabbitMQ** (`docker-compose.yml`).
- **Persistance** : PostgreSQL via **Supabase** (auth, RLS, realtime, stockage images, pgvector).
- **Temps réel métier (KDS)** : store client partagé `realtime-orders-store.ts` + polling/live orders + BroadcastChannel menu.

Référence diagrammes détaillés : `docs/final-validation/ARCHITECTURE-FINAL.md` (8 diagrammes Mermaid validés).

---

## 2. Couches logicielles

| Couche | Répertoires | Responsabilité |
|--------|-------------|----------------|
| Présentation | `app/`, `components/` | Pages par rôle, UI Radix/shadcn, Recharts BI |
| API / contrôleurs | `app/api/**` | HTTP, validation, RBAC |
| Domaine | `lib/caisse`, `lib/orders`, `lib/menu`, `lib/bi`, etc. | Règles métier |
| Données | `lib/supabase`, scripts SQL | Accès PG, migrations |
| Intégration | `lib/microservices`, `lib/payments` | Gateway, Stripe |
| Intelligence | `lib/ml`, `lib/dataops`, `lib/ai`, `lib/mlops` | BI, ML, agents |
| Conformité | `lib/compliance`, `lib/security` | Fiscal DE, durcissement |

---

## 3. Parcours technique type : commande QR

1. Client ouvre `/table/[tableId]/menu` — résolution table `lib/restaurant/resolve-table.ts`.
2. Panier QR — helpers `lib/menu/cart-line.ts`, options `order-item-options.ts`.
3. Soumission — `POST /api/orders/qr` (validation items `validate-order-items.ts`).
4. Persistance Supabase + émission vers KDS — `useRealtimeOrders` / store singleton.
5. Routage station — champ `station` sur chaque ligne (`lib/stations/config.ts`).
6. Barre / cuisine / chicha — `StationBoard.tsx`, APIs `stations/items/*`.
7. Facturation — synchronisation facture `lib/caisse/sync-order-invoice.ts`.
8. Paiement — `api/caisse/payment`, Stripe `api/payments/stripe`.

---

## 4. Microservices (déploiement optionnel)

| Service | Port compose | Rôle |
|---------|-------------|------|
| api-gateway | 4000 | Routage, corrélation, agrégation |
| auth-service | 3001 | JWT / utilisateurs |
| menu-service | 3002 | Catalogue, SQL allowlist |
| order-service | 3003 | Commandes, consumer RabbitMQ |
| reservation-service | 3004 | Réservations |

Mode d'intégration front : `lib/microservices/primary-mode.ts`, proxys BFF `bff-proxy.ts`, pages e2e `e2e/microservices-primary.spec.ts`.

**Résilience** : test `test:microservices:fault` — panne amont → HTTP 503 isolé.

---

## 5. Internationalisation

- Locales : FR, EN, DE, AR (+ packs admin/caisse/workspace).
- Fichiers : `lib/i18n/messages/*.ts`, traduction machine DeepL / Google / MyMemory (`api/i18n/translate`, `translate-page`).
- RTL : pris en charge dans workflows E2E (`pfe-critical-workflows.spec.ts`).

---

## 6. Observabilité

- Santé menu : `GET /api/menu/health`
- Health microservices : `/health`, gateway `/ready`
- Agents : `lib/ai/observability.ts` — traces, coûts tokens, table `agent_executions`
- Audit : `api/admin/audit-logs`, chaîne hash caisse

---

## 7. Déploiement documenté

- **Front** : Vercel (convention projet, variables Supabase/Stripe).
- **Microservices** : Docker Compose local, scripts PowerShell `deploy:tout:win`.
- **CI** : `.github/workflows/ci-cd.yml`, miroir `Jenkinsfile`.

**Non exécuté sur poste d'analyse** : Jenkins, Docker (souvent absents PATH Windows) — statut BLOCKED dans readiness.