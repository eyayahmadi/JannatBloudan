# Rapport sur la Qualité des Données — Jannat Bloudan

## 1. Cadre méthodologique de qualité DataOps

La qualité des données ERP alimentant la Business Intelligence (BI Studio), le Feature Store, le modèle ML de prévision des ventes et les agents IA est évaluée selon **quatre dimensions normalisées** implémentées dans [`lib/ops/devops-dataops-mlops.ts`](file:///c:/Users/MSI/Downloads/pfe-main/pfe-main/lib/ops/devops-dataops-mlops.ts) et complétées par le pipeline de lignage et de réconciliation financière [`lib/dataops/lineage.ts`](file:///c:/Users/MSI/Downloads/pfe-main/pfe-main/lib/dataops/lineage.ts) :

| Dimension | Définition opérationnelle | Contrôles automatisés appliqués |
|---|---|---|
| **Complétude** | Proportion de champs métier requis renseignés (prix, catégorie, horodatage, statut) | Vérification des produits sans catégorie/prix, commandes sans `created_at` ou `id` |
| **Unicité** | Absence de doublons d'enregistrements faussant les agrégats CA / volumes | Déduplication idempotente `deduplicateById()` sur commandes et paiements avec comptage des doublons |
| **Validité** | Conformité aux règles métier et contraintes comptables | Rejet des montants négatifs ou non finis, validation des horodatages ISO, rapprochement Commandes vs Paiements (`±0,02 €`), détection des paiements orphelins |
| **Fraîcheur** | Respect des SLA de latence par source ERP | `orders`/`payments`/`products` en temps réel (`no-store` + `BroadcastChannel`), RAG `pgvector` en cycle quotidien recommandé (`0 3 * * *`) |

---

## 2. Classification de sensibilité (PII) et gouvernance d'accès

Extraite du graphe de lignage vérifié (`DATAOPS_LINEAGE_GRAPH` v2.0.0) :

| Table source | Sensibilité PII | Politique d'accès | Usage BI / IA |
|---|---|---|---|
| `public.products` & `public.categories` | Aucune (`none`) | Lecture publique, écriture `ADMIN` | Catalogue, Matrice BCG, Recommandations |
| `public.order_items` | Aucune (`none`) | RLS + `ADMIN`/`STAFF` | Mix produits, popularité, cross-selling |
| `public.reviews` | Faible (`low`) | Lecture publique modérée | Analyse de sentiment, RAG |
| `public.orders` & `public.payments` | Moyenne (`medium`) | RLS + `ADMIN`/`STAFF`/`CAISSIER` | CA temps réel, réconciliation, prévision ML |
| `public.audit_logs` | Moyenne (`medium`) | Strictement `ADMIN` (immuable) | Détection d'anomalies caisse & remises |
| `public.reservations` | Élevée (`high`) | RLS + `ADMIN`/`STAFF` | Prévision charge de salle (jamais exposée en client) |
| `public.client_memory_embeddings` | Moyenne (`medium`) | `SERVICE_ROLE` / RPC `match_client_memory` | Mémoire sémantique RAG (1536 dims) |

---

## 3. Résultats des contrôles automatisés de qualité et réconciliation

Exécution réelle via `npm run test:dataops` (6/6 PASS, 164 ms) et `npm run test:ops` (4/4 PASS, 205 ms) :

- **Graphe de lignage** : 14 nœuds et 13 arcs vérifiés sans référence orpheline.
- **Déduplication idempotente** : sur un lot contenant 1 doublon exact d'identifiant (`ord-1`), suppression confirmée (`3 → 2` lignes uniques).
- **Nettoyage des schémas** : rejet confirmé de 100 % des lignes corrompues (montant négatif `-12 €` et date malformée `"not-a-date"`).
- **Réconciliation financière** :
  - **Cas nominal avec paiement fractionné** (`o1 = 45,50 €` réglée par `25,50 € + 20,00 €`, `o2 = 30,00 €`, `o3` annulée exclue) → **`matchRatePct = 100 %`**, **`deltaEur = 0,00 €`**, statut **`OK`**.
  - **Cas anomalie** (sous-paiement de `15 €` + 1 paiement orphelin sur commande inexistante `o-ghost`) → **`unmatchedOrdersCount = 1`**, **`orphanPaymentsCount = 1`**, statut **`CRITICAL`** levé immédiatement.
- **Reproductibilité** : empreinte SHA-256 (`datasetFingerprint`, 16 hex) strictement identique sur deux exécutions successives.

---

## 4. Transparence sur la base distante locale

Lors des validations locales sur le poste Windows, l'hôte Supabase configuré dans `.env.local` n'était pas résolvable par DNS (`ENOTFOUND`). Les contrôles qualité ont donc été validés sur des jeux déterministes isolés sans toucher aux données réelles de production ; l'exécution sur la base live fait partie des vérifications finales listées dans [`MANUAL-ACTIONS.md`](file:///c:/Users/MSI/Downloads/pfe-main/pfe-main/docs/final-validation/MANUAL-ACTIONS.md).
