# Problématique, titres et objectifs

## 1. Problème d'ingénierie central

**Comment concevoir et réaliser un système d'information restaurant intégré permettant de centraliser les opérations, garantir l'intégrité financière (contexte allemand), et transformer les données opérationnelles en aide à la décision (BI, prévision, agents), tout en maintenant sécurité, traçabilité et évolutivité (microservices, DevOps) ?**

Ce problème est **transversal** : il relie gestion opérationnelle, ingénierie des données et gouvernance logicielle — cohérent avec une spécialité **Business Intelligence**.

---

## 2. Titres de PFE proposés (académiques)

1. **Conception et réalisation d'une plateforme ERP-BI pour la transformation numérique d'un restaurant multicanal en Allemagne — cas Jannat Bloudan**
2. **De la commande au pilotage : architecture DataOps/Bi/MLOps pour un restaurant syrien à Erfurt**
3. **Système d'information intégré, Business Intelligence et AgentOps pour la décision opérationnelle en restauration**
4. **Ingénierie des données et aide à la décision temps réel dans un ERP restaurant (Next.js, PostgreSQL, microservices)**

---

## 3. Objectifs généraux

| ID | Objectif | Preuve d'implémentation |
|----|----------|-------------------------|
| OG1 | Centraliser les données opérationnelles et financières | Schéma `scripts/01-create-database-schema.sql`, API caisse/orders |
| OG2 | Numériser les parcours client et staff | 108 pages, QR, stations, POS |
| OG3 | Fiabiliser la décision par la BI | `lib/bi/bi-engine.ts`, `/admin/bi` |
| OG4 | Industrialiser qualité et modèles (DataOps/MLOps) | `lib/dataops/lineage.ts`, `lib/ml/sales-forecast-model.ts`, Ops Hub |
| OG5 | Encadrer l'IA (AgentOps) | `lib/ai/agentops.ts`, tests `test:agentops` |
| OG6 | Assurer sécurité et conformité technique | DevSecOps, audit, fiscal readiness DE |

---

## 4. Objectifs spécifiques

### 4.1 Fonctionnels

- Catalogue multilingue synchronisé (FR/EN/DE/AR, RTL) — `test:menu-i18n`
- Workflow commande multi-stations avec refus/remplacement — `stations/items/*`
- Caisse, crédit client, événements, livraison — routes `caisse/*`, `deliveries/*`
- Réservations et calendrier événements privés — `reservation-service`, pages `events/*`

### 4.2 Techniques

- Monolithe Next.js 16 App Router + **167** routes API
- Option **5 microservices** Fastify + gateway + RabbitMQ — `docker-compose.yml`
- Auth Supabase, **8 rôles**, RBAC admin — `requireAdmin`, `test:security`
- Split MLOps 3-way + rolling CV — `sales-forecast-model.ts`
- Export compatible MLflow (sans serveur) — `lib/mlops/mlflow-compatible.ts` (working tree)

### 4.3 Analytiques / scientifiques

- KPIs comparés période sur période — types `BiPeriod` dans `bi-engine.ts`
- Matrice menu engineering, heatmap affluence — composant `BiStudioDashboard.tsx`
- Métriques MAE/RMSE/WAPE vs baseline naïve — artefacts `data/ml-artifacts/`
- Score qualité données 4 dimensions — DataOps dans `devops-dataops-mlops.ts`

### 4.4 Financiers

- TVA double taux dine-in / emporter — `lib/tax/calculate-tax.ts`, `test:tax`
- Paiements Stripe idempotents, EUR — `api/payments/stripe`
- Chaîne d'audit caisse SHA-256 — `lib/caisse/audit.ts`, `test:financial`

### 4.5 Organisationnels (résultats attendus, hors code)

- Réduction du temps de consolidation des ventes (**à mesurer par l'étudiant**)
- Meilleure visibilité stocks/ruptures via BI et agents (**à documenter par retours terrain**)

---

## 5. Périmètre honnête (non sur-vendu)

**Inclus dans le dépôt** : ERP web, BI, pipelines offline, agents avec garde-fous, microservices optionnels, campagne de tests documentée.

**Exclus ou partiels** :

- TSE certifiée et légalité caisse DE complète
- Données MLOps production si Supabase inactive
- MLflow **server** distant
- Refonte graphique globale « design system »
- Couverture de code instrumentée sur 100 % du dépôt

---

## 6. Méthodologie de projet (recommandation rédaction)

1. Analyse AS-IS terrain (entretiens, processus).
2. Spécification TO-BE (cas d'usage, modèle de données).
3. Implémentation itérative (menu → commandes → caisse → BI → Ops).
4. Validation (tests Node 76, E2E 80, audits sécurité).
5. Clôture et gel technique (`docs/final-validation`).

Chaque phase doit citer **commit ou date** et livrables associés.