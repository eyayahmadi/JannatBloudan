# État de l’art — §2.7 Environnement de développement et choix techniques

> **Usage** : coller dans le chapitre « État de l’art » du rapport PFE (style mémoire type SHIFTWISE / ESPRIT).  
> **Source** : `package.json`, `docker-compose.yml`, dépôt Jannat Bloudan · commit de référence `85398e9` · **lecture seule** au 29/11/2026.

---

## 2.7 Environnement de développement et choix techniques

L’implémentation de la plateforme ERP et BI **Jannat Bloudan** s’appuie sur une stack **JavaScript/TypeScript full-stack**, orientée produit web et cloud managé, complétée par une **option microservices** pour l’isolation des domaines catalogue et commandes. Les choix visent à couvrir, dans un délai de PFE raisonnable, les canaux restaurant (QR, salle, KDS, caisse, livraison), la persistance transactionnelle, la décisionnelle (DataOps, BI, MLOps) et la conformité financière allemande, sans multiplier les langages côté métier.

### 2.7.1 Technologies et langages

Chaque brique est présentée avec son rôle dans le projet. Les versions proviennent du fichier `package.json` du dépôt (caret `^` : versions minimales déclarées).

**Node.js 20.9+.** Le moteur d’exécution serveur et d’outillage (`engines.node`) est **Node.js ≥ 20.9**. Il assure l’exécution de Next.js, des scripts de migration SQL, des suites de tests Node (`node --test`) et des campagnes de validation documentées.

*[FIGURE — Logo Node.js]*

**TypeScript 5.** L’ensemble du monolithe applicatif (frontend, route handlers, bibliothèque `lib/`) est typé en **TypeScript 5**. Le typage statique réduit les régressions sur **167 routes API** et **108 pages**, et supporte les contrôles `npm run typecheck` en CI.

*[FIGURE — Logo TypeScript]*

**Next.js 16.4 et React 19.2.** Le cadre **Next.js 16** (App Router) structure l’application : rendu hybride, routage par fichiers sous `app/`, et **Backend for Frontend** via les handlers `app/api/**/route.ts`. **React 19** compose les interfaces staff (KDS, caisse, admin) et le site public multilingue. Next.js concentre déploiement et API dans un même artefact — choix adapté à un ERP restaurant itératif.

*[FIGURE — Logos Next.js et React]*

**Tailwind CSS 4.1 et Radix UI.** La présentation repose sur **Tailwind CSS 4** (PostCSS) et des composants accessibles **Radix UI** (dialogues, menus, onglets). Cette combinaison évite une prolifération de feuilles CSS dédiées tout en respectant les exigences d’ergonomie mobile (QR, POS).

*[FIGURE — Logos Tailwind CSS]*

**Supabase (client JS 2.x) et PostgreSQL.** La persistance et l’authentification passent par **Supabase** : PostgreSQL managé, Auth (JWT), Realtime et Storage. Le client `@supabase/supabase-js` et le paquet SSR `@supabase/ssr` connectent les routes Next.js et les politiques **RLS** définies dans les scripts SQL du dépôt (**114 tables** nommées, union migrations). Les migrations sont versionnées sous `scripts/` et `supabase/migrations/`, sans ORM type SQLAlchemy : requêtes typées + **RPC et triggers** PostgreSQL pour l’intégrité métier.

*[FIGURE — Logos Supabase et PostgreSQL]*

**Zod 4 et React Hook Form 7.** La validation des entrées API et des formulaires admin s’appuie sur **Zod** (schémas) et **React Hook Form**, en cohérence avec l’approche « contrat de données explicite » sur les handlers sensibles (caisse, catalogue).

**Recharts 2.15.** Le module **BI Studio** exploite **Recharts** pour les visualisations (courbes, heatmaps) consommées après agrégation par `lib/bi/bi-engine.ts`. Le choix privilégie l’intégration React native plutôt qu’un outil BI externe.

