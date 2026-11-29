# Checklist des Captures d'Écran pour le Rapport et la Soutenance — Jannat Bloudan

Ce guide recense **16 captures d'écran clés** à réaliser pour illustrer rigoureusement le mémoire d'ingénierie (spécialité Business Intelligence) et la présentation de soutenance.

> [!CAUTION]
> **Règle de confidentialité** : Avant toute capture, vérifier qu'aucune clé API, jeton JWT, fichier `.env.local`, mot de passe, adresse email personnelle de client réel ou identifiant bancaire/Stripe réel n'apparaît à l'écran. Masquer par floutage si nécessaire.

---

| # | Domaine | Outil / Commande | URL ou Sortie cible | Écran attendu & Vérification | Légende académique proposée | Données à masquer |
|---|---|---|---|---|---|---|
| **C01** | Portail Public & i18n | Navigateur (`npm.cmd run dev` ou `next start`) | `http://localhost:3000/menu` | Menu public chargé en FR puis basculé en AR (affichage RTL correct) | *Figure 1 : Interface menu public multilingue (FR/EN/DE/AR) avec support RTL.* | Aucune |
| **C02** | Menu QR Mobile | DevTools mode mobile `375×812` | `http://localhost:3000/table/1/menu` | Menu QR table sans débordement horizontal, ajout panier | *Figure 2 : Expérience client Menu QR Table responsive sur terminal mobile.* | Aucune |
| **C03** | Sync Menu Temps Réel | 2 onglets côte à côte | `/admin/menu/products` + `/table/1/menu` | Modification d'un produit en admin reflétée instantanément côté QR | *Figure 3 : Synchronisation temps réel du catalogue entre l'ERP Admin et le Menu QR.* | Email admin |
| **C04** | POS / Caisse & Facturation | Navigateur (session Caissier/Admin) | `http://localhost:3000/caisse` | Vue tables, encaissement et calcul TVA 19 % | *Figure 4 : Module Caisse/POS et suivi des encaissements multi-moyens.* | Données clients réels |
| **C05** | BI Studio Interactif | Navigateur (session Admin) | `http://localhost:3000/admin/bi` | KPI temps réel, sélecteur dimensions/graphiques, matrice BCG Menu Engineering | *Figure 5 : Tableau de bord décisionnel BI Studio et analyse BCG Menu Engineering.* | Montants réels sensibles si demandé par gérant |
| **C06** | Ops Hub (DataOps · MLOps) | Navigateur (session Admin) | `http://localhost:3000/admin/ops-hub` | Score Qualité 4D, Feature Store, Registre MLOps, exécution pipeline live | *Figure 6 : Console unifiée DevOps, DataOps (qualité 4D) et MLOps.* | Aucune |
| **C07** | Prévision Ventes MLOps | Terminal ou `/admin/ai/forecast` | `npm.cmd run test:mlops` | Sortie console montrant `MAE=65.37€`, `WAPE=5.12%`, `Gain MAE=23.8%`, `Champion` | *Figure 7 : Évaluation chronologique 80/20 du modèle Seasonal OLS vs Baseline Naive J-7.* | Aucune |
| **C08** | Multi-Agents & Copilote | Navigateur (session Admin) | `http://localhost:3000/admin/ai/coordinator` | Synthèse des agents Stock, Finance, Anomalies et recommandations priorisées | *Figure 8 : Orchestration du Coordinateur Multi-Agents IA pour l'aide à la décision.* | Identifiants internes |
| **C09** | AgentOps Guardrails | Terminal | `npm.cmd run test:agentops` | `12/12 scénarios validés (100% conformité guardrails)` + `4/4 PASS` | *Figure 9 : Validation automatisée des garde-fous AgentOps (anti-injection, anti-exfiltration).* | Aucune |
| **C10** | DataOps Lignage & Réconciliation | Terminal | `npm.cmd run test:dataops` | `6/6 PASS` (lignage 14 nœuds, déduplication, réconciliation financière) | *Figure 10 : Exécution de la suite DataOps (lignage, nettoyage et réconciliation comptable).* | Aucune |
| **C11** | DevSecOps & RBAC | Terminal | `npm.cmd run test:devsecops` & `test:security` | `5/5 PASS` + `15/15 PASS` (0 secret exposé, 100 % routes protégées) | *Figure 11 : Contrôles de sécurité DevSecOps statiques et couverture RBAC serveur.* | Chemins utilisateurs si souhaité |
| **C12** | Microservices Fault Isolation | Terminal | `npm.cmd run test:microservices:fault` | Arrêt simulé `reservation-service` → `503 UPSTREAM_UNAVAILABLE`, `auth-service` sain | *Figure 12 : Preuve expérimentale d'isolation de panne entre microservices via API Gateway.* | Aucune |
| **C13** | Build Production Next.js | Terminal | `npm.cmd run build` | `Compiled successfully`, `202/202` routes générées, `0` erreur TypeScript | *Figure 13 : Compilation de production Next.js 16 (Turbopack) des 202 routes applicatives.* | Aucune |
| **C14** | Tests E2E Playwright | Terminal ou Rapport HTML | `npx.cmd playwright test e2e/api-security.spec.ts e2e/pfe-critical-workflows.spec.ts --project=chromium` | `19 passed` (i18n RTL, mobile QR 375px, RBAC HTTP 401, chatbot) | *Figure 14 : Campagne de tests End-to-End Playwright sur les parcours critiques.* | Aucune |
| **C15** | Pipeline CI/CD | Jenkins UI / GitHub Actions | `Jenkinsfile` ou onglet Actions GitHub | Exécution verte des stages Checkout → TypeCheck → DevSecOps → Tests → Build | *Figure 15 : Pipeline d'intégration continue CI/CD unifié (Jenkins / GitHub Actions).* | Tokens / URLs privées |
| **C16** | Tests de Charge HTTP | Terminal | `npm.cmd run test:load` | Résumé 10/50/100 VU (`29 571` requêtes, `0 %` erreur, latences p95) | *Figure 16 : Résultats des essais de montée en charge HTTP (10 à 100 utilisateurs virtuels).* | Aucune |

> [!TIP]
> Des captures de référence desktop/tablette/mobile (accueil, menu, QR menu, login, 403) ont déjà été archivées dans les artefacts de session et peuvent être complétées par les captures live des écrans Admin (`/admin/bi`, `/admin/ops-hub`, `/admin/ai/coordinator`) une fois connecté à votre session Supabase.
