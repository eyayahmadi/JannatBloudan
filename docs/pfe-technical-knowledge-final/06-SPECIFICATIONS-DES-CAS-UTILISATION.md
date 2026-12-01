# 06 — Spécifications Textuelles Détaillées des Cas d'Utilisation Critiques

> Ce document complète `05-CONCEPTION-UML.md` en fournissant les fiches textuelles normalisées (format ingénierie ESPRIT / UML) des **10 cas d'utilisation structurants** du système, strictement alignées sur le code réel.

---

### UC-01 — Modifier un produit catalogue et synchroniser tous les canaux en temps réel
- **Acteur principal** : Administrateur (`ADMIN`) — **Acteurs indirects** : Client QR, Serveur, Caissier
- **Objectif** : Mettre à jour prix, disponibilité, stock ou photo avec propagation instantanée multi-canaux sans cache obsolète.
- **Préconditions** : Session authentifiée avec `normalizeRole(role) === "ADMIN"` ; produit existant dans `public.products`.
- **Déclencheur** : Validation du formulaire d'édition sur `/admin/menu/products`.
- **Scénario nominal** :
  1. Si une image est téléversée, `POST /api/admin/upload` contrôle les magic bytes (`PNG`/`JPEG`/`WebP`) via `validateImageMagicBytes()` puis stocke dans Supabase Storage (`menu-product-images`).
  2. `PATCH /api/admin/products/[id]` exécute `requireAdmin()`, valide le payload, met à jour `public.products` et insère une trace dans `public.audit_logs`.
  3. Le serveur exécute `invalidateMenuCache()` et sert `GET /api/menu` avec `Cache-Control: no-store`.
  4. Le client diffuse `menu:updated` sur `BroadcastChannel` (`lib/realtime/bus.ts`), déclenchant le rafraîchissement des écrans Public, QR, Serveur et POS.
- **Scénarios alternatifs / erreurs** :
  - *A1* : Image falsifiée (ex. SVG renommé `.png`) → rejet `400 Bad Request`.
  - *A2* : Utilisateur non connecté (`401`) ou non-ADMIN (`403`).
- **Postconditions** : Catalogue unifié à jour en 4 langues (`fr`/`en`/`de`/`ar`) et modification auditée.

---

### UC-02 — Passer une commande QR à table et router automatiquement vers les 3 stations KDS
- **Acteur principal** : Client (anonyme QR ou `CLIENT`) — **Acteurs secondaires** : Préparateurs `KITCHEN`, `BAR`, `SHISHA`
- **Objectif** : Permettre la commande autonome sur smartphone avec routage production automatique et impression bilingue.
- **Préconditions** : QR de table valide ; produits actifs et en stock.
- **Scénario nominal** :
  1. Le client scanne le QR → `/table/[tableId]/menu` résout la table (`/api/public/table-resolve`) et charge `/api/menu` (`no-store`) dans sa langue (avec `dir="rtl"` si arabe).
  2. Le client personnalise variantes/suppléments et valide son panier (`POST /api/orders/qr`).
  3. Le serveur recalcule les prix depuis `products`/`product_options` (`validate-order-items.ts`) et invoque la RPC atomique `insert_table_order_with_items`.
  4. Les triggers SQL routent chaque `order_item` vers sa station (`KITCHEN`, `BAR` ou `SHISHA`), décrémentent le stock et synchronisent la facture de session.
  5. Les écrans KDS affichent la ligne via `v_station_queue`, impriment le ticket thermique bilingue FR/AR sans prix (`lib/print/kitchen-ticket.ts`) et font avancer les états (`new → accepted → preparing → ready`).
- **Scénarios alternatifs / erreurs** :
  - *A1* : Produit passé en rupture entre-temps → rejet `409`/`400` avec message clair.
  - *A2* : Station refuse un article → `POST /api/stations/items/[id]/refuse` (ou remplacement via `/replace`).
- **Postconditions** : Commande persistée, stock ajusté, production notifiée.

---

### UC-03 — Encaisser une facture (simple, fractionnée ou hospitalité) et libérer la table
- **Acteur principal** : Caissier (`CASHIER`) ou Administrateur (`ADMIN`)
- **Objectif** : Encaisser avec TVA exacte au centime, idempotence anti-doublon et traçabilité SHA-256.
- **Préconditions** : Session `CASHIER`/`ADMIN` ; facture existante en statut `open`.
- **Scénario nominal** :
  1. Le caissier sélectionne la table sur `/caisse`, vérifie le total TTC (décomposé en HT/TVA centimes via `calculateTaxFromTtc()`) et saisit une ou plusieurs parts (`cash`, `card`, `online`, `wallet`, `hospitality`).
  2. `POST /api/caisse/payment` vérifie `requireRoles(["ADMIN", "CASHIER"])` puis appelle `processInvoicePayment()`.
  3. Le moteur vérifie `|Σ parts - totalDue| ≤ 0,03 €` (sauf cas `hospitality` à `0,00 €`), insère chaque ligne dans `payments`, passe `invoices.status = 'paid'` et enregistre `payment_stage` + `payment_split`.
  4. `insertCaisseAudit()` assainit les métadonnées (`sanitizeAuditMetadata`), calcule `integrity_sha256` et écrit dans `audit_logs`.
  5. Si toutes les factures non annulées de la session sont `paid`, `table_sessions` est fermée (`paid=true`) et `restaurant_tables.status` bascule vers `needs_cleaning`.
