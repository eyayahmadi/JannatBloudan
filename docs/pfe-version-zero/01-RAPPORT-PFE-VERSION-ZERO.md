# 01 — Rapport de Projet de Fin d'Études : Version Zéro Complète (V0)

**Titre provisoire recommandé** :  
*Conception et réalisation d'un système d'information intégré orienté Business Intelligence, DataOps, MLOps et Intelligence Artificielle Multi-Agents pour la transformation digitale et le pilotage décisionnel d'un établissement de restauration (Cas : Jannat Bloudan, Erfurt — Allemagne)*

**Spécialité** : Ingénierie Informatique — Business Intelligence (BI)  
**Version** : Version Zéro (V0) — Base académique exhaustive extraite en lecture seule du dépôt `main@85398e9` (+ état local finalisé au 29/11/2026)

---

## Sommaire provisoire

- **Introduction générale**
- **Chapitre 1 — Contexte professionnel, étude de l'existant et problématique**
- **Chapitre 2 — État de l'art, étude comparative et justification des choix**
- **Chapitre 3 — Analyse des besoins, spécifications fonctionnelles et méthodologie**
- **Chapitre 4 — Conception UML, architecture hybride microservices et persistance des données**
- **Chapitre 5 — Réalisation ERP, automatisation opérationnelle et ingénierie financière**
- **Chapitre 6 — Business Intelligence, gouvernance DataOps, MLOps et systèmes Multi-Agents IA**
- **Chapitre 7 — Cybersécurité, DevSecOps, DevOps CI/CD, tests et assurance qualité**
- **Chapitre 8 — Exploitation, maintenance évolutive, valeur ajoutée, limites et perspectives**
- **Conclusion générale**
- **Bibliographie & Annexes**

---

## Introduction générale

La restauration commerciale indépendante opère sous une double contrainte souvent contradictoire : une exigence d'exécution en temps réel (pics d'affluence, coordination multi-postes salle/cuisine/bar/caisse, attentes clients multilingues) et une exigence croissante de pilotage financier et analytique (maîtrise des marges, contrôle de caisse, lutte contre les ruptures de stock, conformité fiscale et protection des données). Lorsque les outils de gestion restent fragmentés entre feuilles de calcul isolées, messageries instantanées et encaissements déconnectés, les dirigeants ne disposent ni d'une vue fiable de leur rentabilité quotidienne, ni de capacités prédictives pour anticiper la charge et les approvisionnements.

Ce Projet de Fin d'Études (PFE), réalisé en spécialité **Business Intelligence** à partir d'une immersion professionnelle concrète au sein du restaurant syrien **Jannat Bloudan** à Erfurt (Thuringe, Allemagne) `[DÉCLARÉ PAR L'ÉTUDIANTE]`, répond à cet enjeu par l'ingénierie complète d'un système d'information intégré. L'application ne se réduit pas à un portail web vitrine : elle unifie dans un même socle vérifiable le parcours client multilingue (FR/EN/DE/AR + RTL), la commande par QR Code à table, la livraison suivie par GPS, les écrans de préparation KDS multi-stations, la caisse et la facturation en centimes exacts, l'OCR des factures fournisseurs, un studio **Business Intelligence** interactif, des pipelines **DataOps** et **MLOps** évalués scientifiquement, un système **Multi-Agents IA** gouverné (**AgentOps**) et une architecture hybride **Next.js 16 + 5 microservices Fastify/RabbitMQ** encadrée par **DevSecOps**.

---

## Chapitre 1 — Contexte professionnel, étude de l'existant et problématique

