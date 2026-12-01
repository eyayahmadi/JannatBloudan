---
title: "PFE Jannat Bloudan — Rapport intégral V0"
author: "Yahmadi"
date: "2026-11-29"
lang: fr
---



---

# Rapport intégral de Projet de Fin d'Études

**Titre** : Conception et réalisation d'une plateforme ERP et Business Intelligence pour la transformation numérique du restaurant Jannat Bloudan (Allemagne)

**Auteur** : Yahmadi — spécialité Business Intelligence  
**Version** : Zéro finale documentaire — 29 novembre 2026  
**Commit de référence** : `85398e9a83da02f40367976da879c45b97550e92` (+ working tree documenté)  
**Politique** : analyse lecture seule ; aucune affirmation d'exécution de test dans cette rédaction sauf preuve `[D]` citée.

## Résumé

Ce rapport décrit un système d'information restaurant intégré : commande multicanale, stations de production, caisse avec règles TVA, catalogue quadrilingue, événements et livraison, augmenté d'une chaîne décisionnelle **DataOps — BI — MLOps — agents encadrés**. L'implémentation principale repose sur **Next.js 16** (108 pages, 167 routes API), **PostgreSQL via Supabase**, et une option **microservices** Fastify. La contribution au sens de la spécialité BI est la gouvernance et l'exploitation des données opérationnelles pour la décision, avec validations automatisées documentées (76 tests Node, 80 E2E selon campagne locale `[D]`).

**Mots-clés** : ERP restauration, Business Intelligence, DataOps, MLOps, AgentOps, transformation numérique, Next.js, PostgreSQL.

## Mode d'emploi de ce rapport intégral

Les chapitres `CH-01` à `CH-15` constituent le **corps rédigé**. Les annexes techniques sont dans les dossiers parallèles (`02-INVENTAIRE-FONCTIONNEL`, `04-API-FICHES`, `diagrammes`). Les corpus antérieurs sont conservés sous `corpus-version-zero/` et `corpus-rapport-academique-v0/`.

---

# Chapitre 1 — Introduction générale

## 1.1 Contexte du travail

La restauration est un secteur où la qualité de service et la maîtrise des flux financiers sont indissociables. Dans un établissement multiculturel en Allemagne, la complexité augmente : plusieurs langues de clientèle, plusieurs postes de production (cuisine, bar, chicha) et des exigences de traçabilité des encaissements. Le présent projet de fin d'études ne documente pas un simple site vitrine, mais un **système d'information opérationnel** conçu pour centraliser les commandes, la facturation et l'exploitation analytique des données.

L'étudiante a indiqué une immersion professionnelle et une évolution itérative après déploiement. Ces éléments relèvent du **contexte déclaré** ; ils sont structurés pour rédaction au chapitre 2 après confirmation (`32-CONTRIBUTIONS-MANUELLES-A-CONFIRMER.md`). Le présent chapitre s'appuie sur le **dépôt logiciel** comme preuve technique.

## 1.2 Problématique

Comment concevoir et déployer un système intégré capable de (1) fiabiliser les opérations restaurant de la commande à l'encaissement, (2) garantir la cohérence des données sur l'ensemble des canaux, et (3) transformer ces données en **indicateurs et modèles** utiles à la direction, dans une démarche d'ingénierie vérifiable ?

## 1.3 Objectifs

- **Opérationnels** : QR, serveur, POS, KDS, caisse — preuve `[C]` inventaire 234 entrées.
- **Financiers** : TVA sur prix TTC, remises plafonnées, audit — `[C]` + tests `[D]`.
- **Décisionnels** : BI Studio, DataOps, MLOps — `[C]`.
- **Transverses** : sécurité RBAC, i18n, CI — `[C]`/`[D]`.

## 1.4 Méthode documentaire

Analyse statique du code, consolidation de deux corpus V0, génération automatisée des fiches API (167 routes) et de l'inventaire fonctionnel, production de diagrammes Mermaid éditables. Aucune modification du code applicatif.