*[FIGURE — Logo Recharts]*

**Stripe 20.** Les paiements carte en ligne passent par **Stripe** (`stripe`, `@stripe/stripe-js`) avec durcissement documenté (EUR, limitation de débit, idempotence) sur `app/api/payments/stripe/route.ts`.

*[FIGURE — Logo Stripe]*

**Machine learning en TypeScript (MLOps).** Contrairement à une stack Python/scikit-learn, la **prévision des ventes** est implémentée en **TypeScript** (`lib/ml/sales-forecast-model.ts`) : régression OLS saisonnière, baseline naive J-7, métriques MAE/RMSE/WAPE et validation rolling-origin. L’export de traçabilité suit un format compatible MLflow sans serveur distant obligatoire — choix assumé pour rester dans le même langage que l’ERP.

**Redis 4 (dépendance npm).** La bibliothèque **redis** est présente pour les scénarios microservices et cache optionnels ; le monolithe courant repose surtout sur Supabase et le store client KDS.

**Option microservices : Fastify, RabbitMQ 3.13, Docker Compose.** L’architecture distribuée **[CONFIG]** comprend `api-gateway` (port **8080**), `auth-service` (**3001**), `menu-service` (**3002**), `order-service` (**3003**), `reservation-service` (**3004**) et **RabbitMQ 3.13** (management Alpine) orchestrés par **Docker Compose**. Le broker supporte la publication/consommation d’événements commande côté `order-service`, sans remplacer l’intégralité du trafic production documenté sur Vercel.

*[FIGURE — Logos Docker et RabbitMQ]*

**Internationalisation et services externes.** **DeepL** (`deepl-node`) assiste la traduction ; **Leaflet** / **react-leaflet** le suivi livraison ; **Framer Motion** les animations vitrine. Ces briques sont périphériques au cœur ERP mais renforcent l’expérience multicanal (FR/EN/DE/AR, RTL).

**Tests.** Le dépôt documente **76 tests Node** (`npm run test:all`) et **80 scénarios E2E Playwright** (`@playwright/test` ^1.59), couvrant TVA, RBAC, BI, DataOps, MLOps et AgentOps (`docs/final-validation/TEST-CAMPAIGN-INVENTORY.md`).

#### Tableau 2.1 — Récapitulatif de la stack technique (projet Jannat Bloudan)

| Couche | Technologies (dépôt) |
|--------|----------------------|
| Runtime | Node.js ≥ 20.9 |
| Langage | TypeScript 5 |
| Application full-stack | Next.js 16.4 · React 19.2 · React DOM 19.2 |
| UI & accessibilité | Tailwind CSS 4.1 · Radix UI · Lucide · next-themes |
| Validation & formulaires | Zod 4 · React Hook Form 7 |
| Données & auth | Supabase (Auth, PG, Realtime, Storage) · client `pg` 8.x |
| Paiements | Stripe 20 |
| BI & graphiques | Recharts 2.15 · moteur maison `lib/bi` |
| MLOps | TypeScript (OLS saisonnier) · export MLflow-compatible |
| IA / agents | LLM externe si clé · `lib/ai/agentops.ts` |
| Microservices [CONFIG] | Docker Compose · RabbitMQ 3.13 · services Fastify 3001–3004 · gateway 8080 |
| Tests | Node test runner (76) · Playwright (80 scénarios documentés) |
| Qualité / DevSecOps | ESLint · scripts SBOM · campagne `final-validation` |
| Déploiement cible [PROD] | Vercel (app Next) · Supabase cloud |

---

### 2.7.2 Environnement logiciel

Pour structurer le développement, plusieurs outils couvrent l’édition, la conteneurisation locale, l’intégration continue et la rédaction du mémoire.

