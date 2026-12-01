# 03 — Référentiel Exhaustif des Règles Métier

> Toutes les règles ci-dessous sont **extraites et vérifiées directement dans le code source** (contraintes SQL, triggers, services TypeScript et route handlers). Chaque règle est reliée à son implémentation exacte.

---

## 1. Règles Authentification, Rôles & Sécurité (`RM-SEC`)

| ID | Règle métier vérifiée | Implémentation exacte |
|---|---|---|
| `RM-SEC-01` | Tout compte créé via inscription publique reçoit impérativement le rôle `CLIENT` ; l'attribution d'un des 7 rôles internes (`INTERNAL_ROLES`) est réservée exclusivement à un `ADMIN`. | `lib/auth/roles.ts:72-80` + trigger SQL `enforce_client_role_on_signup` |
| `RM-SEC-02` | Toute valeur de rôle inconnue ou absente est normalisée par défaut en `CLIENT` (`deny-by-default`) ; `CUSTOMER` → `CLIENT`, `STAFF` → `SERVER`. | `lib/auth/roles.ts:30-38` |
| `RM-SEC-03` | Tout fichier image uploadé pour le catalogue doit correspondre à ses **magic bytes binaires réels** (`PNG`, `JPEG` ou `WebP`) et concorder avec son type MIME déclaré ; les SVG ou fichiers falsifiés sont rejetés (`400`). | `lib/security/hardening.ts:7-45` |
| `RM-SEC-04` | Les requêtes de création de paiement Stripe sont bornées en fenêtre glissante (rate limiter FIFO borné à `10 000` buckets), restreintes à la devise `EUR`, encadrées par des bornes de montant et protégées par `Idempotency-Key`. | `lib/security/hardening.ts:51-86`, `app/api/payments/stripe/route.ts` |
| `RM-SEC-05` | Aucun secret, mot de passe, CVV, IBAN, jeton JWT ou `client_secret` ne doit être persisté dans `audit_logs` : tout champ correspondant à `SENSITIVE_KEY_PATTERN` est remplacé récursivement par `[REDACTED]`. | `lib/security/hardening.ts:92-117`, `lib/caisse/audit.ts` |

---

## 2. Règles Catalogue Multilingue & Synchronisation Temps Réel (`RM-CAT`)

| ID | Règle métier vérifiée | Implémentation exacte |
|---|---|---|
| `RM-CAT-01` | Le catalogue PostgreSQL (`categories`, `products`, options) constitue la **source unique de vérité** pour le site public, le menu QR, la salle, le POS et la livraison. | `lib/menu/menu-catalog-service.ts` |
| `RM-CAT-02` | L'endpoint `/api/menu` est servi strictement sans cache (`Cache-Control: no-store, no-cache, must-revalidate`, `CDN-Cache-Control: no-store`, `Vercel-CDN-Cache-Control: no-store`). | `next.config.mjs:29-36` |
| `RM-CAT-03` | Toute mutation catalogue déclenche l'invalidation serveur et la diffusion multi-onglets via `BroadcastChannel` (`lib/realtime/bus.ts`), rafraîchissant les clients ouverts sans rechargement manuel. | `lib/realtime/bus.ts`, `lib/menu/invalidate-menu-cache-client.ts` |
| `RM-CAT-04` | L'interface supporte 4 langues (`fr`, `en`, `de`, `ar`) avec bascule automatique de direction `dir="rtl"` pour l'arabe et repli ordonné des libellés produits si une traduction est manquante. | `lib/menu/menu-i18n.ts`, `lib/menu/qr-category-i18n.ts` |
| `RM-CAT-05` | Un produit marqué indisponible (`is_available = false`) ou en rupture (`stock_quantity = 0` selon règles de disponibilité) est bloqué à la commande. | `lib/menu/availability.ts`, `lib/orders/validate-order-items.ts` |

---

## 3. Règles Commandes, Tables & Production KDS Multi-Stations (`RM-OPS`)

| ID | Règle métier vérifiée | Implémentation exacte |
|---|---|---|
| `RM-OPS-01` | Les prix unitaires des articles commandés ne sont jamais fiés au client : ils sont recalculés et validés côté serveur depuis `public.products` + deltas d'options. | `lib/orders/validate-order-items.ts`, `services/order-service` |
| `RM-OPS-02` | Une commande table (QR ou serveur) est créée de manière atomique via la RPC `insert_table_order_with_items`, ouvrant ou rattachant une `table_session` active. | `lib/orders/create-table-order.ts` |
| `RM-OPS-03` | Chaque ligne `order_items` est routée automatiquement vers sa station cible (`KITCHEN`, `BAR` ou `SHISHA`) par trigger SQL et apparaît immédiatement dans la vue `v_station_queue`. | `scripts/10-stations.sql`, `app/api/stations/[station]/route.ts` |
| `RM-OPS-04` | Le cycle de vie d'un article KDS suit `new → accepted → preparing → ready → served` (ou `refused` unitaire/groupé avec possibilité de remplacement). | `app/api/stations/items/[id]/*` |
| `RM-OPS-05` | Les tickets thermiques de préparation (`80 mm`) sont **bilingues FR/AR** et **n'affichent jamais les prix** (confidentialité cuisine/production et clarté pour l'équipe multilingue). | `lib/print/kitchen-ticket.ts`, `tests/prep-ticket` (`7/7 PASS`) |
| `RM-OPS-06` | Une fois toutes les factures non annulées d'une session payées, la session est clôturée (`paid = true`) et la table bascule automatiquement vers `needs_cleaning` (jamais directement `free` sans validation nettoyage). | `lib/caisse/process-payment.ts:184-197`, `lib/table-lifecycle.ts` |