## 1.5 Organisation du rapport

Les chapitres 2 à 5 posent le contexte, l'existant, les besoins et la conception. Les chapitres 6 à 11 décrivent la réalisation technique, la finance, la BI, l'IA et la qualité. Les chapitres 12 à 15 concluent sur l'exploitation, la valeur, les limites et les perspectives.

[FIGURE 1.1 — Architecture globale — source : `../diagrammes/deployment.mmd`]

## 1.6 Contributions attendues au jury BI

Insister sur : **qualité des données avant dashboards** (DataOps), **interprétation des KPI** (BI), **honnêteté méthodologique MLOps** (origine des séries), **agents comme consommateurs encadrés** des mêmes faits.

---

# Chapitre 2 — Contexte professionnel et étude de l'existant

## 2.1 Présentation de l'organisation

Le restaurant **Jannat Bloudan** propose une cuisine d'inspiration levantine, avec service en salle, activités bar et chicha, livraison et événements. L'établissement est situé en **Allemagne** ; l'application intègre TVA et un module de **préparation** à la conformité caisse (sans TSE intégrée). Les métadonnées du site (`app/layout.tsx`) confirment le positionnement multilingue.

Les effectifs, le chiffre d'affaires et l'historique précis de l'entreprise **ne sont pas dans le dépôt** — cf. questionnaire `../32-CONTRIBUTIONS-MANUELLES-A-CONFIRMER.md`.

## 2.2 Analyse AS-IS (structure)

Sur la base du cadrage projet, l'existant organisationnel est typiquement caractérisé par :

- des commandes transmises oralement ou par messagerie ;
- une consolidation tardive des ventes (tableurs) ;
- une visibilité limitée sur les pics d'affluence et la performance par plat.

Ce schéma est formalisé en BPMN hypothèse (`../diagrammes/bpmn-asis-hypothese.mmd`). **Statut** : à confirmer par l'étudiante — ne pas présenter comme observation mesurée.

## 2.3 Analyse TO-BE

Le TO-BE cible un **flux numérique unique** : saisie ou QR → persistance ERP → production par stations → facturation → agrégation BI. Le BPMN `bpmn-tobe-commande.mmd` en est la synthèse processuelle.

## 2.4 Acteurs et rôles applicatifs

Huit rôles canoniques (`ADMIN`, `SERVER`, `KITCHEN`, `BAR`, `SHISHA`, `CASHIER`, `DELIVERY`, `CLIENT`) plus alias legacy `[C]` `lib/auth/roles.ts`. Chaque rôle dispose d'un **espace de travail** (shell UI) optimisé pour la tâche : plan de salle, KDS, caisse, back-office.

## 2.5 Données historiques

La migration depuis Excel/WhatsApp est **déclarée** par l'étudiante. Techniquement, le dépôt offre des scripts de migration menu massifs (`scripts/6*.sql`, outillage npm `menu:*`) — preuve d'un **effort de structuration catalogue**, distinct des ventes historiques.

## 2.6 Conclusion

Le contexte métier motive la **centralisation** et la **traçabilité**. La preuve d'ingénierie réside dans le dépôt ; la preuve d'impact terrain reste à documenter sans chiffres inventés.

---

# Chapitre 3 — Analyse des besoins et spécifications

## 3.1 Besoins fonctionnels (synthèse)

Les besoins sont déduits de l'inventaire `../02-INVENTAIRE-FONCTIONNEL` (234 entrées) :

- **Client** : menu multilingue, commande QR, réservations, livraison, paiement en ligne.
- **Staff** : saisie rapide, KDS, refus/remplacement traçable.
- **Caisse** : encaissement, crédit, clôture, TVA.
- **Direction** : catalogue, BI, qualité données, prévision, conformité préparatoire.

## 3.2 Besoins non fonctionnels

- **Performance** : store KDS unique, cache menu invalidé proprement.
- **Sécurité** : RBAC, audit, DevSecOps `[D]`.
- **Maintenabilité** : TypeScript strict, 76 tests Node `[D]`.
- **Disponibilité** : option microservices fault-isolated.
- **i18n** : FR/EN/DE/AR + RTL.