- **Scénarios alternatifs / erreurs** :
  - *A1* : Requête rejouée sur facture déjà `paid` → retour idempotent `200 OK` sans doublon.
  - *A2* : Facture `cancelled`/`refunded` → `409 Conflict`.
  - *A3* : Somme des parts différente du TTC (> `0,03 €`) → `400 Bad Request`.
- **Postconditions** : Encaissement comptabilisé, table en attente de nettoyage, audit enregistré.

---

### UC-04 — Commander en livraison avec paiement Stripe durci et suivi GPS
- **Acteurs** : `CLIENT`, `DELIVERY`, `Stripe API`
- **Préconditions** : Panier livraison valide (montant EUR dans bornes), Stripe configuré.
- **Scénario nominal** : Soumission `/delivery` → `POST /api/payments/stripe` (rate-limit fenêtre glissante + bornes EUR + `Idempotency-Key`) → confirmation webhook `Stripe-Signature` → prise en charge livreur (`/delivery/dashboard`) → suivi carte Leaflet `/delivery/track/*` → `delivered`.
- **Erreurs** : Trop de tentatives (`429 Too Many Requests`), signature webhook invalide (`400`).

---

### UC-05 — Numériser une facture fournisseur par OCR IA et mettre à jour le stock
- **Acteurs** : `ADMIN`, `OpenAI API`
- **Préconditions** : Session `ADMIN`, document image/PDF facture.
- **Scénario nominal** : Upload sur `/admin/supplier-invoices` → `extract.ts` produit JSON structuré + `extraction_confidence` → `match.ts` apparie chaque ligne à `public.ingredients` → enregistrement `pending_review` → relecture et validation humaine → mise à jour `ingredients.stock_quantity` et `unit_cost`.
- **Alternatifs / erreurs** : Confiance faible ou libellé inconnu → correction/création manuelle avant validation.

---

### UC-06 — Gérer les événements publics (billetterie QR, liste d'attente) et privatisations
- **Acteurs** : Client, Staff (`SERVER`/`ADMIN`), `ADMIN`
- **Scénario nominal** : Vérification capacité (`event-availability.ts`) → émission billet QR (`event_bookings`) → scan contrôle d'accès `/admin/events/[id]/scan` (`checked_in_at`). Si complet → ajout `event_waitlist` et promotion sur annulation. Pour privatisations → demande `event_requests` → devis `event_quotes` → suivi `preparation-items`.
- **Erreurs** : Double scan QR → rejet `409`.

---

### UC-07 — Explorer la Business Intelligence dans BI Studio (BCG, Heatmap & NLG)
- **Acteur** : `ADMIN`
- **Scénario nominal** : Accès `/admin/bi` → `GET /api/admin/bi?period=30d` → collecte 8 tables ERP → calcul 5 KPI & 8 dimensions → recommandation automatique `recommendChartType()` → classification BCG `classifyMenuEngineering()` → heatmap `7×6` → décisions priorisées + synthèse NLG → export CSV.
- **Alternatif** : Base Supabase indisponible → bascule explicite `source: "demo-fallback"`.

---

### UC-08 — Exécuter le contrôle DataOps (Qualité 4D, Lignage & Réconciliation anti-masquage)
- **Acteur** : `ADMIN`
- **Scénario nominal** : Accès `/admin/ops-hub` ou CLI → `deduplicateById()` → `cleanAndValidateOrders()` → `checkReferentialIntegrity()` → `reconcileOrdersVsPayments(0.02)` + contrôle dérive cumulée `|Σ Δ_i| > max(0,50 €, 0,005 × N)` → `computeDataQualityReport()` (notes `A..D`) + `buildAiFeatureStore()`.
- **Erreurs / Alertes** : Paiements orphelins ou dérive cumulée → statut `CRITICAL` affiché avec lien de remédiation.

---

### UC-09 — Entraîner et consulter les prévisions de ventes MLOps v2.1
- **Acteur** : `ADMIN`
- **Scénario nominal** : `GET /api/ai/forecast` → agrégation série journalière (≥ 28 j, origine étiquetée `live_supabase_orders` ou `synthetic_benchmark_90d`) → split chronologique 3-way (`58/14/18 j`, `leakageCheckPassed=true`) → sélection Champion/Rollback (`Naive J-7`) sur Validation → évaluation finale sur Test isolé + Rolling-Origin CV (`4 plis × 7 j`) → détection Drift → persistance JSON + export MLflow `mlflow-run-export-v1`.
- **Alternatif** : Si MAE Validation OLS > Naive → rollback automatique vers `seasonal-naive-j7-v1.0`.

---

### UC-10 — Interagir avec le Copilote IA / Multi-Agents sous gouvernance AgentOps v2.2
- **Acteurs** : Client (`role=client`) ou `ADMIN` (`role=admin` / `/api/ai/coordinator`)
- **Scénario nominal** : Si admin → `requireAdmin()` → `guardAgentInput()` + `authorizeAgentTool()` (`read_only`) → lecture contexte + mémoire RAG (`pgvector`/`Pinecone`) + historique Redis → `sanitizeUntrustedContextData()` (`<untrusted_data>`) → OpenAI LLM (ou fallback déterministe) → `validateAgentOutput()` → journal `agent_executions`.
- **Erreurs / Attaques** : Injection de prompt, SQL destructeur, exfiltration clé API, escalade client→admin → rejet sécurisé `intent: "guardrail_blocked"` + log `status: "blocked"`.
