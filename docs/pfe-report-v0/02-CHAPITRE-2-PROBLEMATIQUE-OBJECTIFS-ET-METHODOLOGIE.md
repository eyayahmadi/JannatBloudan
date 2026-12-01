# Chapitre 2 — Problématique d'Ingénierie, Objectifs et Méthodologie

## 1. Formulation de la problématique centrale

Dans une PME de restauration à forte variabilité d'activité telle que **Jannat Bloudan** (multi-canaux : salle, QR, comptoir, livraison, événements privés ; amplitude 14–16 h/jour ; contexte fiscal allemand exigeant), les outils classiques cloisonnés (site vitrine séparé de la caisse, suivi Excel hors-ligne, absence d'analyse prédictive) créent une **rupture entre l'exécution opérationnelle et le pilotage décisionnel**.

La problématique d'ingénierie Business Intelligence traitée par ce PFE se formule ainsi :

> **Comment concevoir, sécuriser et industrialiser un système d'information unifié capable de centraliser en temps réel les opérations multi-canaux et financières d'un restaurant, de garantir la qualité et la traçabilité des données collectées (DataOps/DevSecOps), et d'exploiter directement ce socle transactionnel pour fournir un pilotage décisionnel interactif (BI), des prévisions fiables (MLOps) et une aide à la décision multi-agents gouvernée (AgentOps) ?**

### Problématiques secondaires articulées
1. **Intégration & source unique de vérité** : comment éliminer la désynchronisation du catalogue, des prix, des stocks et des traductions (FR/EN/DE/AR) entre 6 interfaces hétérogènes (Admin, Public, QR, Serveur, POS, Livraison) ?
2. **Fiabilité financière & conformité** : comment assurer l'exactitude comptable au centime (TVA 19 %/7 %, paiements fractionnés, crédits, sorties de caisse), la réconciliation commandes/paiements et la préparation au cadre réglementaire allemand sans simuler une conformité fiscale fictive ?
3. **Rigueur analytique & IA responsable** : comment dépasser les tableaux de bord statiques et les chatbots non contrôlés en combinant BI interactive, validation temporelle MLOps sans fuite de données et agents IA protégés par RBAC outils et garde-fous anti-injection ?
4. **Maintenabilité, résilience & sécurité** : comment faire coexister un cœur applicatif agile (Next.js 16) avec une architecture microservices résiliente (Fastify + RabbitMQ + API Gateway) sous contrôle CI/CD et DevSecOps ?

---

## 2. Taxonomie des objectifs reliés aux preuves réelles du dépôt

| Axe d'objectif | Objectifs précis visés | Preuves vérifiées dans le dépôt `[CODE VÉRIFIÉ]` |
|---|---|---|
| **Général** | Transformer la gestion artisanale en un SI intégré ERP + POS + BI + IA opérationnel et démontrable | 108 pages Next.js, 167 routes API, 114 tables PostgreSQL, 5 microservices Fastify |
| **Fonctionnels** | Digitaliser le parcours client (Web/QR/Livraison/Événements), la salle/KDS, la caisse, les achats fournisseurs et l'administration | 96 fonctionnalités inventoriées au Chapitre 3 (`F-CLI`, `F-ADM`, `F-OPS`, `F-TAB`, `F-FIN`, `F-CRM`, `F-BI`, `F-IA`, `F-TEC`, `F-DEC`) |
| **Techniques & Architecture** | Garantir typage strict, synchronisation temps réel, résilience par isolation de panne et portabilité conteneurisée | TypeScript strict `0` erreur, `BroadcastChannel` + `no-store`, `test:microservices:fault` (`503` isolé), Docker/Compose + `render.yaml` |
| **Financiers** | Sécuriser les calculs TTC/HT/TVA, encaissements fractionnés, Stripe, crédits clients et rapprochements comptables | `lib/tax/calculate-tax.ts` (centimes entiers, V8 100 %), `lib/caisse/process-payment.ts` (idempotence), `app/api/payments/stripe/route.ts`, `lib/compliance/de-fiscal-readiness.ts` |
| **Analytiques (BI)** | Offrir une exploration décisionnelle dynamique multi-KPI/multi-dimensions, une matrice BCG et des rapports exécutifs | `lib/bi/bi-engine.ts`, `/admin/bi`, `/admin/reports`, `/admin/ai/analytics`, `/admin/ai/menu-engineering` |
| **Scientifiques (DataOps / MLOps / AgentOps)** | Industrialiser lignage, qualité 4D, prévision chronologique 3-way + Rolling-Origin CV et gouvernance multi-agents | `lib/dataops/lineage.ts` v2.1, `lib/ml/sales-forecast-model.ts` v2.1, `lib/mlops/mlflow-compatible.ts`, `lib/ai/agentops.ts` v2.2 |
| **Sécurité & Qualité** | Aligner l'application sur OWASP Top 10/API Top 10, DevSecOps Supply Chain et ISO/IEC 25010 | `Next.js 16.4.6` (`0 critical / 0 high`), CSP/HSTS, RBAC 8 rôles, 70 RLS, SBOM CycloneDX 1.5 (`435` composants), `76/76` tests + V8 `97,56 %` |
| **Organisationnels** | Réduire les ressaisies, accélérer la coordination salle/cuisine/caisse et fiabiliser les décisions managériales | Routage automatique KDS, tickets bilingues FR/AR, OCR factures fournisseurs, Copilote Exécutif IA |

> [!NOTE]
> **Périmètre maîtrisé (non exagéré)** : Le projet ne revendique ni certification fiscale officielle allemande (*KassenSichV/BSI TSE*), ni architecture *Zero Trust* complète, ni exploitation de données ML de production tant que la base Supabase locale distante reste en `NXDOMAIN`. Ces frontières sont assumées comme preuves de maturité d'ingénieur.

---

## 3. Démarche méthodologique d'ingénierie

L'analyse de l'historique Git (`git log`) et de l'architecture montre une **démarche itérative et incrémentale** en 5 cycles cohérents avec les méthodologies agiles orientées données (*Agile BI / CRISP-DM adapté*) :

```mermaid
flowchart LR
  P1["Cycle 1 : Socle ERP, Catalogue, QR & Auth RBAC"] --> P2["Cycle 2 : Opérations KDS, Caisse, Finance, Livraison & Événements"]
  P2 --> P3["Cycle 3 : Découplage 5 Microservices Fastify + RabbitMQ + Gateway"]
  P3 --> P4["Cycle 4 : BI Studio, DataOps, MLOps Forecast & Multi-Agents IA"]
  P4 --> P5["Cycle 5 : Hardening OWASP, Supply Chain SBOM, Tests V8/WebKit & Gel PFE"]
```

1. **Collecte & modélisation métier** : traduction progressive des besoins terrain en 96 scripts SQL cumulatifs (`01-create-database-schema.sql` → `42+`) couvrant 114 tables.
2. **Développement incrémental & retours terrain** : correctifs visibles dans l'historique Git sur le parcours QR checkout (`125a399`, `a97f945`), la réactivité mobile/scrolling (`bd4aae9`), la synchronisation live du menu (`c356ace`, `980d759`) et le build Vercel (`3f9f143`).
3. **Industrialisation BI / Ops / Sécurité** : ajout des couches transversales BI Studio, DataOps, MLOps v2.1, AgentOps v2.2, DevSecOps et d'une campagne de validation reproductible (`76` tests automatisés + `100` E2E + charge locale `10 461` requêtes).
