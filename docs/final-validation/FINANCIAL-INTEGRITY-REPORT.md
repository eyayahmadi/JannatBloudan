# Rapport d'Intégrité Financière & Contexte Réglementaire Allemand — Jannat Bloudan

## 1. Intégrité arithmétique et transactionnelle vérifiée

| Règle financière vérifiée | Implémentation réelle | Preuve de validation |
|---|---|---|
| **Arithmétique en centimes entiers (anti-flottants)** | [`lib/tax/calculate-tax.ts`](file:///c:/Users/MSI/Downloads/pfe-main/pfe-main/lib/tax/calculate-tax.ts) convertit les montants TTC via `toCents()` / `fromCents()` afin de garantir $\text{HT} + \text{TVA} = \text{TTC}$ au centime exact. | `test:tax` (3/3) + `test:financial` (**Financial 1** : 18 combinaisons 19 % et 7 %, couverture V8 **100 % lignes**) |
| **Plafonnement des remises** | `calculateInvoiceTotalsFromGrossTtc()` borne toute remise au montant brut TTC (`0 €` minimum, jamais de facture négative). | `test:financial` (**Financial 2 & 3**) |
| **Paiements partiels, multiples & idempotence caisse** | [`lib/caisse/process-payment.ts`](file:///c:/Users/MSI/Downloads/pfe-main/pfe-main/lib/caisse/process-payment.ts) rejette les factures `cancelled`/`refunded` (`409`), retourne de façon **idempotente** les factures déjà `paid` (protection anti-double encaissement), vérifie la somme des paiements multi-moyens (`cash`, `card`, `online`, `wallet`, `hospitality`) et journalise via `insertCaisseAudit`. | `test:invoice-remaining` (5/5) + revue de code |
| **Paiements en ligne Stripe** | [`app/api/payments/stripe/route.ts`](file:///c:/Users/MSI/Downloads/pfe-main/pfe-main/app/api/payments/stripe/route.ts) impose la devise `EUR`, borne le montant (`0,50 €` à `5 000 €`), applique un rate-limit anti-abus et transmet `Idempotency-Key` à l'API Stripe pour éviter les doubles prélèvements sur retry réseau. | `test:financial` (RateLimit 5) + revue de code |
| **Réconciliation financière DataOps** | [`lib/dataops/lineage.ts`](file:///c:/Users/MSI/Downloads/pfe-main/pfe-main/lib/dataops/lineage.ts) rapproche les commandes actives et paiements avec tolérance unitaire `±0,02 €` (arrondis centimes TVA/split) **doublée d'un plafond d'alerte sur la dérive cumulée** (`max(0,50 €, 0,005 € × N)`). Aucune auto-correction silencieuse en production. | `test:dataops` (7/7), `dataops-execution-report.json` |

---

## 2. Analyse honnête du contexte réglementaire allemand (Erfurt, Allemagne)

*(Analyse d'ingénierie informative — ne constitue ni un avis juridique ni une certification fiscale officielle.)*

| Exigence allemande | Périmètre applicable au restaurant | État réel dans Jannat Bloudan | Intégration externe requise avant exploitation fiscale officielle |
|---|---|---|---|
| **TVA allemande (UStG — 19 % sur place / 7 % à emporter)** | Calcul HT/TVA/TTC sur les factures | **Supporté** (`calculateTaxFromTtc` paramétrable 19 % et 7 %, vérifié en centimes exacts) | Vérifier la configuration des taux par canal dans `/admin/taxes` |
| **RGPD / DSGVO** | Données clients (réservations, livraisons, avis, mémoire RAG) | **Partiellement couvert** (classification PII, minimisation dans logs, RLS/RBAC) | Registre des traitements, politique de conservation automatisée et validation juridique/DPO externe |
| **GoBD (Principes de comptabilité numérique)** | Traçabilité, horodatage, conservation 10 ans, non-altération | **Socle préparatoire** (`audit_logs` + empreinte SHA-256 + `correlation_id`) | Archivage WORM certifié + politique de rétention 10 ans validée par *Steuerberater* |
| **KassenSichV & TSE (Technische Sicherheitseinrichtung)** | Obligatoire pour tout système de caisse électronique (*elektronisches Aufzeichnungssystem*) encaissant en espèces/carte en Allemagne (§ 146a AO) | **NON IMPLÉMENTÉ (hors périmètre PFE)** — **aucune fausse TSE ni faux certificat n'a été simulé** | **Intégration obligatoire d'une TSE certifiée BSI** (ex. Fiskaly Cloud TSE, Swissbit ou Epson TSE) avant toute mise en caisse fiscale réelle en Allemagne |
| **DSFinV-K (Export fiscal standardisé)** | Format d'export standard des données de caisse pour contrôle fiscal (*Kassen-Nachschau*) | **NON IMPLÉMENTÉ** (exports CSV/JSON actuels non conformes DSFinV-K) | Module d'export DSFinV-K adossé au prestataire TSE choisi |

> [!CAUTION]
> **Position transparente pour le jury** : Le logiciel **Jannat Bloudan** n'est **pas certifié KassenSichV/TSE**. En contexte d'exploitation fiscale réelle en Allemagne, le module `/caisse` doit impérativement être couplé à un fournisseur **TSE certifié BSI** (ex. Fiskaly API) et validé par un conseiller fiscal (*Steuerberater*).
