# Rapport d'Exécution & Qualité des Données — Jannat Bloudan

## 1. Rapport d'exécution réel du pipeline (`npm run dataops:audit`)

Exécution archivée dans [`docs/reports/dataops-execution-report.json`](file:///c:/Users/MSI/Downloads/pfe-main/pfe-main/docs/reports/dataops-execution-report.json) le **29/11/2026 à 14:49:05 UTC** :

| Paramètre d'exécution | Valeur observée |
|---|---|
| **Mode source (`sourceMode`)** | `isolated_validation_fixture_supabase_unreachable` *(données de fixture isolées — aucun accès écriture production, suite au `NXDOMAIN` sur `cddqfgiffgaztgkrcyep.supabase.co`)* |
| **Durée totale (incluant tentative réseau)** | `7 145 ms` (dont **`5 ms`** d'exécution pure du pipeline DataOps) |
| **Version du graphe de lignage** | `2.1.0` (`14` nœuds · `13` arcs) |
| **Volumes traités** | `5` commandes brutes · `4` paiements · `4` lignes `order_items` · `4` produits |
| **Déduplication** | `1` doublon exact supprimé (`ord-101` : `5 → 4` commandes) · `0` doublon paiements |
| **Nettoyage & validation schémas** | `4` commandes valides · `0` rejetée |
| **Intégrité référentielle** | **`OK`** — `0` `order_items` orphelin, `0` référence produit manquante, `0` paiement orphelin |
| **Réconciliation financière** | **`OK`** — `3` commandes actives (`ord-104` annulée exclue), `3/3` rapprochées (**100 %**), CA commandes `109,70 €` vs encaissements `109,69 €`, delta `0,01 €` (`1` arrondi TVA/espèces ≤ `0,02 €`), dérive cumulée `0,01 €` < seuil `0,50 €` (`cumulativeDriftAlert: false`) |
| **Empreinte cryptographique (`datasetFingerprint`)** | `1aba5789e4b67740` (SHA-256 déterministe) |
| **Verdict Porte DataOps (`gatePassed`)** | **`true`** |

---

## 2. Qualité 4D & Gouvernance PII (`Ops Hub`)

En complément de l'audit en ligne de commande, [`lib/ops/devops-dataops-mlops.ts`](file:///c:/Users/MSI/Downloads/pfe-main/pfe-main/lib/ops/devops-dataops-mlops.ts) évalue en continu 4 dimensions de qualité (Complétude, Unicité, Validité, Fraîcheur) et produit le Feature Store consommé par les agents IA (`4/4 PASS`, couverture V8 **97,53 % lignes**, **100 % fonctions**).

| Table ERP / IA | Niveau PII | Accès autorisé | Contrôles appliqués |
|---|---|---|---|
| `public.products` & `categories` | `none` | Lecture publique / Écriture `ADMIN` | Prix ≥ 0, stock ≥ 0, synchronisation `BroadcastChannel` + `no-store` |
| `public.order_items` | `none` | RLS + `ADMIN`/`STAFF` | Intégrité référentielle `order_id` et `product_id` |
| `public.orders` & `payments` | `medium` | RLS + `ADMIN`/`STAFF`/`CAISSIER` | Déduplication ID, filtrage statuts annulés, réconciliation `±0,02 €` + dérive cumulée |
| `public.reservations` | `high` | RLS + `ADMIN`/`STAFF` | Jamais exposée aux outils client |
| `public.reviews` | `low` | Lecture publique / Écriture AUTH | Assainissement anti-injection indirecte (`sanitizeUntrustedContextData`) avant RAG |
| `public.audit_logs` | `medium` | Strictement `ADMIN` (lecture seule) | Immuabilité garantie, outil IA `read_audit_anomalies` réservé `ADMIN` |

---

## 3. Transparence sur la portée des données validées

- Les contrôles de logique DataOps (lignage, déduplication, idempotence, intégrité référentielle, réconciliation unitaire et cumulée) sont **exécutés et validés localement sur fixtures isolées**.
- L'audit lecture seule sur les tables réelles de production reste conditionné à la mise à jour de la référence Supabase active dans `.env.local` (cf. [`MANUAL-ACTIONS.md`](file:///c:/Users/MSI/Downloads/pfe-main/pfe-main/docs/final-validation/MANUAL-ACTIONS.md)).
