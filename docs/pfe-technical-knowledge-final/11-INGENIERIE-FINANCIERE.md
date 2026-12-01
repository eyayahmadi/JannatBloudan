# 11 — Ingénierie Financière, Équations Exactes & Cadre Fiscal Allemand

> Toutes les formules, tolérances, invariants et limites ci-dessous sont extraits directement des modules `lib/tax/calculate-tax.ts`, `lib/caisse/*`, `lib/credit/process-credit.ts`, `lib/dataops/lineage.ts` et `lib/compliance/de-fiscal-readiness.ts`.

---

## 1. Décomposition TTC → HT / TVA en Centimes Entiers (`lib/tax/calculate-tax.ts`)

Les prix de la carte étant affichés **TTC** (conformément au droit allemand de la consommation *PAngV*), la décomposition en HT et TVA s'effectue en **centimes entiers** afin d'éliminer les imprécisions binaires IEEE 754 (`0.1 + 0.2 !== 0.3`).

### 1.1 Équations exactes
Soit $TTC \ge 0$ le montant TTC en euros, $\varepsilon = \texttt{Number.EPSILON}$, et $r \in \{19,\; 7\}$ le taux de TVA normalisé en pourcentage (accepte `19` ou `0.19` via `normalizeVatRatePercent()`) :

$$TTC_c = \operatorname{round}\big((TTC + \varepsilon) \times 100\big)$$
$$HT_c = \operatorname{round}\!\left(\frac{TTC_c}{1 + r / 100}\right), \qquad TVA_c = TTC_c - HT_c$$
$$HT = \frac{HT_c}{100}, \qquad TVA = \frac{TVA_c}{100}, \qquad \mathbf{HT + TVA \equiv TTC}$$

*(Note transparente relevée dans le code : la ligne 15 de `lib/tax/calculate-tax.ts` porte encore un ancien commentaire `Default VAT rate for Tunisia restaurant context (19%)` hérité du démarrage du projet ; mathématiquement, le taux standard allemand UStG § 12(1) est identiquement de **19 %** sur place et le taux réduit UStG § 12(2) de **7 %** à emporter.)*

### 1.2 Plafonnement des remises (`calculateInvoiceTotalsFromGrossTtc`)
Soit $G \ge 0$ le brut TTC et $D \ge 0$ la remise TTC :
$$D_{\text{cap}} = \operatorname{round}_2\big(\min(D,\; G)\big), \qquad TTC_{\text{net}} = \operatorname{round}_2\big(\max(0,\; G - D_{\text{cap}})\big)$$
Puis décomposition de $TTC_{\text{net}}$ via `calculateTaxFromTtc()`. **Invariant garanti** : aucune facture ne peut être négative.

### 1.3 Exemples numériques vérifiés par tests unitaires (`test:tax` 3/3 & `test:financial` 6/6, V8 **100 %**)
| Scénario | Entrée TTC | Taux TVA | Remise | HT calculé | TVA calculée | Total TTC | Invariant `HT+TVA=TTC` |
|---|---:|---:|---:|---:|---:|---:|:---:|
| Sur place (UStG 19 %) | `10,00 €` | `19 %` | `0,00 €` | `8,40 €` | `1,60 €` | `10,00 €` | Exact (`1000 c`) |
| À emporter (UStG 7 %) | `10,00 €` | `7 %` | `0,00 €` | `9,35 €` | `0,65 €` | `10,00 €` | Exact (`1000 c`) |
| Remise supérieure au brut | `15,00 €` | `19 %` | `25,00 €` | `0,00 €` | `0,00 €` | `0,00 €` | Exact (`D_cap = 15,00 €`) |
| Montant critique arrondi | `19,99 €` | `19 %` | `0,00 €` | `16,80 €` | `3,19 €` | `19,99 €` | Exact (`1999 c`) |

---

## 2. Paiements Simples, Fractionnés, Hospitalité & Idempotence (`lib/caisse/process-payment.ts`)
- **Moyens autorisés** : `METHODS = {"cash", "card", "online", "wallet", "hospitality"}`.
- **Validation de somme** : avec $\text{EPS} = 0{,}03\;\text{€}$ et $S = \operatorname{round}_2(\sum_{k=1}^{m} p_k)$, le paiement est accepté si et seulement si :
  $$|S - TTC| \le 0{,}03\;\text{€} \quad \text{ou} \quad (\text{billing\_type} \in \{\text{hospitality}, \text{complimentary}\} \land TTC < 0{,}03 \land p_1 = 0)$$
- **Idempotence & conflits** :
  - `status === "paid"` → retour `200 OK` sans ré-insertion.
  - `status ∈ {"cancelled", "refunded"}` → rejet `409 Conflict`.