**Visual Studio Code / Cursor.** L’environnement principal de développement est un éditeur de type **VS Code** (dont **Cursor** pour l’assistance IA à la documentation et au code). Extensions typiques : TypeScript, ESLint, Tailwind IntelliSense, Prisma/SQL si utilisé, support Mermaid/PlantUML pour les diagrammes du dossier `docs/pfe-technical-knowledge-final/`.

*[FIGURE — Logo Visual Studio Code / Cursor]*

**Git et GitHub.** **Git** versionne le code ; l’hébergement et les revues passent par **GitHub** (workflow documenté dans `.github/workflows/ci-cd.yml`). L’historique montre une progression **itératif-incrémentale** (QR, mobile, microservices, BI) — à distinguer d’un tableau Kanban formel **uniquement si l’étudiante fournit des preuves Jira** (`22-CONTRIBUTIONS-MANUELLES-A-CONFIRMER.md`).

*[FIGURE — Logo Git / GitHub]*

**GitHub Actions et Jenkins.** L’**intégration continue** combine **GitHub Actions** et un **Jenkinsfile** : compilation, tests, scans DevSecOps documentés. L’exécution Jenkins sur une machine dédiée reste à confirmer par l’étudiante si le jury exige des captures datées.

*[FIGURE — Logos GitHub Actions et Jenkins]*

**Docker et Docker Compose.** **Docker** sert à lancer localement RabbitMQ et les microservices (`npm run microservices:compose:up`). Les images ne remplacent pas obligatoirement le déploiement Vercel du monolithe en production.

*[FIGURE — Logo Docker]*

**Vercel.** La plateforme **Vercel** héberge l’application Next.js (build `next build`, edge/serverless selon configuration). Les variables d’environnement y relient Supabase, Stripe et les clés LLM — hors dépôt pour des raisons de sécurité.

*[FIGURE — Logo Vercel]*

**Supabase (console cloud).** L’administration base, Auth et Storage passe par la **console Supabase** : exécution de migrations, politiques RLS, buckets images menu. L’état réel du projet cloud peut diverger du dépôt (diagnostic NXDOMAIN documenté).

*[FIGURE — Logo Supabase]*

**Playwright.** Les tests **E2E** utilisent **Playwright** (multi-navigateurs, profils mobile) pour valider parcours QR, sécurité API et RTL arabe.

*[FIGURE — Logo Playwright]*

**MiKTeX / Overleaf (rédaction).** Le rapport académique LaTeX (`docs/pfe-version-zero-final/latex/`) se compile avec **MiKTeX** ou **Overleaf** ; les diagrammes UML restent en **PlantUML** et **Mermaid** dans `pfe-technical-knowledge-final/diagrammes/`.

**Postman / navigateur.** Le test manuel des **167 endpoints** et des flux caisse complète les suites automatisées (non obligatoire dans le dépôt).

---

### Conclusion (§2.7)

Ce paragraphe complète l’état de l’art technologique du PFE Jannat Bloudan : un **monolithe Next.js typé** couplé à **PostgreSQL via Supabase**, enrichi d’une couche **BI/DataOps/MLOps** en TypeScript et d’une **option microservices** conteneurisée. Les choix privilégient un seul écosystème langagier pour l’ERP et la décision, au prix d’un MLOps moins « industriel » qu’une stack Python dédiée — compromis explicité au jury Business Intelligence. Le chapitre suivant (besoins et spécifications) s’appuie sur cette stack pour relier acteurs, règles métier et exigences non fonctionnelles (performance KDS, RBAC, i18n, conformité TVA).

---

### Références bibliographiques (à numéroter comme le mémoire)

Documentation officielle : Node.js, TypeScript, Next.js, React, Tailwind CSS, Supabase, PostgreSQL, Stripe, Recharts, Playwright, Docker, Vercel — URLs `https://…` au format ESPRIT. Ne pas copier les références du projet SHIFTWISE (FastAPI, Celery, OpenShift) : elles ne s’appliquent pas à Jannat Bloudan.