---

## 4. Règles Financières, Caisse, TVA & Crédits (`RM-FIN`)

| ID | Règle métier vérifiée | Implémentation exacte |
|---|---|---|
| `RM-FIN-01` | Tous les prix du menu sont **TTC** ; la décomposition `HT` / `TVA` s'opère en **centimes entiers** (`HT_c = round(TTC_c / (1 + r/100))`, `TVA_c = TTC_c - HT_c`), garantissant l'invariant exact `HT + TVA === TTC` pour les taux `19 %` (sur place) et `7 %` (à emporter). | `lib/tax/calculate-tax.ts:44-67` (`V8 100 %`) |
| `RM-FIN-02` | Toute remise est plafonnée au montant brut TTC (`cappedDisc = min(max(0, disc), gross)`), interdisant toute facture à total négatif. | `lib/tax/calculate-tax.ts:70-94` |
| `RM-FIN-03` | L'encaissement est **idempotent** : si `invoices.status === "paid"`, le système renvoie la facture existante sans insérer de doublon dans `payments` ; si `cancelled` ou `refunded`, il rejette en `409 Conflict`. | `lib/caisse/process-payment.ts:45-55` |
| `RM-FIN-04` | Seuls les 5 moyens `cash`, `card`, `online`, `wallet`, `hospitality` sont autorisés. La somme des parts d'un paiement fractionné doit égaler le total TTC à `±0,03 €` près (`EPS = 0.03`), sauf cas `hospitality` à `0,00 €`. | `lib/caisse/process-payment.ts:11-80` |
| `RM-FIN-05` | Tout encaissement, annulation ou mouvement caisse génère une trace `audit_logs` avec `correlation_id` UUID et empreinte `integrity_sha256` ; la conformité TSE allemande (`KassenSichV` / `DSFinV-K`) n'est jamais simulée (`tseSignature: null` explicite). | `lib/caisse/audit.ts`, `lib/compliance/de-fiscal-readiness.ts` |

---

## 5. Règles BI, DataOps, MLOps & AgentOps (`RM-DATA-IA`)

| ID | Règle métier vérifiée | Implémentation exacte |
|---|---|---|
| `RM-DATA-01` | Les pipelines DataOps/BI/MLOps opèrent en **lecture seule stricte** sur les données ERP (aucune écriture sur `orders`, `payments` ou `invoices`). | `lib/dataops/lineage.ts`, `lib/bi/bi-engine.ts` |
| `RM-DATA-02` | La réconciliation commandes/paiements tolère un micro-écart unitaire `±0,02 €` (arrondis TVA/split), mais déclenche une alerte de dérive cumulée dès que `|Σ Δ_i| > max(0,50 €, 0,005 × N)` pour empêcher tout masquage de fuite financière. | `lib/dataops/lineage.ts:359-440` |
| `RM-BI-01` | La matrice BCG *Menu Engineering* classe chaque plat par rapport aux moyennes de la période (`avgQty`, `avgRev`) : `star` (`Q≥μQ, R≥μR`), `plowhorse` (`Q≥μQ, R<μR`), `puzzle` (`Q<μQ, R≥μR`), `dog` (`Q<μQ, R<μR`). | `lib/bi/bi-engine.ts:463-480` |
| `RM-ML-01` | L'entraînement MLOps requiert au moins **28 jours** d'historique, impose un **split chronologique 3-way sans fuite** (`trainEnd < valStart < testStart`), décide Champion vs Rollback (`Naive J-7`) **uniquement sur Validation**, et étiquette explicitement l'origine (`live_supabase_orders` vs `synthetic_benchmark_90d`). | `lib/ml/sales-forecast-model.ts:396-460` |
| `RM-IA-01` | Tout message utilisateur vers un agent IA est borné à `2000` caractères et filtré contre injections de prompt, exfiltration de secrets, motifs SQL destructeurs et escalade de rôle. | `lib/ai/agentops.ts:219-305` |
| `RM-IA-02` | Toute donnée externe non fiable (avis clients, notes, mémoire RAG) injectée dans un prompt LLM est assainie et encapsulée dans `<untrusted_data>...</untrusted_data>` ; la sortie LLM est nettoyée contre toute fuite de clé API ou JWT. | `lib/ai/agentops.ts:319-386` |
| `RM-IA-03` | Les agents IA ne disposent que de **8 outils `read_only`** dans `AGENT_TOOL_REGISTRY` avec politique `deny-by-default` ; aucun outil d'écriture ou de suppression financière n'existe. | `lib/ai/agentops.ts:93-175` |
