# Guide Exact des Captures d'Écran — Chapitre Réalisation

> **Bonne nouvelle** : Grâce à la macro intelligente `\captureOuPlaceholder` dans `PREAMBULE-A-VERIFIER.tex`, ton rapport LaTeX **compile déjà sans aucune erreur** !
> - Les **23 diagrammes UML & Architecture** (design 100 % unifié) sont déjà prêts dans `figures/`.
> - **6 captures d'écran réelles** du site sont déjà incluses dans `figures/`.
> - Pour les **12 captures restantes**, un encadré propre s'affiche automatiquement. **Dès que tu déposes une capture sous le nom exact ci-dessous dans `figures/` et que tu recompiles LaTeX, l'encadré se remplace tout seul par ta vraie capture** (zéro modification de code LaTeX à faire !).

---

## 1. Captures DÉJÀ incluses dans `figures/` (6 fichiers prêts)

| Fichier déjà dans `figures/` | Écran couvert | Section du chapitre |
|---|---|---|
| `cap-01-vitrine-accueil.png` | Page d'accueil vitrine `/` (Desktop 1440px) | § 2.1 Visiteur & Client |
| `cap-02-menu-multilingue.png` | Menu public `/menu` (Desktop 1440px) | § 2.1 Visiteur & Client |
| `cap-03-commande-qr-mobile.png` | Commande QR mobile `/table/[id]/menu` (375px) | § 2.1 Visiteur & Client |
| `cap-04-authentification-ssr.png` | Connexion `/login` | § 2.1 Visiteur & Client |
| `cap-05-compte-client.png` | Espace compte `/account` | § 2.1 Visiteur & Client |
| `cap-06-rbac-refus-403.png` | Refus d'accès RBAC `/forbidden` (403) | § 2.1 Visiteur & Client |

*(Si tu veux en remplacer une par une capture plus récente, écrase simplement le fichier portant le même nom.)*

---

## 2. Les 12 captures à prendre et déposer dans `figures/`

> **Conseils qualité jury ESPRIT** :
> - Utilise des données de démonstration propres (pas de `"test"`, `"aaaa"`).
> - Floute ou masque tout email personnel, numéro de téléphone réel ou clé API.
> - Résolution conseillée : fenêtre Desktop `1440×900` (zoom navigateur 100 %).

| # | Nom EXACT à mettre dans `figures/` | Page / Commande à ouvrir | Compte / Rôle | Ce qu'il faut absolument montrer sur la capture |
|---:|---|---|---|---|
| 1 | `cap-07-evenements-reservations.png` | `/events` ou `/reservation` | Public / `CLIENT` | Une soirée événementielle avec places disponibles, bouton billet QR / liste d'attente ou formulaire de privatisation |
| 2 | `cap-08-salle-plan-tables.png` | `/server/tables` (ou `/pos`) | `SERVER` / `ADMIN` | Le plan de salle avec plusieurs tables aux badges de statuts visibles (`free`, `occupied`, `billing`, `needs_cleaning`) |
| 3 | `cap-09-kds-ticket-bilingue.png` | `/kitchen/orders` | `KITCHEN` / `ADMIN` | File KDS active (2–3 commandes avec boutons d'avancement) + si possible l'aperçu du ticket thermique bilingue FR/AR **sans prix** |
| 4 | `cap-10-caisse-split-tva.png` | `/caisse` | `CASHIER` / `ADMIN` | Une facture ouverte en mode **paiement fractionné** (ex. espèces + carte) avec la décomposition **HT / TVA 19 % ou 7 %** (et l'onglet Crédits / Clôture visible) |
| 5 | `cap-11-livraison-gps-leaflet.png` | `/delivery/dashboard` ou `/delivery/track/[id]` | `DELIVERY` / `CLIENT` | Le suivi de course livraison avec la **carte Leaflet** centrée sur Erfurt et l'état de la livraison |
| 6 | `cap-12-admin-catalogue-sync.png` | `/admin/menu/products` | `ADMIN` | La liste des produits du catalogue source unique avec prix, station (`KITCHEN`/`BAR`/`SHISHA`), disponibilité et action d'édition |
| 7 | `cap-13-admin-ocr-stocks.png` | `/admin/supplier-invoices` (ou `/admin/inventory`) | `ADMIN` | Une facture fournisseur extraite par **OCR** (score `extraction_confidence` + lignes appariées aux ingrédients) ou la vue **stocks intelligents** avec seuils d'alerte |
| 8 | `cap-14-bi-studio-bcg.png` | `/admin/bi` | `ADMIN` | Le **BI Studio** : cartes KPI en haut, graphique Recharts, **matrice BCG Menu Engineering** (ou heatmap 7×6) et bloc **narration NLG** |
| 9 | `cap-15-ops-hub-dataops.png` | `/admin/ops-hub` | `ADMIN` | La console **Ops Hub** : score **Qualité DataOps 4D (`A..D`)**, lignage 14 nœuds et **matrice de préparation fiscale allemande** (`tseSignature: null`) |
| 10 | `cap-16-mlops-forecast.png` | `/admin/ai/forecast` | `ADMIN` | Le tableau **MLOps v2.1** : courbe prévisionnelle avec **IC 90 %**, métriques **Test MAE / WAPE**, badge **`dataOrigin`**, tableau **Rolling CV 4 plis** et export MLflow |
| 11 | `cap-17-agents-agentops.png` | `/admin/ai/coordinator` ou `/admin/copilot` | `ADMIN` | La vue des **14 agents** (badges `live` / `poc`) ou le **Copilote Exécutif** répondant à une question décisionnelle (et idéalement un test de blocage d'injection de prompt) |
| 12 | `cap-18-preuves-terminal-qa-devsecops.png` | Terminal VS Code / PowerShell | Local CLI | Sortie propre de `npm run test:all` (**76/76 PASS**), `npm audit --omit=dev --audit-level=high` (**0 Critical / 0 High**) et/ou `npm run test:microservices:fault` (**PASS 2,43 s**) |

---

## 3. Les 23 diagrammes unifiés DÉJÀ générés dans `figures/`

Tous au format **haute résolution PNG (2x)** et **SVG vectoriel**, avec exactement la même charte visuelle ESPRIT/LaTeX :

- **Espace 1 (Visiteur & Client)** : `diag-01-uc-client.png`, `diag-01-class-client.png`, `diag-01-act-client.png`
- **Espace 2 (Salle & Serveur)** : `diag-02-uc-serveur.png`, `diag-02-class-serveur.png`, `diag-02-act-serveur.png`
- **Espace 3 (Production KDS)** : `diag-03-uc-kds.png`, `diag-03-class-kds.png`, `diag-03-act-kds.png`
- **Espace 4 (Encaissement & Finance)** : `diag-04-uc-caisse.png`, `diag-04-class-caisse.png`, `diag-04-act-caisse.png`
- **Espace 5 (Livraison & GPS)** : `diag-05-uc-livraison.png`, `diag-05-class-livraison.png`, `diag-05-act-livraison.png`
- **Espace 6 (Admin Exploitation, Stocks Intelligents & OCR)** : `diag-06-uc-admin-ops.png`, `diag-06-class-admin-ops.png`, `diag-06-act-admin-ops.png`
- **Espace 7 (Admin Décisionnel BI, DataOps, MLOps & IA)** : `diag-07-uc-admin-bi-ia.png`, `diag-07-class-admin-bi-ia.png`, `diag-07-act-admin-bi-ia.png`
- **Architecture Microservices Hybride** : `diag-08-microservices.png`
- **DevOps, CI/CD, DevSecOps & Hébergement Cloud** : `diag-09-devops-hebergement.png`