## 3.3 Contraintes

- Contexte fiscal allemand (TVA ; TSE externe).
- Exploitation Vercel + Supabase.
- Pas de DWH séparé dans le périmètre actuel `[C]`.

## 3.4 Traçabilité besoins

Matrice `../corpus-version-zero/34-MATRICE-FONCTIONNALITES-CONCEPTION-REALISATION.md` et `11-MATRICE-DE-TRACABILITE.md`.

---

# Chapitre 4 — Conception et architecture

## 4.1 Architecture logique

Le système suit une architecture **modulaire monolithique** : les canaux utilisateurs (site, QR, portails staff, administration) s'appuient sur des pages Next.js et sur **167 routes API** qui délèguent à la bibliothèque `lib/`. La persistance est assurée par **Supabase/PostgreSQL** ; le temps réel métier KDS utilise un **store singleton** côté client pour limiter les synchronisations redondantes.

Une **architecture distribuée optionnelle** (API Gateway, auth, menu, order, reservation, RabbitMQ) coexiste pour des scénarios de résilience, sans remplacer l'intégralité du monolithe en usage courant documenté.

[FIGURE 4.1 — Composants — `../diagrammes/components-nextjs.mmd`]  
[FIGURE 4.2 — Microservices — `../diagrammes/microservices.mmd` ou corpus ARCHITECTURE-FINAL]

## 4.2 Modélisation des données

Le MCD cœur (catégories, produits, commandes, lignes, tables, factures, paiements) est documenté en Mermaid (`../diagrammes/mcd-erp-core.mmd`). L'évolution réelle du schéma suit une **série de scripts SQL** numérotés dans `scripts/` plutôt qu'un unique fichier générique.

## 4.3 Cas d'utilisation

Le diagramme global agrège onze capacités majeures (`../diagrammes/use-case-global.mmd`). Des vues par acteur (ex. administrateur : `use-case-acteur-admin.mmd`) permettent de découper la soutenance.

## 4.4 Processus TO-BE

Le BPMN commande QR (`bpmn-tobe-commande.mmd`) relie scan, validation, RPC, dispatch station, KDS et caisse. Le BPMN AS-IS est **hypothétique** en attente de confirmation terrain (`bpmn-asis-hypothese.mmd`).

## 4.5 Séquences système

La séquence `sequence-commande-qr-paiement.mmd` matérialise le fil rouge opérationnel recommandé pour une démonstration écrite. Elle inclut explicitement la couche TVA et l'audit.

## 4.6 États

Les statuts d'articles de commande (`state-order-item.mmd`) s'alignent sur les types TypeScript du KDS. La cohérence avec les triggers PostgreSQL (`sync_order_from_items`) constitue un mécanisme **invisible** à valoriser au chapitre réalisation.

## 4.7 Déploiement physique

Vercel pour le front/API Next.js ; Supabase managé ; Docker Compose pour microservices en local. Voir `deployment.mmd`.

## 4.8 Décisions et alternatives écartées

Le document `corpus-version-zero/CHOIX-TECHNIQUES-NON-RETENUS.md` (via final-validation) argumente l'absence de serveur MLflow distant, de TSE simulée, etc. Ces choix renforcent la **crédibilité académique** plutôt que de réduire le périmètre.

---

# Chapitre 5 — Réalisation : expérience utilisateur et frontend

## 5.1 Stack et principes

React 19, Tailwind CSS 4, Radix UI pour l'accessibilité, Recharts pour la BI, next-themes pour le clair/sombre. Typographie Outfit et Playfair sur le site public. Analyse détaillée : `../corpus-version-zero/15-ANALYSE-FRONTEND.md`.

## 5.2 Organisation par rôle

