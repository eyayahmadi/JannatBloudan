# Vérification Technique du Chapitre 5 — Jannat Bloudan End-to-End

> **Document séparé du rapport académique** — Recense les preuves exactes issues du dépôt source (`main` @ `85398e9a83da02f40367976da879c45b97550e92`, 95 commits, strictement en lecture seule) ayant servi à vérifier chaque affirmation technique, algorithmique, SQL, UML et architecturale du fichier `chapitre5.tex`.

---

## 1. Synthèse de l'état vérifié du dépôt

| Élément | Valeur vérifiée | Source exacte dans le dépôt |
|---|---|---|
| Branche & Commit gelé | `main` @ `85398e9` | `git rev-parse HEAD` |
| Framework principal | `next@^16.4.6`, `react@^19.2.6`, TypeScript strict | `package.json` |
| Inventaire Frontend | `108` pages (`app/**/page.tsx`), `12` layouts, `198` composants | `docs/pfe-technical-knowledge-final/preuves/pages-inventory.json` |
| Inventaire API Next.js | `167` fichiers `app/api/**/route.ts` (`227` handlers HTTP) | `docs/pfe-technical-knowledge-final/preuves/apis-exact-audit.json` |
| Schéma PostgreSQL | `114` tables nettes uniques, `212` FK, `27` fonctions RPC, `50` triggers, `60` politiques RLS sur `35` tables, `18` vues | `docs/pfe-technical-knowledge-final/preuves/sql-schema-inventory.json` |
| Microservices Fastify | `5` services (`fastify@^5.2.1`) sur ports `:8080`, `:3001`–`:3004` + RabbitMQ `3.13-management-alpine` (`:5672/:15672`) | `docker-compose.yml`, `services/*/package.json` |

---

## 2. Traçabilité détaillée section par section (5.1 → 5.23)

### 5.1 Organisation applicative & développement
- **Dépôt** : `app/` (pages & route handlers), `components/`, `lib/` (`225` fichiers en `53` dossiers), `services/` (`5` microservices Fastify), `scripts/` (`96` migrations SQL & scripts outils), `e2e/`.
- **Environnements** : Production active sur Vercel (`https://jannat-bloudan.vercel.app`) + Supabase Cloud ; environnement local Node 22 + `.env.local` ; configurations conteneurisées `docker-compose.yml` et `render.yaml`.

### 5.2 Portail public, catalogue multilingue & espace client
- **Pages vérifiées** : `/`, `/menu`, `/signup`, `/login`, `/account`, `/account/history`, `/account/loyalty`, `/account/reviews`, `/account/notifications`, `/403`.
- **Services & API** : `app/api/menu/route.ts`, `app/api/promotions/active/route.ts`, `app/api/translate/route.ts`, `lib/menu/menu-catalog-service.ts`, `lib/menu/menu-i18n.ts`, `lib/server/env-providers.ts` (`google`, `google_cloud` via `@google-cloud/translate@^9.4.1`, `deepl` via `deepl-node@^1.27.0`), `lib/server/mymemory-translate.ts`, `lib/i18n/seed-dictionary.ts`.
- **Cache catalogue** : `next.config.mjs` applique `Cache-Control: no-store` sur le catalogue pour empêcher l'affichage de prix obsolètes.
- **Tables SQL** : `users`, `categories`, `products`, `product_variant_groups`, `product_variants`, `product_modifier_groups`, `product_modifiers`, `promotions`, `loyalty_accounts`, `reviews`.

### 5.3 Commande omnicanale & système QR Code
- **Pages vérifiées** : `/table/[tableId]`, `/table/[tableId]/menu`, `/table/[tableId]/menu/[category]`, `/table/[tableId]/order`, `/table/[tableId]/bill`, `/pos`, `/pos/tables`, `/server/walk-in`, `/admin/tables-qr`, `/admin/qr`.
- **Services & API** : `app/api/orders/qr/route.ts`, `app/api/orders/walk-in/route.ts`, `app/api/public/table-resolve/route.ts`, `lib/orders/create-table-order.ts`, `lib/orders/create-walk-in-order.ts`, `lib/orders/validate-order-items.ts`.
- **RPC PostgreSQL** : `insert_table_order_with_items` et décrément `products.stock_quantity` (`scripts/03-create-rpc-functions.sql`).
- **Tables SQL** : `restaurant_tables` (`id: INTEGER`, `table_number: INTEGER`), `table_sessions`, `guest_sessions`, `orders`, `order_items`.

