# 09 — Backend, Mécanismes Internes, Algorithmes & Design Patterns Prouvés

> Analyse approfondie des mécanismes non visibles côté interface qui assurent la cohérence transactionnelle, la synchronisation temps réel, la sécurité et la résilience du système.

---

## 1. Synchronisation Temps Réel du Catalogue (Anti-Cache & Bus Multi-Onglets)
- **Problème résolu** : Un prix ou une rupture modifiée par l'administrateur doit apparaître instantanément sur le site public, le menu QR, la tablette serveur et la caisse sans erreur de cache CDN/navigateur.
- **Mécanisme 3 couches** (`next.config.mjs:29-36`, `lib/realtime/bus.ts`, `lib/menu/invalidate-menu-cache-client.ts`, `lib/menu/menu-poll-stable.ts`) :
  1. **Edge / HTTP** : En-têtes `Cache-Control: no-store, no-cache, must-revalidate`, `CDN-Cache-Control: no-store`, `Vercel-CDN-Cache-Control: no-store` sur `/api/menu`.
  2. **Serveur** : `invalidateMenuCache()` après toute mutation `/api/admin/products/*` ou `/api/admin/categories/*`.
  3. **Client Multi-Onglets** : Diffusion sur `BroadcastChannel` (`publishMenuInvalidation()`) + polling stable avec cache-buster `&_=timestamp`.
- **Pseudocode** :
```text
ON admin.saveProduct(id, patch):
  ASSERT requireAdmin(req)
  IF patch.image THEN ASSERT validateImageMagicBytes(buf, mime).ok
  UPDATE public.products SET ... WHERE id = id
  INSERT public.audit_logs(old, new)
  invalidateMenuCache()
  RETURN 200 -> client.publishMenuInvalidation("menu:updated")
ON subscriber.receive("menu:updated"):
  FETCH GET /api/menu?locale=current&_=Date.now() (no-store)
  UPDATE state without losing scroll position (use-menu-scroll-preservation.ts)
```
- **Diagramme associé** : `diagrammes/uml/UML-DSO-01-auth-sync-catalogue.puml`.

---

## 2. Transactions Atomiques de Commande & Routage KDS Automatique
- **Fichiers** : `lib/orders/create-table-order.ts`, `lib/orders/validate-order-items.ts`, `scripts/10-stations.sql`.
- **Entrées / Sorties** : `(tableId, items[{productId, qty, options}], notes)` → `{ orderId, sessionId, routedItems }`.
- **Règles & Atomicité** :
  1. Recalcul strict des prix côté serveur depuis `public.products` + `product_options` (aucune confiance au prix transmis par le client).
  2. Vérification `is_available` et `stock_quantity`.
  3. Appel RPC atomique `insert_table_order_with_items(...)` : assure l'existence d'une `table_session` ouverte, insère `orders` + `order_items` dans une transaction ACID unique.
  4. **Triggers SQL** : routage automatique `order_items.station` (`KITCHEN` / `BAR` / `SHISHA`), `station_status = 'new'`, décrément stock et mise à jour de la facture ouverte (`lib/caisse/sync-order-invoice.ts`).
- **Diagramme associé** : `diagrammes/uml/UML-DSO-02-commande-qr-kds-ticket.puml`.

---