Cent huit pages réparties entre espace public, QR table, serveur, stations, caisse, livraison et **quarante-cinq** pages administratives (catalogue, finance, BI, IA, événements). Cette densité justifie une lecture par **processus** au mémoire plutôt qu'une liste exhaustive.

## 5.3 Internationalisation

Quatre locales (FR, EN, DE, AR) avec prise en charge RTL testée en E2E `[D]`. La cohérence entre menu public, QR, serveur et POS est garantie par **invalidation de cache** (`invalidateMenuCache` / BroadcastChannel) — mécanisme transversal invisible pour le client final, mais central pour l'intégrité ERP.

## 5.4 Temps réel KDS

Le hook `useRealtimeOrders` s'appuie sur `useSyncExternalStore` et un snapshot SSR stable pour éviter les erreurs d'hydratation. Tous les consommateurs (KDS, serveur, workflow) partagent le **même store**, ce qui constitue une décision d'architecture performance.

## 5.5 Ergonomie mobile

Historique Git documentant des corrections scroll/touch (`09-HISTORIQUE-MAINTENANCE.md`). Les verrous de scroll (`body-scroll-lock`, hooks dédiés QR/POS) montrent une **maintenance adaptative** post-déploiement.

## 5.6 Figures

Voir `../35-SECTIONS-REALISATION-ACADEMIQUE-MODULES.md` — modules A à F (texte + emplacements captures).

---

# Chapitre 6 — Réalisation : backend, API et persistance

## 6.1 Paradigme App Router

Chaque capacité HTTP est un **route handler** `route.ts` exportant `GET`/`POST`/etc. La logique métier est déléguée à `lib/` pour testabilité et réutilisation. **167 routes** documentées fichier par fichier dans `../04-API-FICHES/`.

## 6.2 Autorisation

Les routes d'administration sensibles appellent `requireAdmin()` `[C]` `lib/auth/admin-api.ts`. Les tests RBAC `[D]` couvrent un échantillon représentatif des endpoints admin/BI/forecast.

## 6.3 Persistance et RPC

Au-delà des requêtes Supabase client, des **fonctions PostgreSQL** assurent l'intégrité :

- `insert_table_order_with_items` (QR transactionnel) ;
- triggers `sync_order_from_items`, `auto_dispatch_station` ;
- `recompute_invoice_credit_state` pour le crédit client.

Ces mécanismes doivent apparaître au mémoire dans des **encadrés techniques** — ils distinguent le projet d'une application CRUD générée.

## 6.4 Catalogue API

L'index `04-API-FICHES/00-INDEX-API.md` classe les routes par domaine (finance, analytique, ia, operations, etc.). Les fiches approfondies incluent extraits sources pour : `orders/qr`, `caisse/payment`, `admin/bi`, `chatbot`, `payments/stripe`, `admin/ops-hub` — `99-API-APPROFONDIES-CRITIQUES.md`.

## 6.5 Communication événementielle

RabbitMQ est utilisé dans la stack microservices order-service. Le diagramme `rabbitmq-flux.mmd` décrit le patron générique ; le détail des bindings doit être confirmé par lecture de `services/order-service` si le jury approfondit l'option distribuée.

## 6.6 Conclusion

Le backend combine **handlers fins** et **règles riches** en bibliothèque et en SQL. La traçabilité API complète est fournie en annexe pour éviter un chapitre 6 illisible de plusieurs centaines de pages — chaque route reste néanmoins **documentée** dans les fiches générées.

---

# Chapitre 7 — Gestion financière et automatisation comptable opérationnelle

## 7.1 Périmètre honnête

Ce chapitre couvre la **gestion de caisse et facturation** dans l'ERP : TVA, remises, paiements, crédit client, clôtures, exports. Il ne constitue **pas** une comptabilité légale allemande complète ni un module **TSE** certifié.

## 7.2 Hypothèse prix TTC

Les prix menu sont traités comme **TTC**. La conversion vers HT et TVA utilise l'algorithme à centimes entiers documenté au chapitre scientifique (`../06-MECANISMES-SCIENTIFIQUES-ET-TECHNIQUES.md`).