### 5.4 Espace Salle et Service
- **Pages vérifiées** : `/server`, `/server/tables`, `/server/[tableId]`, `/server/[tableId]/menu`, `/server/walk-in`.
- **Services & API** : `lib/table-lifecycle.ts`, `app/api/caisse/tables-overview/route.ts`, `app/api/caisse/merge-tables/route.ts`, `app/api/caisse/transfer-table/route.ts`, `app/api/caisse/mark-table-cleaned/route.ts`.
- **Tables SQL** : `restaurant_tables`, `table_sessions`, `guest_sessions`, `table_session_merges`, `table_session_transfers`, `table_alerts`.

### 5.5 Production multi-stations KDS
- **Pages vérifiées** : `/kitchen`, `/kitchen/orders`, `/bar`, `/bar/orders`, `/shisha`, `/shisha/orders`.
- **Services & API** : `app/api/stations/[station]/route.ts`, `app/api/stations/items/[id]/{accept,advance,refuse,replace}/route.ts`, `app/api/stations/[station]/refuse-bulk/route.ts`, `app/api/stations/print-ticket/route.ts`, `app/api/stations/availability/*`, `lib/print/kitchen-ticket.ts`, `lib/orders/kds-board-groups.ts`.
- **SQL** : `scripts/10-stations.sql`, tables `order_items`, `order_item_refusals`, `station_availability`, vues `v_station_queue` et `v_station_stats`.

### 5.6 Encaissement & Caisse / 5.7 Gestion financière & Audit
- **Pages vérifiées** : `/caisse`, `/cashier/dashboard`, `/admin/finance`, `/admin/cash-sorties`, `/admin/taxes`, `/admin/reductions`, `/admin/audit-log`.
- **Services & API** : `27` routes `/api/caisse/*` (100 % gardées par `requireRoles`), `lib/tax/calculate-tax.ts` (`calculateTaxFromTtc`, `calculateInvoiceTotalsFromGrossTtc`, `DEFAULT_VAT_RATE_PERCENT = 19`, arithmétique en centimes entiers), `lib/caisse/process-payment.ts` (idempotence facture `paid`, tolérance `0,03 EUR`), `lib/caisse/invoice-remaining.ts`, `lib/caisse/audit.ts` (`computeAuditChainHash("EVENT", ...)` SHA-256 par événement), `lib/credit/process-credit.ts`, `lib/compliance/de-fiscal-readiness.ts` (`tseSignature: null`, aperçu `DSFinV-K v0`).
- **Tables SQL** : `invoices` (`id: VARCHAR(40)`), `payments`, `client_credit_payments`, `cash_register_movements`, `cash_register_closings`, `expenses`, `expense_categories`, `audit_logs` (`id: BIGSERIAL`).
- **Point transparent** : le commentaire ligne 15 de `lib/tax/calculate-tax.ts` mentionne encore historiquement le contexte Tunisie (`19%`), bien que le moteur paramétrable supporte le taux réduit `7 %` et le taux normal `19 %` applicables en Allemagne. La caisse ne dispose d'aucun module TSE certifié BSI.

### 5.8 Livraison & suivi géolocalisé
- **Pages vérifiées** : `/delivery`, `/delivery/checkout`, `/delivery/dashboard`, `/delivery/orders`, `/delivery/track/[orderId]`, `/driver`, `/driver/[orderId]`.
- **Composants & Services** : `components/maps/DeliveryMap.tsx` (bibliothèque frontend `leaflet@^1.9.4` consommant les tuiles externes `https://{s}.tile.openstreetmap.org`), `app/api/payments/stripe/route.ts`, `app/api/payments/stripe/webhook/route.ts`, `lib/security/hardening.ts` (`checkSlidingWindowRateLimit`), `stripe@^20.1.0`.
- **Tables SQL** : `delivery_trackings` (`order_id -> orders`, `driver_id -> drivers`), `drivers`, `delivery_zones`.