## 3. Idempotence Financière & Gestion de Concurrence
- **Encaissement caisse (`lib/caisse/process-payment.ts`)** :
  - Garde idempotent avant insertion : si `invoices.status === 'paid'`, retour immédiat `{ ok: true, invoice }` sans créer de ligne dupliquée dans `payments`.
  - Garde conflit : si `status ∈ {'cancelled', 'refunded'}`, rejet `409 Conflict`.
  - Garde FK défensif (`lib/caisse/resolve-staff-user-id.ts`) : `ensureStaffUserId()` provisionne automatiquement `public.users` depuis `auth.users` (gérant l'erreur `23505` duplicate key en concurrence) avant d'écrire `processed_by` / `cashier_id`.
- **Paiement Stripe (`app/api/payments/stripe/route.ts`)** :
  - Transmission d'une `Idempotency-Key` vers `stripe.paymentIntents.create()`, combinée à `checkSlidingWindowRateLimit()` (fenêtre glissante FIFO bornée à `10 000` clés en mémoire dans `lib/security/hardening.ts:51-86`).
  - *Limite connue* : le rate-limiter en mémoire est local à chaque instance serverless ; en déploiement multi-instances haute charge, un store Redis/Upstash partagé est recommandé (commenté ligne 49 de `hardening.ts`).

---

## 4. Impression Thermique Bilingue Sans Prix & Protection XSS
- **Fichier** : `lib/print/kitchen-ticket.ts`, `lib/print/ticket-notes.ts`.
- **Algorithme** : Formate un ticket HTML optimisé 80 mm associant nom français + traduction arabe (`dir="rtl"`), quantité, variantes/suppléments et notes cuisine échappées HTML (anti-XSS), en **excluant systématiquement tout prix unitaire ou total** (`test:prep-ticket` **7/7 PASS**).

---

## 5. Résilience Microservices & Dead-Letter Queue RabbitMQ
- **Fichiers** : `services/api-gateway`, `services/order-service`, `services/menu-service`, `services/auth-service`, `docker-compose.yml`.
- **Mécanismes** :
  - `api-gateway:8080` encadre les appels amont par timeout et traduit toute erreur réseau (`ECONNREFUSED` / timeout) en **`503 Service Unavailable`** (`{ code: "UPSTREAM_UNAVAILABLE" }`) sans affecter les autres services (`test:microservices:fault` **PASS en 2,43 s**).
  - `order-service:3003` valide les prix en interne auprès de `menu-service:3002` avec en-tête `x-internal-token` puis publie sur l'exchange topic persistant `jannat.orders` (routage vers `order.events.dlq` en cas d'échec consommateur).
  - `menu-service:3002` utilise une **allowlist stricte de colonnes SQL** pour les tris/filtres dynamiques afin de prévenir toute injection SQL.

---

## 6. Design Patterns Réellement Implémentés (avec Preuves Code)

| Design Pattern | Preuve exacte d'implémentation dans le dépôt | Rôle concret |
|---|---|---|
| **API Gateway / BFF (Backend for Frontend)** | `services/api-gateway` (`:8080`) + Next.js App Router API Routes | Point d'entrée unifié, CORS, agrégation et isolation de panne `503` |
| **Guard / Chain of Responsibility** | `requireAdmin()`, `requireRoles()` (`lib/auth/admin-api.ts`), `guardAgentInput() → authorizeAgentTool() → sanitizeUntrustedContextData() → validateAgentOutput()` (`lib/ai/agentops.ts`) | Filtrage séquentiel sécurité avant exécution métier ou LLM |
| **Strategy / Fallback Pattern** | `chatCompletion()` + `buildClientFallbackReply()` (`app/api/chatbot/route.ts`), `selectedChampion` Seasonal OLS vs Naive J-7 (`lib/ml/sales-forecast-model.ts`), `demo-fallback` (`lib/bi/bi-engine.ts`) | Continuité de service déterministe en cas d'absence LLM, dérive ML ou DB hors-ligne |
| **Publish / Subscribe (Event-Driven)** | `BroadcastChannel` (`lib/realtime/bus.ts`) côté navigateur + RabbitMQ Topic Exchange `jannat.orders` (+ DLQ) côté microservices | Découplage des producteurs/consommateurs temps réel |
| **Repository / Service Layer** | Séparation `app/api/**/route.ts` (HTTP) ↔ `lib/*` (logique pure testable : `calculate-tax.ts`, `bi-engine.ts`, `lineage.ts`, `sales-forecast-model.ts`) | Permet la couverture V8 **97,56 %** sans démarrer Next.js |
| **Idempotency Key / Safe Retry** | `processInvoicePayment()` (`status === 'paid'`), Stripe `Idempotency-Key`, `deduplicateById()` (`lib/dataops/lineage.ts`) | Zéro double facturation et zéro doublon analytique |
| **Registry Pattern** | `PROMPT_REGISTRY` & `AGENT_TOOL_REGISTRY` (`lib/ai/agentops.ts`), `BI_METRICS` / `BI_DIMENSIONS` / `BI_CHARTS` (`lib/bi/bi-engine.ts`) | Gouvernance centralisée et `deny-by-default` des outils IA et métadonnées BI |
| **Adapter / Exporter** | `toMlflowCompatibleRun()` (`lib/mlops/mlflow-compatible.ts`) | Traduit `SalesForecastArtifact` en schéma JSON standard `mlflow-run-export-v1` |