**Exemple numérique** : 10,00 € à 19 % → HT 8,40 €, TVA 1,60 € — validé par `test:tax` `[D]`.

## 7.3 Dualité 7 % / 19 %

Les tests d'intégrité financière `[D]` couvrent le double taux allemand (sur place vs emporter). L'étudiante doit aligner le commentaire legacy « Tunisia » dans `calculate-tax.ts` avec la narration allemande du mémoire (incohérence documentée, non corrigée en lecture seule).

## 7.4 Remises et offres

Le plafonnement des remises évite les totaux négatifs — test explicite. Les offres promotionnelles passent par `offer-math.ts` et `invoice-apply-offer`.

## 7.5 Paiements Stripe

Route durcie (EUR, rate limiting, idempotence) `[C]` — voir fiche API approfondie.

## 7.6 Crédit client

Logique serveur via RPC `recompute_invoice_credit_state` — valoriser la **cohérence récalculee** plutôt que la saisie manuelle d'un solde.

## 7.7 Audit

Chaîne de hachage sur événements caisse — contribution sécurité + finance.

## 7.8 Conformité DE

Panneau `de-fiscal-readiness` et onglet Ops Hub : **préparation** KassenSichV / DSFinV-K. Distinction claire avec intégration Fiskaly future.

[FIGURE 7.1 — Caisse — voir sections réalisation module D]

---

# Chapitre 8 — Business Intelligence et aide à la décision

## 8.1 Positionnement scientifique

En spécialité Business Intelligence, ce projet ne se réduit pas à l'affichage de graphiques. Il met en œuvre une chaîne **données opérationnelles → qualité (DataOps) → agrégation décisionnelle (BI) → anticipation (MLOps) → lecture assistée (agents en lecture seule)**. Cette chaîne est vérifiable par les modules `lib/dataops`, `lib/bi`, `lib/ml` et les tests associés `[D]`.

## 8.2 Sources et granularité

Les faits proviennent des tables transactionnelles (commandes, lignes, paiements, produits, catégories). Le moteur `lib/bi/bi-engine.ts` expose des périodes (`today`, `7d`, `30d`, `90d`) et huit dimensions (temps, canal, station, mode de paiement, etc.). Le calcul est **à la demande** lors de l'appel `GET /api/admin/bi` — il n'existe pas de cube OLAP matérialisé distinct `[C]`.

## 8.3 Indicateurs

Le catalogue KPI (revenue, orders, avgBasket, quantity, estimatedMargin) est formalisé dans `../06-MECANISMES-SCIENTIFIQUES-ET-TECHNIQUES.md`. Chaque KPI doit être présenté au memoire avec : définition, formule conceptuelle, source, limite (ex. marge estimée dépendante des fiches recettes).

## 8.4 Visualisations intelligentes (déterministes)

La fonction `recommendChartType` propose un type de graphique et une justification textuelle selon le couple métrique/dimension. Exemple : l'affluence croise naturellement une **heatmap** jour×heure. Ce mécanisme est une contribution **pédagogique** distincte d'un simple tableau croisé — il montre la prise en compte des bonnes pratiques de visualisation (Few) sans recourir à un LLM.

## 8.5 Menu engineering

La classification Stars / Plowhorses / Puzzles / Dogs s'appuie sur des seuils de volume et de revenu relatifs à la médiane de la période. C'est un outil classique de gestion de carte, ici **intégré au moteur** et non exporté depuis Excel.

## 8.6 Pipeline DataOps (prérequis de confiance)

Sans score de qualité et réconciliation, les KPI risquent d'être contestés. Le pipeline décrit dans `pipeline-dataops.mmd` doit précéder l'interprétation des graphiques au mémoire.

## 8.7 MLOps (prolongement analytique)

La prévision journalière complète la BI descriptive. Les métriques MAE/RMSE/WAPE et la comparaison au naive J-7 sont documentées scientifiquement. L'étudiante doit **obligatoirement** mentionner le type de données d'entraînement (`ForecastDataOrigin`).