### 5.9 Réservations & gestion événementielle
- **Pages vérifiées** : `/reservation`, `/reservation/my-reservations`, `/events`, `/events/[eventId]/book`, `/events/[eventId]/participate`, `/events/tickets/[code]`, `/admin/events`, `/admin/events/calendar`, `/admin/events/new`, `/admin/events/private`, `/admin/events/[id]/participants`, `/admin/events/[id]/scan`.
- **Services & API** : `app/api/reservations/route.ts` (`POST` ouvert au visiteur anonyme), `app/api/events/tickets/route.ts` (`POST` ouvert au visiteur anonyme), `app/api/events/[id]/waiting-list/route.ts`, `app/api/admin/private-events/*`, `app/api/cron/event-reminders/route.ts`, `lib/events/{event-availability,event-pricing,waitlist-service,tickets-store}.ts`.
- **Tables SQL** : `table_reservations`, `events`, `event_bookings`, `event_reservations`, `event_tickets`, `event_waitlist`, `event_requests`, `event_packages`, `event_quotes`, `private_event_status_history`.

### 5.10 Back-office administratif
- **Pages vérifiées** : `/admin/dashboard`, `/admin/menu/products`, `/admin/menu/categories`, `/admin/menu/variants`, `/admin/menu/extras`, `/admin/menu/homepage`, `/admin/promotions`, `/admin/offers`, `/admin/tables-qr`, `/admin/users`, `/admin/staff`, `/admin/hr`, `/admin/settings`, `/admin/audit-log`.
- **Mécanismes** : `requireAdmin()` sur 100 % des routes `/api/admin/*`, `validateImageMagicBytes()` (`lib/security/hardening.ts`), `BroadcastChannel` (`lib/realtime/bus.ts`), `lib/auth/roles.ts` (8 rôles canoniques + 2 alias legacy `STAFF→SERVER`, `CUSTOMER→CLIENT`).

### 5.11 Gestion intelligente des stocks & approvisionnements
- **Pages vérifiées** : `/admin/inventory`, `/admin/purchases`, `/admin/supplier-intelligence`, `/admin/ai/stock`.
- **Tables & Vues SQL** : `ingredients` (`stock_quantity`, `threshold_low`, `threshold_critical`, `cost_per_unit`), `product_ingredients` (`product_id`, `ingredient_id`, `quantity`), `stock_movements`, `reorder_requests`, `suppliers`, vue `v_low_stock_ingredients` (`scripts/06-commercial-ready.sql`).
- **Distinction de maturité importante** :
  - **Opérationnel** : référentiel ingrédients/recettes, seuils `threshold_low`/`threshold_critical`, mouvements de stock, demandes `reorder_requests`, décrément `products.stock_quantity` via RPC (`scripts/03-create-rpc-functions.sql`).
  - **Prototype heuristique** : `app/api/ai/stock/route.ts` s'appuie actuellement sur `MOCK_PRODUCTS` (12 articles de démonstration) avec une règle de couverture `daysUntilStockout = stock / avgDailyUsage` (`moving_average_forecast_v1`).
  - **Absence de couplage ML→Stock** : le modèle prédictif `lib/ml/sales-forecast-model.ts` n'est **pas** encore couplé mathématiquement au calcul des quantités d'ingrédients à commander.

### 5.12 Numérisation intelligente des factures fournisseurs (OCR)
- **Pages & API** : `/admin/supplier-invoices`, `/api/admin/supplier-invoices/*`, `lib/supplier-invoices/{extract,match,spec-lines}.ts`, `lib/server/env-providers.ts` (`resolveOcrRuntime()`, OpenAI `gpt-4o-mini` Vision/JSON).
- **Algorithme d'appariement (`lib/supplier-invoices/match.ts`)** : normalisation Unicode NFD sans accents, score `1,0` en égalité exacte, `max(0,65 ; minLen/maxLen)` en inclusion de sous-chaîne, coefficient de Dice sur les jetons $2|A \cap B|/(|A|+|B|)$, seuil d'acceptation $\ge 0{,}45$.
- **Tables SQL** : `suppliers`, `supplier_invoices`, `supplier_invoice_items`. Validation humaine obligatoire (`pending_review` $\rightarrow$ validée) avant écriture stock/coût/dépense.