### 1.1 L'établissement d'accueil : Jannat Bloudan (Erfurt, Allemagne)
D'après la configuration métier du dépôt (`lib/site-config.ts`), **Jannat Bloudan** est un restaurant syrien situé au `Mainzer Str. 35, 99089 Erfurt, Thüringen, Deutschland`, ouvert 7 jours sur 7 de `10:00` à `24:00` (et jusqu'à `02:00` les vendredis et samedis). Son modèle d'activité combine restauration sur place, vente au comptoir (*walk-in*), livraison, réservations de tables et événements publics/privés. `[À COMPLÉTER PAR L'ÉTUDIANTE : année de création, effectif exact, capacité en tables/couverts et organigramme]`.

### 1.2 Étude de l'existant (AS-IS) et dysfonctionnements observés
Durant l'immersion terrain `[DÉCLARÉ PAR L'ÉTUDIANTE]`, l'exploitation reposait initialement sur des supports hétérogènes (**tableurs Excel, échanges WhatsApp et pièces papier**). Cette fragmentation engendrait cinq catégories de difficultés structurelles :
1. **Absence de source unique du catalogue** : risques d'écarts de prix, de plats indisponibles encore proposés et de traductions incohérentes entre carte, salle et commandes à distance.
2. **Frictions opérationnelles salle ↔ cuisine ↔ caisse** : transmission manuelle des variantes/suppléments, retards lors des pics de fréquentation et suivi difficile de l'état des tables.
3. **Vulnérabilités financières et comptables** : ressaisies manuelles, gestion délicate des paiements partiels/fractionnés, des crédits clients, des sorties de caisse et des avances employés, et absence de rapprochement automatisé commandes/encaissements.
4. **Absence d'exploitation décisionnelle (BI)** : données dispersées rendant impossible le suivi temps réel du panier moyen par canal, du *Menu Engineering* (matrice BCG) ou de la prévision de chiffre d'affaires.
5. **Déficit de traçabilité et de sécurité** : absence de journal d'audit centralisé sur les annulations, remises et mouvements de caisse.

> **[EMPLACEMENT FIGURE 1.1 — Schéma comparatif des processus AS-IS vs TO-BE]**  
> *Légende* : Comparaison des flux opérationnels et informationnels avant (Excel/WhatsApp) et après digitalisation du restaurant Jannat Bloudan.  
> *Objectif* : Illustrer la rupture de fragmentation et la convergence vers une base PostgreSQL unique.  
> *Procédure de capture* : Rendre les diagrammes Mermaid fournis dans `10-DIAGRAMMES-ET-CAPTURES.md` (§1).  
> *Éléments à masquer* : Aucun (schéma conceptuel).

### 1.3 Problématique et objectifs
**Problématique centrale** : *Comment concevoir, sécuriser et exploiter un système d'information unifié pour un restaurant multi-canaux en Allemagne permettant à la fois d'automatiser les opérations quotidiennes (salle, QR, KDS, caisse, achats), de fiabiliser et gouverner les données financières et opérationnelles (DataOps/DevSecOps), et d'alimenter en temps réel un pilotage Business Intelligence, une prévision des ventes MLOps rigoureuse et des agents IA maîtrisés ?*

Les objectifs déclinent cette problématique sur 8 axes (fonctionnels, financiers, architecturaux, analytiques BI, scientifiques DataOps/MLOps/AgentOps, sécurité OWASP, qualité ISO/IEC 25010 et organisationnels), intégralement tracés dans `11-MATRICE-DE-TRACABILITE.md`.

---

## Chapitre 2 — État de l'art, étude comparative et justification des choix

### 2.1 Positionnement face aux solutions du marché (ERP/POS restauration)
Les solutions propriétaires de caisse en restauration (ex. Lightspeed, Orderbird, Toast) couvrent efficacement l'encaissement standard mais fonctionnent en *boîte noire* fermée : personnalisation limitée pour les workflows hybrides (chicha + bar + cuisine bilingue FR/AR + événements privés + comptes à crédit), coûts d'abonnement cumulés par module, et quasi-absence de couche BI personnalisable, de pipeline DataOps auditable ou de gouvernance MLOps/AgentOps. Inversement, les ERP généralistes (Odoo, ERPNext) imposent une complexité de paramétrage lourde pour un terrain de restauration dynamique.

### 2.2 Justification des choix technologiques observés dans le dépôt
- **Next.js 16.4.6 (App Router, React 19, TypeScript strict)** : unification SSR/CSR + 167 routes API fortement typées, performance Turbopack et compatibilité Vercel/Docker.
- **PostgreSQL / Supabase (+ `pgvector`, Storage, Realtime, RLS)** : intégrité relationnelle ACID indispensable aux traitements financiers (114 tables, 27 RPC, 64 triggers, 70 RLS) associée nativement au stockage vectoriel RAG (1536 dimensions) sans multiplier les SGBD.
- **5 Microservices Fastify + RabbitMQ** : découplage ciblé des domaines à forte criticité (Auth, Menu, Orders, Reservations) avec isolation de panne prouvée (`503 UPSTREAM_UNAVAILABLE`) et événements asynchrones persistants (`jannat.orders` + DLQ), tout en préservant l'agilité du cœur Next.js.
- **Recharts + Moteur BI/ML TypeScript natif (`lib/bi`, `lib/ml`, `lib/dataops`)** : zéro dépendance à un serveur Python/MLflow lourd en production, latence milliseconde, reproductibilité SHA-256 et export compatible MLflow (`mlflow-run-export-v1`).

---

## Chapitre 3 — Analyse des besoins, spécifications fonctionnelles et méthodologie

### 3.1 Acteurs et couverture fonctionnelle (96 fonctionnalités vérifiées)
Le système adresse **8 rôles canoniques** (`ADMIN`, `MANAGER`, `STAFF`, `SERVER`, `CASHIER`, `KITCHEN`, `DRIVER`, `CLIENT` — `lib/auth/roles.ts`) à travers **96 fonctionnalités documentées** dans `02-INVENTAIRE-FONCTIONNEL-EXHAUSTIF.md` : espace client (12), administration ERP (12), opérations salle/POS/KDS/livraison (8), cycle de vie tables/sessions (6), ingénierie financière & caisse (14), CRM/événements (6), Business Intelligence (8), IA/MLOps/Multi-Agents (10), fonctions transversales (8) et **12 fonctionnalités avancées découvertes dans le code** (OCR factures fournisseurs, crédits clients, refus groupé KDS, traduction auto anti-empoisonnement, devis événements privés, liste d'attente, Redis/RAG, export MLflow JSON, matrice fiscale allemande, avances employés, plan de salle réel, bootstrap premier admin).

### 3.2 Méthodologie de conduite de projet réellement observable
L'analyse des **95 commits Git** (`09-HISTORIQUE-MAINTENANCE.md`) met en évidence une **démarche itérative, incrémentale et orientée amélioration continue (Agile pragmatique + cycle CRISP-DM adapté pour la partie BI/ML)**, pilotée par les retours terrain réels (corrections QR checkout, scrolling tactile mobile, synchronisation catalogue live, build Vercel, puis industrialisation microservices/BI/DataOps/MLOps/DevSecOps). *Conformément à l'honnêteté scientifique, aucun faux sprint Scrum, faux backlog Jira ou faux Story Points n'est inventé.*

---

## Chapitre 4 — Conception UML, architecture hybride microservices et persistance

### 4.1 Architecture hybride et coexistence Next.js / Microservices
L'application repose sur une architecture hybride transparente (`03-ARCHITECTURE-ET-MICROSERVICES.md`) : Next.js 16.4.6 porte l'ensemble des 108 pages et 167 routes API en production courante, tandis que 5 microservices Fastify (`api-gateway:4000`, `auth-service:4001`, `menu-service:4002`, `order-service:4003`, `reservation-service:4004`) reliés à RabbitMQ constituent la couche distribuée conteneurisée (`docker-compose.yml` / `prod.yml` / `render.yaml`) et activable via `lib/microservices/gateway.ts`.

> **[EMPLACEMENT FIGURE 4.1 — Architecture logicielle hybride & Microservices]**  
> *Légende* : Architecture globale reliant les portails Next.js 16, les 5 microservices Fastify, RabbitMQ et PostgreSQL/Supabase.  
> *Objectif* : Démontrer le découplage métier et l'isolation de panne via l'API Gateway.  
> *Procédure de capture* : Exporter le diagramme Mermaid de `10-DIAGRAMMES-ET-CAPTURES.md` (§2) + capture console de `npm.cmd run test:microservices:fault`.  
> *Éléments à masquer* : Aucun.

### 4.2 Couche de persistance PostgreSQL / Supabase
Le modèle de données (`05-DICTIONNAIRE-DE-DONNEES.md`) fédère **114 tables** regroupées en 10 domaines métier, appuyées par **226 index**, **28 vues SQL**, **27 fonctions/RPC** (ex. `insert_table_order_with_items`, `decrement_stock_for_order`, `auto_dispatch_station`, `recompute_invoice_credit_state`, `match_client_memory`), **64 triggers** et **70 politiques RLS**. *Aucun Data Warehouse séparé ni modèle en étoile physique artificiel n'est revendiqué* : les agrégations BI s'exécutent en temps réel sur le schéma opérationnel via la couche DataOps.

> **[EMPLACEMENT FIGURE 4.2 — Modèle Logique de Données (noyau transactionnel et analytique)]**  
> *Légende* : Diagramme Entité-Relation des tables centrales ERP, caisse, audit et observabilité IA.  
> *Objectif* : Illustrer l'intégrité référentielle et la source unique de vérité.  
> *Procédure de capture* : Rendre le diagramme ERD Mermaid (`10-DIAGRAMMES-ET-CAPTURES.md`, §3) et capturer la vue *Schema Visualizer* Supabase une fois reconnecté.  
> *Éléments à masquer* : Identifiant projet privé et URL DB.

---

## Chapitre 5 — Réalisation ERP, automatisation opérationnelle et ingénierie financière

### 5.1 Frontend multilingue, synchronisation temps réel et UX multi-rôles
L'interface adapte sa densité ergonomique à chaque rôle (parcours fluide tactile 375px pour le client QR, vue multi-stations KDS à fort contraste pour la cuisine/bar/chicha, cockpit tabulaire pour la caisse et la direction). La cohérence du catalogue entre Admin, Public, QR, Serveur, POS et Livraison est verrouillée par `invalidateMenuCache()`, `Cache-Control: no-store`, `BroadcastChannel` (`lib/realtime/bus.ts`) et le stock par défaut à `100` pour les nouveaux plats disponibles (`test:menu-i18n` **7/7 PASS**). L'internationalisation couvre **FR / EN / DE / AR avec bascule RTL automatique** et protection anti-empoisonnement du cache de traduction (`lib/i18n/context.tsx`).

> **[EMPLACEMENT FIGURE 5.1 — Expérience Client multilingue (FR/AR RTL) & Menu QR mobile]**  
> *Légende* : Interface menu public multilingue avec support RTL arabe et menu QR Table responsive (375 px).  
> *Objectif* : Démontrer l'accessibilité multi-publics et l'absence de débordement mobile.  
> *Procédure de capture* : Capturer `/menu` (FR puis AR) et `/table/1/menu` en vue mobile `375×812`.  
> *Éléments à masquer* : Aucun.

### 5.2 Automatisation KDS & Ingénierie financière en contexte allemand
Les commandes sont automatiquement ventilées par station (`auto_dispatch_station`) avec impression de tickets thermiques bilingues FR/AR sans prix (`lib/print/kitchen-ticket.ts`). Côté finance (`06-FINANCE-BI-DATA-IA.md`) :
- **Calcul HT/TVA/TTC en centimes entiers (`lib/tax/calculate-tax.ts`)** : $\text{HT}_{\text{c}} = \text{round}(\text{TTC}_{\text{c}} / (1 + r/100))$, $\text{TVA}_{\text{c}} = \text{TTC}_{\text{c}} - \text{HT}_{\text{c}}$, garantissant l'exactitude à **19 %** et **7 %** (couverture V8 **100 %**).
- **Encaissements idempotents & multi-moyens (`lib/caisse/process-payment.ts`)**, plafonnement des remises, Stripe sécurisé (`EUR`, `0,50 €–5 000 €`, rate-limit, `Idempotency-Key`), crédits clients, sorties/avances tracées et OCR IA de factures fournisseurs (`lib/supplier-invoices/extract.ts`).
- **Transparence fiscale allemande (`lib/compliance/de-fiscal-readiness.ts`)** : le module `/caisse` assure la gestion financière opérationnelle mais ne revendique pas la certification fiscale allemande **KassenSichV / BSI TSE / DSFinV-K**, dont l'intégration externe (ex. Fiskaly) est explicitement identifiée comme prérequis commercial.

> **[EMPLACEMENT FIGURE 5.2 — Interface Caisse/POS et Ticket Cuisine Bilingue]**  
> *Légende* : Module caisse multi-moyens avec synthèse financière de session et aperçu d'un ticket de préparation KDS bilingue.  
> *Objectif* : Valider l'automatisation comptable et la coordination salle/cuisine.  
> *Procédure de capture* : Ouvrir `/caisse` (session Caissier/Admin) et `/kitchen` sur une commande de test isolée.  
> *Éléments à masquer* : Emails, noms ou montants de clients réels.

---

## Chapitre 6 — Business Intelligence, DataOps, MLOps et IA Multi-Agents

### 6.1 BI Studio interactif & Matrice BCG (`lib/bi/bi-engine.ts`)
Le module `/admin/bi` collecte 8 tables ERP et offre une analyse dynamique sur **5 KPI × 8 dimensions × 10 visualisations** avec recommandation automatique du graphique optimal (`recommendChartType`), segmentation **Menu Engineering BCG** (*Stars*, *Plowhorses*, *Puzzles*, *Dogs*) et génération narrative **NLG** (`test:bi` **5/5 PASS**, V8 **97,27 %**).

> **[EMPLACEMENT FIGURE 6.1 — Tableau de bord décisionnel BI Studio & Matrice BCG]**  
> *Légende* : BI Studio temps réel permettant la sélection dynamique KPI/dimension/graphique et la matrice BCG Menu Engineering.  
> *Objectif* : Démontrer la transformation des données transactionnelles ERP en indicateurs décisionnels.  
> *Procédure de capture* : Ouvrir `/admin/bi` en session `ADMIN` et sélectionner plusieurs dimensions (Catégorie, Canal, Heure).  
> *Éléments à masquer* : Données financières confidentielles si souhaité par le gérant.

### 6.2 Gouvernance DataOps & Réconciliation (`lib/dataops/lineage.ts` v2.1)
Un graphe de lignage de **14 nœuds et 13 arcs** (classification PII, RBAC, SLA fraîcheur) pilote la déduplication idempotente, le nettoyage, le contrôle d'intégrité référentielle et la réconciliation financière `±0,02 €` protégée par un **plafond anti-masquage de dérive cumulée** ($\max(0{,}50\;\text{€},\; 0{,}005 \times N)$). Le rapport d'exécution `docs/reports/dataops-execution-report.json` trace volumes, durées (`5 ms`), empreinte SHA-256 et statut (`test:dataops` **7/7 PASS**, V8 **96,60 %**).

### 6.3 MLOps : Prévision des ventes (`lib/ml/sales-forecast-model.ts` v2.1)
Le modèle **Seasonal OLS Ridge ($\lambda = 2{,}0$) + Shrinkage bayésien ($p = 0{,}5$)** est comparé à la baseline **Seasonal Naive (J-7)** selon un **split chronologique strict 3-way** (`58 j Train / 14 j Validation sélection / 18 j Test final isolé`) et une **validation temporelle glissante sur 4 plis × 7 j**. Sur le jeu explicitement typé `synthetic_benchmark_90d` (distinct des données réelles tant que la base Supabase locale est en `NXDOMAIN`), le modèle atteint :
- **Test isolé** : MAE **43,61 €**, RMSE **50,70 €**, WAPE **3,42 %** (**-49,17 % MAE** vs Naive J-7 `85,79 €`).
- **Rolling-Origin CV (4 plis)** : moyenne MAE **57,71 €** (**-22,65 %** vs Naive `74,61 €`), avec persistance versionnée (`data/ml-artifacts/sales-forecast-latest.json`), surveillance de dérive (`drift_detected`) et export JSON **compatible MLflow** (`lib/mlops/mlflow-compatible.ts`).

> **[EMPLACEMENT FIGURE 6.2 — Tableau de bord MLOps Prévision des Ventes (`/admin/ai/forecast`)]**  
> *Légende* : Interface MLOps affichant l'origine des données, le Champion/Rollback, les métriques Test isolé, le tableau Rolling-Origin CV 4 plis et le simulateur What-If.  
> *Objectif* : Prouver la rigueur scientifique de la chaîne MLOps (anti-fuite, baseline, drift).  
> *Procédure de capture* : Ouvrir `/admin/ai/forecast` en session `ADMIN` + capture terminal de `npm.cmd run test:mlops`.  
> *Éléments à masquer* : Aucun.

### 6.4 Système Multi-Agents IA & AgentOps (`lib/ai/agentops.ts` v2.2)
Le système distingue clairement BI, statistiques (Z-score anomalies), ML supervisé (Seasonal OLS), automatisation déterministe (règles fallback) et IA générative (LLM + RAG `pgvector` 1536d). Sa gouvernance repose sur **4 couches** : RLS PostgreSQL, RBAC HTTP, **registre d'outils `read_only` (`AGENT_TOOL_REGISTRY`)**, et **guardrails directs + anti-injection indirecte (`sanitizeUntrustedContextData`) + masquage de sortie**, validés par `test:agentops` (**6/6 PASS**, 12/12 scénarios directs, V8 **97,67 %**).

> **[EMPLACEMENT FIGURE 6.3 — Coordinateur Multi-Agents, Ops Hub & Évaluation AgentOps]**  
> *Légende* : Console unifiée Ops Hub (`/admin/ops-hub`), Coordinateur IA (`/admin/ai/coordinator`) et sortie d'évaluation AgentOps.  
> *Objectif* : Illustrer l'orchestration DataOps → Feature Store → MLOps → Multi-Agents et la résilience aux injections.  
> *Procédure de capture* : Capturer `/admin/ops-hub`, `/admin/ai/coordinator` et `npm.cmd run test:agentops`.  
> *Éléments à masquer* : Tokens ou emails internes.

---

## Chapitre 7 — Cybersécurité, DevSecOps, DevOps CI/CD et Assurance Qualité

### 7.1 Cybersécurité OWASP & Supply Chain
Les correctifs compatibles (`Next.js 16.4.6`, `axios 1.21.1`, `zod 4.6.7`) ont ramené `npm audit --omit=dev` de **20 avis (1 critical, 14 high, 5 moderate)** à **4 avis `moderate` transitifs uniquement (`0 critical / 0 high`)**. Le durcissement intègre CSP + HSTS, uploads vérifiés par magic bytes, Stripe rate-limit + idempotence, audit SHA-256 sanitisé, **SBOM CycloneDX 1.5 (`435` composants)** et Dependabot (`07-DEVOPS-SECURITE-DEPLOIEMENT.md`). *Point de transparence* : l'audit en lecture seule a relevé ~19 routes secondaires `/api/ai/*` sans garde `requireRoles()` explicite interne (dépendance au garde UI / RLS), documentées pour durcissement ultérieur.

### 7.2 DevOps CI/CD & Campagne de validation complète
`Jenkinsfile` (8 stages) et `.github/workflows/ci-cd.yml` (3 jobs) orchestrent builds, tests et validation Docker Compose (stages 1–7 exécutés et validés localement ; Jenkins/Docker/ESLint absents du poste Windows local, non revendiqués comme exécutés).

| Métrique de validation | Résultat réellement mesuré (`08-TESTS-QUALITE-VALIDATION.md`) |
|---|---|
| `tsc --noEmit` + `next build` (`Next.js 16.4.6`) | **0 erreur TS · 202/202 routes (11,2 s)** · 5/5 microservices `tsc` PASS |
| Tests automatisés (`test:all`) | **76 / 76 PASS (100 %)** (dont fault-isolation microservices live en 2,43 s) |
| **Couverture V8 réelle** *(9 modules cœur)* | **97,56 % lignes · 68,15 % branches · 100,00 % fonctions** |
| Playwright E2E (5 profils dont WebKit 26.4) | **96 / 100 PASS** (20/20 Chromium, 20/20 Mobile Chrome, 56/60 WebKit) |
| Charge locale contrôlée (`127.0.0.1:3000`) | **10 461 requêtes (10/50/100 VU) · 0 % erreur** (p95 `/menu` = 54,8 ms à 10 VU) |

> **[EMPLACEMENT FIGURE 7.1 — Preuves DevSecOps, Couverture V8, Playwright & Charge Locale]**  
> *Légende* : Sorties consolidées de `npm audit --omit=dev` (`0 Critical/High`), couverture V8 (`97,56 %`), Playwright multi-navigateurs et `load-test.mjs` (`0 % erreur`).  
> *Objectif* : Apporter des preuves quantitatives reproductibles de qualité logicielle (ISO/IEC 25010).  
> *Procédure de capture* : Exécuter les commandes listées dans `08-TESTS-QUALITE-VALIDATION.md` et `10-DIAGRAMMES-ET-CAPTURES.md`.  
> *Éléments à masquer* : Variables `.env.local` (jamais affichées).

---

## Chapitre 8 — Exploitation, maintenance, valeur ajoutée, limites et perspectives

L'historique des **95 commits Git** (`09-HISTORIQUE-MAINTENANCE.md`) illustre les 4 formes de maintenance (corrective : checkout QR, build Vercel `nft.json`, crash UI forecast ; adaptative : responsive mobile/touch, i18n RTL ; évolutive : Tajine/Hauptgerichte, 5 microservices, BI Studio, DataOps/MLOps/AgentOps ; préventive : `Next.js 16.4.6`, SBOM, 76 tests).

**Limites assumées & perspectives** : reconnexion de la référence projet Supabase active (`NXDOMAIN` sur `cddqfgiffgaztgkrcyep`), durcissement RBAC des ~19 routes secondaires `/api/ai/*`, intégration d'une **TSE certifiée BSI** avant caisse fiscale légale en Allemagne, test de restauration backup PostgreSQL en staging, variables exogènes météo/jours fériés pour le modèle ML.

---

## Conclusion générale

Au terme de ce travail d'ingénierie, le projet **Jannat Bloudan** démontre qu'une PME de restauration peut être dotée d'un système d'information unifié de niveau ingénieur alliant **efficacité opérationnelle temps réel, intégrité financière, gouvernance DataOps, rigueur scientifique MLOps, IA Multi-Agents maîtrisée et sécurité DevSecOps**. En assumant avec transparence la frontière entre ce qui est prouvé localement et les prérequis externes de production commerciale allemande, ce travail établit un socle solide, documenté et prêt pour la soutenance PFE.
