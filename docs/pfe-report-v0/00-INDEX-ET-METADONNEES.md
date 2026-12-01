# Rapport de Projet de Fin d'Études — Version Zéro (V0) : Index, Métadonnées et Guide d'Ancrage

**Établissement hôte / Terrain métier** : Restaurant **Jannat Bloudan** (*Mainzer Str. 35, 99089 Erfurt, Thüringen, Allemagne*)  
**Spécialité** : Ingénierie Informatique — **Business Intelligence (BI)**  
**Statut du document** : Version Zéro (V0) complète et exhaustive extraite en **lecture seule stricte** du dépôt de code source, destinée à la relecture critique, à l'enrichissement terrain par l'étudiante et à la mise en forme finale du mémoire PFE (objectif : **Mention Excellence**).

---

## 1. Ancrage exact de la version du dépôt analysée

Afin de garantir une traçabilité scientifique irréprochable, l'ensemble de ce rapport est ancré sur l'état exact du dépôt local au **29 novembre 2026** (aucune modification de code ni opération Git effectuée durant l'analyse) :

| Métadonnée Git / Codebase | Valeur exacte relevée en lecture seule |
|---|---|
| **Branche Git courante** | `main` |
| **Commit `HEAD` de référence** | `85398e9a83da02f40367976da879c45b97550e92` (`feat: microservices, BI/DataOps/MLOps, CI and PFE validation suite`) |
| **État de l'arbre de travail (`git status`)** | `84` entrées non commitées (incluant la finalisation `Next.js 16.4.6`, OWASP/Stripe/Uploads/Audit SHA-256, DataOps v2.1, MLOps v2.1, AgentOps v2.2, SBOM CycloneDX 1.5 et rapports `docs/final-validation/` — intégralement prises en compte sans modification ni annulation) |
| **Pages Next.js App Router (`app/**/page.tsx`)** | **108 pages** (dont 24 pages IA dédiées sous `/admin/ai/*`) |
| **Routes API Next.js (`app/api/**/route.ts`)** | **167 endpoints** (202 routes statiques/dynamiques compilées par `next build`) |
| **Modules métier partagés (`lib/`)** | **52 dossiers fonctionnels** (`bi`, `caisse`, `compliance`, `credit`, `dataops`, `events`, `i18n`, `ml`, `mlops`, `ops`, `orders`, `print`, `security`, `supplier-invoices`, `tax`, etc.) |
| **Composants UI (`components/`)** | **23 familles de composants** (200+ fichiers `.tsx`, dont `floor-plan`, `maps`, `caisse`, `stations`, `purchases`, `menu`, `admin`) |
| **Microservices Fastify découplés (`services/`)** | **5 microservices TypeScript** (`api-gateway`, `auth-service`, `menu-service`, `order-service`, `reservation-service` — 24 fichiers `.ts` + RabbitMQ) |
| **Scripts & migrations SQL** | **96 fichiers `.sql`**, **114 tables PostgreSQL uniques**, **70 politiques RLS**, **64 triggers** |
| **Tests automatisés & E2E** | **76 tests unitaires/intégration/sécurité/résilience** (`100 % PASS`, couverture V8 cœur **97,56 % lignes**) + **100 tests Playwright** sur 5 profils (WebKit inclus) + benchmark charge **10 461 req (0 % erreur)** |

---

## 2. Architecture du rapport V0 (`docs/pfe-report-v0/`)

1. **[`00-INDEX-ET-METADONNEES.md`](file:///c:/Users/MSI/Downloads/pfe-main/pfe-main/docs/pfe-report-v0/00-INDEX-ET-METADONNEES.md)** — Présent fichier d'ancrage, méthodologie de séparation des sources et propositions de titres académiques.
2. **[`01-CHAPITRE-1-CONTEXTE-METIER-AS-IS-TO-BE.md`](file:///c:/Users/MSI/Downloads/pfe-main/pfe-main/docs/pfe-report-v0/01-CHAPITRE-1-CONTEXTE-METIER-AS-IS-TO-BE.md)** — Étude de l'existant, acteurs métier, analyse AS-IS vs TO-BE, diagrammes BPMN/flux Mermaid et questionnaire de complétion terrain.
3. **[`02-CHAPITRE-2-PROBLEMATIQUE-OBJECTIFS-ET-METHODOLOGIE.md`](file:///c:/Users/MSI/Downloads/pfe-main/pfe-main/docs/pfe-report-v0/02-CHAPITRE-2-PROBLEMATIQUE-OBJECTIFS-ET-METHODOLOGIE.md)** — Problématique d'ingénierie BI, 8 axes d'objectifs reliés aux preuves de code et démarche méthodologique itérative.
4. **[`03-CHAPITRE-3-INVENTAIRE-FONCTIONNEL-EXHAUSTIF.md`](file:///c:/Users/MSI/Downloads/pfe-main/pfe-main/docs/pfe-report-v0/03-CHAPITRE-3-INVENTAIRE-FONCTIONNEL-EXHAUSTIF.md)** — Catalogue exhaustif de **96 fonctionnalités identifiées** (dont 12 fonctionnalités avancées découvertes dans le code source non visibles au premier regard).
5. **[`04-CHAPITRE-4-ARCHITECTURE-MICROSERVICES-ET-BDD.md`](file:///c:/Users/MSI/Downloads/pfe-main/pfe-main/docs/pfe-report-v0/04-CHAPITRE-4-ARCHITECTURE-MICROSERVICES-ET-BDD.md)** — Architecture hybride Next.js 16 + 5 microservices Fastify + RabbitMQ, modèle de données PostgreSQL/Supabase (114 tables, RLS, triggers, `pgvector`) et diagrammes d'architecture/séquence.
6. **[`05-CHAPITRE-5-BI-DATAOPS-MLOPS-ET-IA-MULTI-AGENTS.md`](file:///c:/Users/MSI/Downloads/pfe-main/pfe-main/docs/pfe-report-v0/05-CHAPITRE-5-BI-DATAOPS-MLOPS-ET-IA-MULTI-AGENTS.md)** — Cœur de la spécialité BI : BI Studio, Matrice BCG, DataOps & Lignage, MLOps Prévision des ventes (équations, split 3-way, Rolling-Origin CV, MLflow JSON) et IA Multi-Agents / AgentOps.
7. **[`06-CHAPITRE-6-CYBERSECURITE-FINANCE-DEVOPS-ET-QUALITE.md`](file:///c:/Users/MSI/Downloads/pfe-main/pfe-main/docs/pfe-report-v0/06-CHAPITRE-6-CYBERSECURITE-FINANCE-DEVOPS-ET-QUALITE.md)** — Cybersécurité OWASP, Supply Chain SBOM, intégrité financière, contexte réglementaire allemand (UStG, GoBD, KassenSichV/TSE, DSGVO), DevOps CI/CD, Disaster Recovery, tests, couverture V8, charge et ISO/IEC 25010.
8. **[`07-CHAPITRE-7-BILAN-LIMITES-PERSPECTIVES-ET-ANNEXES.md`](file:///c:/Users/MSI/Downloads/pfe-main/pfe-main/docs/pfe-report-v0/07-CHAPITRE-7-BILAN-LIMITES-PERSPECTIVES-ET-ANNEXES.md)** — Analyse critique honnête des limites et contradictions relevées dans le code, perspectives, références standards et checklist complète des éléments à enrichir par l'étudiante.

---

## 3. Séparation rigoureuse de l'origine des informations

| Catégorie d'information | Nature & Source | Règle appliquée dans ce rapport V0 |
|---|---|---|
| **[CODE VÉRIFIÉ]** | Routes, algorithmes, schémas SQL, règles financières, résultats de tests/benchmarks lus directement dans `pfe-main/` | Cité avec chemin de fichier exact et valeurs réellement mesurées. |
| **[CONTEXTE ÉTUDIANTE]** | Immersion professionnelle chez Jannat Bloudan, données historiques Excel/WhatsApp, difficultés opérationnelles initiales, déploiement progressif | Explicitement étiqueté comme information contextuelle fournie par l'étudiante. |
| **[À COMPLÉTER PAR L'ÉTUDIANTE]** | Date de création du restaurant, effectif exact, chiffre d'affaires réel, organigramme, entretiens terrain, captures d'écran de production, retours utilisateurs datés | Jamais inventé ; signalé par des balises dédiées et synthétisé dans les questionnaires des Chapitres 1 et 7. |

---

## 4. Propositions de titres académiques pour le mémoire PFE (Spécialité BI)

1. **Titre orienté SI Décisionnel & Transformation Digitale *(Recommandé)*** :  
   *« Conception et mise en œuvre d'un système d'information intégré orienté Business Intelligence, DataOps, MLOps et Intelligence Artificielle Multi-Agents pour la transformation digitale et le pilotage décisionnel d'un établissement de restauration (Cas : Jannat Bloudan, Allemagne) »*
2. **Titre orienté Architecture & Aide à la Décision Temps Réel** :  
   *« De l'ERP opérationnel au pilotage décisionnel augmenté par l'IA : architecture hybride microservices, gouvernance DataOps et prévision MLOps appliquées à la restauration commerciale »*
3. **Titre orienté Ingénierie des Données & Systèmes Intelligents** :  
   *« Ingénierie d'une plateforme décisionnelle temps réel (ERP, BI Studio, DataOps, MLOps et AgentOps) sécurisée pour l'optimisation opérationnelle et financière en restauration »*