### 5.13 Plateforme décisionnelle BI Studio
- **Pages & API** : `/admin/bi`, `/admin/reports`, `/admin/insights`, `app/api/admin/bi/route.ts`, `lib/bi/bi-engine.ts`.
- **Inventaire vérifié** :
  - **5 KPI (`BI_METRICS`)** : `revenue`, `orders`, `avgBasket`, `quantity`, `estimatedMargin`.
  - **8 Dimensions (`BI_DIMENSIONS`)** : `day`, `hour`, `weekday`, `category`, `product`, `channel`, `station`, `paymentMethod`.
  - **10 Visualisations (`BI_CHARTS`, Recharts `2.15.4`)** : `area`, `line`, `bar`, `horizontalBar`, `donut`, `composed`, `scatter`, `radar`, `heatmap`, `table` + **6 presets** (`BI_PRESETS`).
  - **Fonctions clés** : `recommendChartType()`, classification Menu Engineering (Stars, Plowhorses, Puzzles, Dogs), Heatmap `7×6`, `generateBiDecisions()`, `buildExecutiveNarrative()` (NLG déterministe). Mode repli étiqueté `demo-fallback` si base hors-ligne. Aucun entrepôt physique ni cube OLAP externe.

### 5.14 Gouvernance des données & DataOps
- **Pages & API** : `/admin/ops-hub`, `app/api/admin/ops-hub/route.ts`, `lib/dataops/lineage.ts` (`v2.1.0` : `14` nœuds, `13` arcs, classification PII `none|low|medium|high` et SLA), `lib/ops/devops-dataops-mlops.ts`.
- **Contrôles** : déduplication ID (`deduplicateById`), nettoyage (`cleanAndValidateOrders`), intégrité référentielle (`checkReferentialIntegrity`), réconciliation commandes/paiements (`reconcileOrdersVsPayments`, tolérance unitaire `±0,02 EUR` + plafond anti-masquage de dérive cumulée), score qualité 4D (`0,28` Complétude, `0,24` Validité, `0,28` Cohérence, `0,20` Fraîcheur $\rightarrow$ grades `A..D`), Feature Store calculé **en mémoire à la demande** (`buildAiFeatureStore()`, sans serveur Feast).

### 5.15 Modèle prédictif ML & 5.16 Cycle MLOps
- **Pages & API** : `/admin/ai/forecast`, `app/api/ai/forecast/route.ts`, `app/api/admin/mlops-experiment/*`, `lib/ml/sales-forecast-model.ts`, `lib/mlops/mlflow-compatible.ts`.
- **Algorithme vérifié** : régression linéaire Ridge ($\lambda = 2{,}0$) + facteurs saisonniers multiplicatifs par jour de semaine avec lissage bayésien ($p = 0{,}5$, bornés à $[0{,}35 ; 2{,}20]$) + intervalle de prévision à 90 % ($1{,}645 \cdot \hat{\sigma}_{\text{test}} \cdot (1 + 0{,}02 h)$).
- **Protocole MLOps** : split chronologique 3-way (`~65 %` Train / `~15 %` Validation / `~20 %` Test isolé, minimum 28 jours), vérification `leakageCheckPassed`, sélection Champion (`sales-forecast-seasonal-ols-v2.1`) vs Rollback (`seasonal-naive-j7-v1.0`) strictement sur Validation, Rolling-Origin CV (`4 plis × 7 j`), surveillance de dérive (`< 12 %` `stable`, `12–25 %` `watch`, `≥ 25 %` `drift_detected`), `datasetHash` SHA-256 (16 hex), export JSON compatible MLflow (`mlflow-run-export-v1` — sans serveur MLflow déployé), tables SQL `model_registry` et `model_versions`. Distinction stricte `live_supabase_orders` vs `synthetic_benchmark_90d`.

### 5.17 Assistants IA & RAG
- **Pages & API** : widget client + `/admin/copilot`, `app/api/chatbot/route.ts`, `lib/agent-memory/store.ts`, `lib/agent-memory/pinecone.ts`, `lib/redis/chat-session.ts`, `lib/agent-context/context.ts`, `lib/llm/chat.ts`.
- **Différence exacte vérifiée** :
  - **Chatbot Client** (`role = "client"`, public) : utilise la recherche sémantique **`pgvector` 1536d** (`client_memory_embeddings`, ou adaptateur optionnel Pinecone) + historique session **Redis** optionnel + catalogue public live + contexte opérationnel + repli déterministe `buildClientFallbackReply()`.
  - **Copilot Administrateur** (`role = "admin"`, `requireAdmin()`) : n'interroge **pas** `client_memory_embeddings` ; s'appuie sur l'outil `read_admin_kpi_snapshot` (`fetchAdminLiveSnapshot()` sur les tables opérationnelles) + repli déterministe `buildAdminFallbackReply()`.

