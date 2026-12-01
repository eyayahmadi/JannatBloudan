# 20 — Plan des Captures d'Écran à Réaliser pour le Rapport Final

> **Règle absolue d'hygiène académique** (tirée de l'analyse des exemples ESPRIT) :
> - Utiliser **uniquement des données de démonstration propres et réalistes** (jamais de `"testtt"`, `"aaaa"` ou fautes visibles).
> - **Masquer ou flouter toute donnée personnelle réelle** (emails privés, numéros de téléphone de clients, clés API, URLs de tokens) avant insertion.
> - Résolution recommandée : Desktop `1440×900` et Mobile QR `375×812`.

---

| ID Capture | Page / Commande à capturer | Rôle / Contexte | Éléments précis à montrer au jury | Chapitre / Section cible |
|---|---|---|---|---|
| `CAP-01` | `/menu` (bascule `FR` puis `AR`) | Public | Cartes produits propres, filtres catégories, bascule `dir="rtl"` arabe sans débordement | Release 1 — Sprint 1 |
| `CAP-02` | `/admin/menu/products` + `/table/1/menu` côte à côte | `ADMIN` + QR | Modification d'un prix/stock côté admin et propagation instantanée côté QR (`no-store` + `BroadcastChannel`) | Release 1 — Sprint 1 |
| `CAP-03` | `/login`, `/forbidden` (403), `/admin/users` | `CLIENT` vs `ADMIN` | Contrôle d'accès RBAC 8 rôles canoniques et page `403` propre | Release 1 — Sprint 1 |
| `CAP-04` | `/table/1/menu` (vue Mobile `375×812`) | Client QR | Sélection variantes/suppléments, panier mobile et suivi statut commande | Release 1 — Sprint 2 |
| `CAP-05` | `/server/tables` & `/pos` | `SERVER` | Plan de salle avec badges statuts (`free`, `occupied`, `billing`, `needs_cleaning`) | Release 1 — Sprint 2 |
| `CAP-06` | `/kitchen/orders` + aperçu ticket thermique | `KITCHEN` | File KDS temps réel + ticket bilingue FR/AR **sans prix** | Release 1 — Sprint 2 |
| `CAP-07` | `/caisse` (paiement fractionné + onglet crédits) | `CASHIER` | Ventilation `espèces + carte`, décomposition HT/TVA 19%/7%, clôture | Release 2 — Sprint 3 |
| `CAP-08` | `/delivery` & `/delivery/track/[id]` | `CLIENT` / `DELIVERY` | Tunnel commande livraison, paiement Stripe EUR et carte GPS Leaflet | Release 1/2 — Livraison |
| `CAP-09` | `/events` & `/admin/events/[id]/scan` | `CLIENT` / `ADMIN` | Billetterie événementielle, liste d'attente et scan billet QR | Release 2 — Sprint 4 |
| `CAP-10` | `/admin/supplier-invoices` | `ADMIN` | Extraction OCR JSON structurée + score `extraction_confidence` + matching ingrédients | Release 2 — Sprint 4 |
| `CAP-11` | `/admin/bi` (BI Studio) | `ADMIN` | Sélecteur KPI × Dimension × Graphique, Matrice BCG *Menu Engineering*, Heatmap 7×6 et synthèse NLG | Release 3 — Sprint 5 |
| `CAP-12` | `/admin/ops-hub` | `ADMIN` | Score Qualité 4D (`A..D`), Lignage DataOps, Feature Store, Matrice Fiscale DE (`tseSignature: null`) | Release 3 — Sprint 5 |
| `CAP-13` | `/admin/ai/forecast` | `ADMIN` | Badge `dataOrigin`, KPI Test MAE (`43,61 €`) / WAPE (`3,42 %`), tableau 4 plis Rolling CV, statut Drift, export MLflow JSON | Release 3 — Sprint 6 |
| `CAP-14` | `/admin/ai/coordinator` & `/admin/copilot` | `ADMIN` | Supervision des 14 agents (8 live / 6 poc), démonstration refus AgentOps sur prompt injection | Release 3 — Sprint 6 |
| `CAP-15` | Sorties Terminal (QA & DevSecOps) | Local CLI | `npm audit --omit=dev` (`0 Crit / 0 High`), `test:all` (`76/76 PASS`), V8 Coverage (`97,56 %`), `test:microservices:fault` (`2,43 s`) | Release 4 — Validation |