## 8.8 Interface

Le composant `BiStudioDashboard.tsx` matérialise le pipeline « ERP → collecte → studio → décision » dans l'interface. [FIGURE 8.1 — BI Studio : voir `../35-SECTIONS-REALISATION-ACADEMIQUE-MODULES.md`]

## 8.8 Limites

- Données live si Supabase indisponible : mode démo ou fixtures.
- Pas de DWH : scalabilité analytique volume très long à discuter.
- Agents : consommateurs, pas producteurs de vérité financière.

## 8.9 Conclusion du chapitre

La valeur BI du PFE réside dans l'**industrialisation de la confiance** (DataOps) et dans des **agrégats et classifications** reproductibles, pas dans le volume de routes IA accessoires.

---

# Chapitre 9 — Intelligence artificielle, Machine Learning et agents

## 9.1 Typologie dans ce projet

| Catégorie | Réalisation |
|-----------|-------------|
| Machine Learning classique | Prévision OLS saisonnier `[C]` |
| Business Intelligence | Hors IA — chapitre 8 |
| IA générative | Chatbot, routes `/api/ai/*`, LLM externe |
| Automatisation déterministe | DataOps, recommendChartType, règles anomalies |
| RAG | pgvector, `match_client_memory` SQL |

## 9.2 AgentOps

Les garde-fous (`agentops.ts`) sont la contribution **ingénierie** majeure : registry d'outils en lecture seule, filtrage d'entrée, validation de sortie, journalisation coût/latence. Présenter les agents comme **consommateurs encadrés** des données ERP, non comme décideurs financiers autonomes.

[FIGURE 9.1 — `architecture-multi-agents.mmd`]

## 9.3 Volume des routes IA

Le dépôt contient de nombreuses pages admin IA (exploration). Au mémoire : **sélectionner trois cas** (ex. chatbot client, coordinateur admin, recommandations) et renvoyer le reste en annexe — éviter l'impression de dispersion.

## 9.4 Évaluation

Tests AgentOps `[D]` six scénarios. Pas de métrique F1 inventée sur données réelles.

---

# Chapitre 10 — Sécurité, protection des données et conformité

Reprise développée de `../corpus-version-zero/07-DEVOPS-SECURITE-DEPLOIEMENT.md` et `31-VALORISATION` (mécanismes invisibles).

## 10.1 Authentification et RBAC

Supabase Auth, rôles dans `user_metadata`, garde `requireAdmin` sur routes sensibles. Tests RBAC `[D]`.

## 10.2 RLS PostgreSQL

Scripts `63-public-rls-hardening.sql`, `64-sensitive-data-lockdown.sql`, fonction `is_staff_or_admin()`. **Validation prod** : action manuelle étudiant (`32`).

## 10.3 Durcissement applicatif

CSP/HSTS (`next.config.mjs`), upload magic bytes, Stripe rate limit, audit SHA-256 caisse.

## 10.4 AgentOps

Anti-injection et masquage sortie — nécessaire dès que des données ERP alimentent un LLM.

## 10.5 Supply chain

SBOM CycloneDX, Dependabot, npm audit — campagne `[D]`.

[FIGURE 10.1 — `../diagrammes/pipeline-devops-devsecops.mmd`]

## 10.6 RGPD

Données client (e-mail, adresses livraison) — registre de traitements **à rédiger** par l'étudiante `[P]`, non présent dans le dépôt.

---

# Chapitre 11 — Tests, validation et qualité logicielle

Contenu intégral : `../corpus-version-zero/08-TESTS-QUALITE-VALIDATION.md` (matrice T01–T20, distinction tests ≠ couverture, ISO 25010 en grille).

## 11.1 Synthèse

- **76** tests Node agrégés `test:all` `[D]`
- **80** scénarios Playwright multi-navigateurs `[D]`
- Typecheck systématique en CI
- ESLint : script présent, outil absent — BLOCKED

## 11.2 Reproductibilité