### 5.18 Système multi-agents & 5.19 Gouvernance AgentOps
- **Pages & API** : `/admin/ai/coordinator`, `/admin/agents`, `/admin/ai/*`, `app/api/ai/coordinator/route.ts`, `lib/ai/agentops.ts`, `lib/ai/observability.ts`.
- **14 agents enregistrés** : `8 live` (`coordinator`, `chatbot`, `stock`, `analytics`, `anomaly`, `reservation`, `recommendation`, `memory`) et `6 poc` (`kitchen`, `pricing`, `forecast` [moteur ML v2.1 déjà livré mais étiqueté `poc` dans coordinator], `sentiment`, `menuEng`, `vision`). Orchestration centralisée (aucune boucle autonome de modification en base ni communication autonome pair-à-pair).
- **AgentOps v2.2** : `PROMPT_REGISTRY` (`admin_copilot` v2.2.0, `client_assistant` v2.2.0, `multi_agent_coordinator` v2.1.0, empreinte `sha12`), `AGENT_TOOL_REGISTRY` (`8` outils strictement `read_only`, politique `deny-by-default`), `guardAgentInput()` (limite `2000` chars), `sanitizeUntrustedContextData()` (`<untrusted_data>`), `validateAgentOutput()` (masquage clés API/JWT/PEM), persistance `public.agent_executions`.

### 5.20 Microservices hybride
- **Fichiers** : `docker-compose.yml`, `render.yaml`, `services/{api-gateway,auth-service,menu-service,order-service,reservation-service}/`, `lib/microservices/gateway.ts`.
- **Statut réel** : cœur applicatif en production = monolithe modulaire Next.js ; cluster 5 Fastify (`5.2.1`) compilé et testé localement (ports `:8080`, `:3001`–`:3004`, RabbitMQ `3.13` `:5672/:15672`, exchange `jannat.orders`, DLQ `order.events.dlq`) ; activations conditionnelles via `USE_API_GATEWAY=1`.

### 5.21 Sécurité applicative & RBAC/RLS
- **Fichiers** : `lib/auth/roles.ts`, `lib/auth/admin-api.ts`, `lib/security/hardening.ts`, `next.config.mjs` (7 en-têtes HTTP de sécurité), migrations RLS (`60` politiques sur `35` tables).
- **Points résiduels documentés en transparence** : 20 routes expérimentales `/api/ai/*` et 2 lectures `GET /api/stations/*` sans garde `requireRoles` explicite ; normalisation `STAFF → SERVER` rendant les 9 routes `requireRoles(["ADMIN","STAFF"])` accessibles uniquement à `ADMIN`.

### 5.22 DevOps/DevSecOps & 5.23 Déploiement et hébergement
- **Fichiers** : `Jenkinsfile` (8 stages), `.github/workflows/ci-cd.yml` (3 jobs), `.github/dependabot.yml`, `scripts/generate-sbom.mjs`, `next.config.mjs` (`output: "standalone"` si `DOCKER_BUILD=1`), `render.yaml`, `docker-compose.yml`, `docs/final-validation/SUPABASE-DIAGNOSTIC-LATEST.md`.
- **Points restant à confirmer manuellement** :
  1. Région effective exacte du projet Supabase dans le tableau de bord Supabase (le pooler configuré pointe `eu-west-1` mais l'accès DB local renvoie `tenant/user not found`).
  2. Exécution effective des pipelines `Jenkinsfile` et `.github/workflows/ci-cd.yml` sur un runner CI externe (les portes ont été vérifiées localement en Node.js, sans démon Docker ni serveur Jenkins local).
  3. Mise en œuvre future d'un module fiscal certifié TSE BSI (*KassenSichV*) et archivage GoBD 10 ans avant exploitation fiscale définitive en Allemagne.
