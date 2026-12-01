# Rapport de Gouvernance des Données & Privacy (RGPD/DSGVO) — Jannat Bloudan

## 1. Contrats de données, Lignage & Classification PII

Le graphe de lignage [`DATAOPS_LINEAGE_GRAPH`](file:///c:/Users/MSI/Downloads/pfe-main/pfe-main/lib/dataops/lineage.ts) (`v2.1.0`) couvre **14 nœuds** et **13 arcs** documentant pour chaque table source son niveau PII, sa politique d'accès, son SLA de fraîcheur et ses consommateurs BI/ML/IA :

| Catégorie PII | Tables concernées | Mesures de gouvernance appliquées |
|---|---|---|
| **Haute (`high`)** | `public.reservations` (nom, téléphone, email) | RLS + RBAC `ADMIN`/`STAFF` ; exclue des outils IA clients |
| **Moyenne (`medium`)** | `orders`, `payments`, `audit_logs`, `client_memory_embeddings` | RLS + RBAC strict ; assainissement automatique des champs sensibles (`iban`, `cvv`, `token`, `client_secret`) avant journalisation ; mémoire client isolée par `sessionId` |
| **Faible (`low`)** | `reviews` | Assainissement anti-injection indirecte (`sanitizeUntrustedContextData`) avant ingestion RAG |
| **Aucune (`none`)** | `products`, `categories`, `order_items`, agrégats BI, Feature Store | Agrégats anonymisés consommés par BI Studio et le modèle ML |

---

## 2. Données transmises aux fournisseurs IA externes

- **Mode dégradé local (sans clé OpenAI)** : **0 donnée** transmise à un fournisseur IA tiers (moteur déterministe local uniquement).
- **Mode LLM activé (`OPENAI_API_KEY`)** :
  - **Copilote Admin** : reçoit uniquement des **agrégats chiffrés anonymisés** (`ordersToday`, `revenueTodayEur`, `lowStockItems`, compteurs), sans noms ni coordonnées de clients.
  - **Assistant Client** : reçoit le catalogue public et les préférences culinaires isolées de la session en cours, encapsulées dans `<untrusted_data>`.
  - **Recommandation juridique DSGVO** : signer un **DPA (Data Processing Agreement / AVV)** avec OpenAI et Supabase (région UE `eu-west-1` / `eu-central-1`) et désactiver l'utilisation des appels API pour l'entraînement avant mise en production commerciale.

---

## 3. Audit PostgreSQL / Supabase (schéma, requêtes & connectivité)

- **Source unique de vérité** : Supabase/PostgreSQL centralise catalogue, commandes, paiements, réservations, audit et embeddings `pgvector`. La cohérence du catalogue entre Admin, site public, QR, serveur et caisse est validée par `test:menu-i18n` (**7/7 PASS** : invalidation `invalidateMenuCache()`, `Cache-Control: no-store`, `BroadcastChannel` multi-onglets).
- **Connectivité locale** : diagnostiquée avec précision (`aws-1-eu-west-1.pooler.supabase.com:5432` joignable en IPv4, mais tenant `postgres.cddqfgiffgaztgkrcyep` inexistant + `NXDOMAIN` sur `cddqfgiffgaztgkrcyep.supabase.co`).
- **Optimisation & N+1** : les endpoints BI (`/api/admin/bi`), Ops Hub (`/api/admin/ops-hub`) et Forecast (`/api/ai/forecast`) exécutent des requêtes parallèles agrégées (`Promise.all` avec plafonds `.limit(5000)`) plutôt que des boucles N+1 par commande. Aucun nouvel index ni migration n'a été poussé sans validation sur la base live.
- **Conservation légale** : les factures et traces d'audit sont protégées contre toute suppression via les agents IA (`read_only`), préservant les obligations allemandes de conservation comptable (10 ans GoBD/AO).