- **Reste à payer (`lib/caisse/invoice-remaining.ts`)** : vérifié par `test:invoice-remaining` (**5/5 PASS**), calcule le solde restant après paiements partiels ou remises.
- **Clôture session automatique** : si toutes les factures non annulées de la session sont `paid`, `table_sessions.paid = true` et la table passe à `needs_cleaning`.

---

## 3. Crédits Clients, Dépenses, Mouvements & Clôture de Caisse
- **Crédits clients (`lib/credit/process-credit.ts`, `/api/caisse/credit/*`)** : gestion des comptes débiteurs, imputation de factures, règlements ultérieurs et relances.
- **Mouvements caisse (`lib/caisse/cash-movements.ts`, `/api/caisse/{employee-advance,external-income,urgent-purchases,movement-attachment}`)** : traçabilité des sorties espèces, avances sur salaire, achats urgents avec justificatif photo et revenus externes.
- **Clôture journalière (`/api/caisse/closing`, `/api/caisse/export`, `/api/caisse/revenue/daily`)** : consolidation des recettes par mode de paiement, calcul de l'écart espèces (`variance = counted_cash - expected_cash`) et export comptable interne.

---

## 4. Réconciliation Financière Anti-Masquage (`lib/dataops/lineage.ts`)
Pour chaque commande active $i \in \{1,\dots,N\}$ (hors `cancelled`/`void`/`refunded`), soit $\Delta_i = \operatorname{round}_2(\text{order}_i.\text{total} - \sum \text{payments}_i)$ :
- **Tolérance unitaire** : $|\Delta_i| \le 0{,}02\;\text{€}$ (justifiée par arrondis TVA/split).
- **Plafond anti-masquage de dérive cumulée** :
  $$\text{cumulativeDriftAlert} = \Big(\big|\sum_{i:\,|\Delta_i|\le 0{,}02} \Delta_i\big| > \max(0{,}50\;\text{€},\; 0{,}005 \times N)\Big)$$
  Détecte toute dérive systématique (ex. 100 commandes à `-0,02 €` = `-2,00 €` cumulés > `0,50 €` → alerte déclenchée, prouvé par `test:dataops` **7/7 PASS**).

---

## 5. Audit Cryptographique SHA-256 : Portée Exacte & Limite Honnête
- **Dans `lib/security/hardening.ts:135-176`** : implémente `computeAuditChainHash(previousHash, entry)` et `verifyAuditChain(entries)` (chaînage séquentiel `GENESIS → h_1 → h_2 → ...`, testé dans `tests/devsecops.test.ts`).
- **Dans `lib/caisse/audit.ts:30`** : `insertCaisseAudit()` assainit récursivement `old_values`, `new_values` et `metadata` (`sanitizeAuditMetadata`), génère un `correlation_id` UUID et appelle `computeAuditChainHash("EVENT", ...)` pour produire un sceau `integrity_sha256` **par événement** (sans relire le hash de la ligne précédente en base).
- **Limite documentée** : ce sceau détecte l'altération des champs d'un événement, mais ne constitue ni un chaînage global WORM/HSM ni une signature TSE fiscale.

---

## 6. Distinction Stricte : Règles Implémentées vs Obligations Fiscales Allemandes (`lib/compliance/de-fiscal-readiness.ts`)

| Obligation allemande | Statut dans le code | Ce qui est implémenté | Ce qui reste requis avant usage fiscal légal DE |
|---|---|---|---|
| **UStG § 12 (TVA 19 % / 7 %)** | `ready` | Arithmétique centimes exacte (`HT + TVA = TTC`), Stripe EUR idempotent | Validation mapping taux par article avec *Steuerberater* |
| **GoBD (Traçabilité & Réconciliation)** | `ready` / `partial` | `audit_logs` SHA-256, réconciliation DataOps, doc `DISASTER-RECOVERY.md` | Politique de conservation immuable **10 ans** validée par comptable DE |
| **KassenSichV / § 146a AO (TSE BSI)** | `external_required` | **Aucune TSE factice simulée** (`tseSignature: null` explicite) | Intégration obligatoire d'une **TSE certifiée BSI TR-03153** (ex. *Fiskaly* ou *Swissbit Cloud TSE*) |
| **DSFinV-K (Export contrôle fiscal)** | `partial` | Schéma pédagogique `dsfinvk-preview-v0` (avertissement *Ne pas soumettre au Finanzamt*) | Génération d'archive officielle via le prestataire TSE certifié |
| **RGPD / DSGVO** | `ready` | RBAC, RLS, `sanitizeAuditMetadata`, garde-fous AgentOps anti-exfiltration | Registre de traitement & mentions légales validées côté restaurant |

- **Diagrammes associés** : `diagrammes/finance/FIN-01-tva-centimes-split-audit.mmd`, `FIN-02-reconciliation-derive-cumulee.mmd`, `diagrammes/uml/UML-DSO-03-caisse-split-tva-audit.puml`.
