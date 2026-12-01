# Modèle de données et sources

## 1. Sources de vérité schéma

| Source | Nature | Usage mémoire |
|--------|--------|---------------|
| `scripts/01-create-database-schema.sql` | Schéma ERP Jannat (évolution) | **Référence principale** |
| `scripts/04-qr-flow-and-ai-schema.sql` … `68-qr-order-checkout.sql` | Évolutions fonctionnelles | Historique migrations métier |
| `supabase/migrations/*.sql` | 3 fichiers | Sous-ensemble versionné CI |
| `docs/DATABASE_SCHEMA.sql` | Schéma générique « restaurant » | **Illustratif** — tables `users` password_hash ≠ modèle Supabase Auth réel |

**Attention académique** : Supabase Auth gère `auth.users` ; les profils métier sont synchronisés via metadata rôle et tables applicatives (`client_profiles`, staff, etc. — voir scripts 05, 23).

---

## 2. Domaines entités (agrégats principaux)

### 2.1 Catalogue

- `categories`, `products` (nomenclature restaurant réelle : manakish, tajines, shisha…)
- Variantes, modificateurs, extras — APIs `admin/variants`, `admin/modifiers`
- Images storage — migrations `20-menu-product-images-storage.sql`
- Homepage sections — `58-menu-homepage-sections.sql`

### 2.2 Commandes & opérations

- `orders`, `order_items`, snapshots options bilingues (`62-order-item-options-snapshot.sql`)
- Stations : acceptation, refus, remplacement (`29-station-acceptance-and-availability.sql`)
- Tables QR : `restaurant_tables`, sessions, merges (`24`, `27`, `35`)

### 2.3 Caisse & finance

- Factures, lignes, paiements, offres, crédit client (`14-caisse-intelligence-complete.sql`, `31-client-credit`)
- Mouvements caisse, sorties, clôtures (`13`, `17`)
- TVA paramétrable admin (`admin/finance-tax-settings`)

### 2.4 Stocks & achats

- Alertes stock — `api/stock/*`
- Achats planifiés, fournisseurs, factures fournisseur (`12-supplier-invoices.sql`, pages admin purchases)

### 2.5 Événements & réservations

- Événements publics/privés, billets, liste d'attente
- Microservice `reservation-service`

### 2.6 BI, IA, audit

- `audit_logs` (produit, API, caisse)
- Embeddings mémoire client / RAG — pgvector 1536d (scripts dataops, `04-qr-flow-and-ai-schema.sql`)
- `agent_executions`, feedback agents (observability)

---

## 3. Lignage DataOps (logique)

Implémentation : `lib/dataops/lineage.ts`

1. Extraction commandes, lignes, paiements, produits, réservations, audit.
2. Déduplication par identifiant.
3. Nettoyage montants, dates, statuts.
4. Réconciliation commandes ↔ paiements (tolérance unitaire, plafond cumulatif documenté).
5. Score qualité 4D → consommateurs BI, Feature Store, MLOps, agents.

**Données live** : bloquées si Supabase injoignable ; tests sur fixtures isolées (`test:dataops`).

---

## 4. Sécurité données

- RLS : scripts `63-public-rls-hardening.sql`, `64-sensitive-data-lockdown.sql`
- Vérification : `db:check-rls` (script — non exécuté en analyse)
- Service role **uniquement** serveur admin (`lib/auth/admin-api.ts`)

---

## 5. Microservices et bases

Variables `AUTH_DATABASE_URL`, `MENU_DATABASE_URL`, `ORDER_DATABASE_URL` — typiquement même cluster PG avec schémas ou URLs distinctes (`.env.microservices`).