Commandes dans README final — **non exécutées** lors de la rédaction V0 finale documentaire.

## 11.3 Limites

Pas de couverture Istanbul globale ; tests ne remplacent pas audit TSE.

---

# Chapitre 12 — DevOps, déploiement et exploitation

## 12.1 Pipeline CI/CD

Étapes détaillées GitHub Actions — `pipeline-devops-devsecops.mmd`. Jenkinsfile miroir — exécution non prouvée localement.

## 12.2 Déploiement

Vercel (front/API), variables d'environnement catégorisées sans valeurs. Scripts `deploy-tout.ps1` documentés dans corpus.

## 12.3 Exploitation

Health endpoints, diagnostic Supabase read-only, Ops Hub pour supervision ingénierie.

## 12.4 Maintenance

`../corpus-version-zero/09-HISTORIQUE-MAINTENANCE.md` — jalons Git QR, mobile, microservices.

## 12.5 Contributions externes

Déploiement réel, formation staff, imprimantes — `32-CONTRIBUTIONS-MANUELLES-A-CONFIRMER.md`.

---

# Chapitre 13 — Valeur ajoutée et apports d'ingénierie

`../corpus-version-zero/31-VALORISATION-DES-FONCTIONNALITES.md` développe :

- hiérarchisation métier/BI/sécurité ;
- mécanismes invisibles (triggers, cache, audit, DataOps) ;
- regroupements mémoire pour éviter dispersion.

## 13.1 Apports démontrés par le code

Centralisation ERP, multicanal cohérent, chaîne BI/DataOps/MLOps, campagne de tests, sécurité renforcée.

## 13.2 Apports à confirmer

Gain de temps, satisfaction, décisions métier issues du BI — questionnaire M50–M52 sans chiffres inventés.

## 13.3 Positionnement ingénieur BI

Valeur = **fiabilité et interprétabilité** des données décisionnelles, pas volume de routes IA.

---

# Chapitre 14 — Limites et perspectives

## 14.1 Limites techniques

Supabase injoignable (diagnostic NXDOMAIN) bloque démo données réelles ; MLOps sur série synthétique typée ; pas de TSE ; pas de DWH ; ESLint absent.

## 14.2 Limites méthodologiques

Campagne de tests documentée mais non re-jouée dans la rédaction finale V0 ; microservices non obligatoires en prod.

## 14.3 Limites documentaires

Fiches API : métadonnées auto + extrait sur routes critiques — paramètres query/corps à affiner ligne à ligne pour mémoire imprimé si jury exige.

## 14.4 Perspectives

Reconnecter Supabase, entraînement MLOps historique, intégration TSE, entrepôt décisionnel optionnel, couverture de code, simplification périmètre IA admin.

`../corpus-version-zero/13-BIBLIOGRAPHIE-ET-SOURCES.md` pour compléter références externes.

---

# Chapitre 15 — Conclusion générale

Ce projet matérialise une **transformation numérique** d'un restaurant en système d'information intégré, avec une emphase académique sur la **Business Intelligence** : gouvernance des données, indicateurs, visualisations adaptées, prévision et agents supervisés.

Les preuves d'ingénierie reposent sur un code volumineux mais structuré (108 interfaces, 167 API, 234 entrées inventoriées, 76+80 tests documentés), des mécanismes d'intégrité financière et des pipelines DataOps/MLOps explicitement typés.

Les limites sont assumées : reconnexion Supabase pour démonstration données réelles, absence de TSE, MLOps sur benchmark synthétique tant que l'historique ERP n'est pas injecté, microservices en coexistence avec le monolithe.

Les perspectives portent sur la consolidation fiscale externe, un éventuel entrepôt décisionnel, et la mesure d'impact terrain confirmée par l'étudiante.

**Ouverture** : le dépôt constitue une base documentaire exhaustive (`docs/pfe-version-zero-final/`) pour la rédaction définitive, l'intégration des captures et l'enrichissement par l'expérience personnelle — sans fabriquer résultats non mesurés.