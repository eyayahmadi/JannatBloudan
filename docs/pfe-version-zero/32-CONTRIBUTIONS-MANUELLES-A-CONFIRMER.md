# 32 — Contributions Manuelles, Professionnelles et Externes au Dépôt (À Confirmer)

**Principe méthodologique** : Un dépôt Git ne reflète jamais la totalité du travail d'un PFE mené en entreprise réelle. L'absence d'une trace dans le code source **ne signifie pas** qu'une activité n'a pas été réalisée. Inversement, aucune activité manuelle non confirmée ne doit être affirmée comme un fait établi.  
Chaque ligne ci-dessous est classée **`[EXTERNE — À CONFIRMER]`** et accompagnée de questions précises ainsi que d'un guide d'intégration dans le rapport une fois confirmée par l'étudiante.

---

## 1. Immersion professionnelle, management et compréhension métier

| ID | Contribution externe potentielle | Statut | Questions précises à poser à l'étudiante | Intégration & valorisation dans le rapport (si confirmé) |
|---|---|---|---|---|
| **M-01** | Immersion opérationnelle quotidienne au sein de *Jannat Bloudan* (Erfurt) | `[DÉCLARÉ — DATES À CONFIRMER]` | Quelles ont été les dates exactes, la durée totale et la répartition hebdomadaire de votre présence sur site ? | Chapitre 1 (§ Contexte d'immersion) : prouve l'ancrage réel du PFE hors laboratoire. |
| **M-02** | Exercice de responsabilités opérationnelles et managériales | `[DÉCLARÉ — PÉRIMÈTRE À CONFIRMER]` | Quelles tâches concrètes gériez-vous (suivi de caisse, coordination équipe, relations fournisseurs, commandes, plannings) ? | Chapitre 1 & Chapitre 8 (§ Contributions personnelles) : démontre la double casquette métier + ingénieur. |
| **M-03** | Observation directe des dysfonctionnements AS-IS et recueil des besoins | `[DÉCLARÉ — EXEMPLES À FOURNIR]` | Pouvez-vous citer 3 situations concrètes vécues (ex. erreur de ticket cuisine, rupture non annoncée, écart caisse, malentendu linguistique) et les entretiens menés avec le gérant/personnel ? | Chapitre 1 (§ Étude de l'existant) : donne un poids concret et crédible à la problématique. |
| **M-04** | Exploitation manuelle des anciennes données Excel, WhatsApp et papier | `[DÉCLARÉ — VOLUMES À CONFIRMER]` | Quels types de fichiers Excel existaient (ventes, dépenses, salaires, stocks) ? Comment avez-vous nettoyé et transposé le catalogue réel (prix, catégories, photos) dans l'application ? | Chapitre 1 & Chapitre 5 (§ Migration & centralisation des données). |
| **M-05** | Cartographie physique de la salle et numérotation des tables | `[INDICE CODE : scripts/32-jannat-real-tables.sql]` | Combien de tables physiques et de couverts avez-vous recensés ? Pourquoi l'ajout spécifique `33-add-t41-n15.sql` ? | Chapitre 5 (§ Plan de salle & QR Codes) : relie le terrain physique aux scripts SQL. |

---

## 2. Finance, comptabilité et contexte réglementaire allemand

| ID | Contribution externe potentielle | Statut | Questions précises à poser à l'étudiante | Intégration & valorisation dans le rapport (si confirmé) |
|---|---|---|---|---|
| **M-06** | Apprentissage des règles comptables et fiscales allemandes (TVA 19 %/7 %, justificatifs, clôtures) | `[DÉCLARÉ — SOURCES À CONFIRMER]` | Avez-vous échangé avec le *Steuerberater* (comptable allemand) ou étudié les factures/clôtures réelles du restaurant pour définir les règles caisse, sorties espèces et avances employés ? | Chapitre 5 (§ Ingénierie financière) : justifie la fidélité des modules `/caisse`, `/admin/cash-sorties` et `calculate-tax.ts`. |
| **M-07** | Étude réglementaire KassenSichV / TSE (Fiskaly, etc.) | `[À CONFIRMER]` | Avez-vous comparé des prestataires TSE allemands (coûts, API, contraintes) avant de borner le PFE hors certification TSE ? | Chapitre 6 & Limites : renforce considérablement la maturité réglementaire devant le jury. |
| **M-08** | Validation des exports financiers avec la direction | `[À CONFIRMER]` | Les rapports `/admin/reports` ou `/api/caisse/export` ont-ils été relus par le gérant ou utilisés pour préparer les pièces comptables ? | Chapitre 8 (§ Valeur ajoutée réelle). |

---

## 3. Infrastructure, matériel physique, déploiement et exploitation terrain

| ID | Contribution externe potentielle | Statut | Questions précises à poser à l'étudiante | Intégration & valorisation dans le rapport (si confirmé) |
|---|---|---|---|---|
| **M-09** | Création et administration manuelle des comptes Cloud (Vercel, Supabase, GitHub, Stripe, OpenAI, DeepL) | `[À CONFIRMER]` | Quels comptes cloud avez-vous créés et configurés vous-même (DNS, variables d'environnement Vercel, buckets Storage, clés API, RLS) ? Que s'est-il passé avec le projet Supabase `cddqfgiffgaztgkrcyep` (pause/migration) ? | Chapitre 7 (§ Déploiement & Exploitation) + explication propre du diagnostic `NXDOMAIN`. |
| **M-10** | Tests sur terminaux physiques réels (smartphones iOS/Android, iPad/tablettes salle, PC caisse) | `[INDICE GIT : commit bd4aae9 scrolling/touch]` | Sur quels appareils physiques réels avez-vous testé le menu QR, l'interface serveur et la caisse ? Quels bugs tactiles/Safari avez-vous découverts sur le terrain ? | Chapitre 7 (§ Validation terrain & Compatibilité) : complète les preuves Playwright. |
| **M-11** | Impression physique des QR Codes de tables et configuration des imprimantes thermiques | `[INDICE CODE : lib/print/kitchen-ticket.ts, /admin/qr]` | Avez-vous imprimé et posé des QR Codes physiques sur les tables et testé l'impression réelle des tickets bilingues FR/AR sur une imprimante thermique cuisine ? | Chapitre 5 (§ Automatisation opérationnelle) : preuve concrète d'adoption matérielle (avec photo éventuelle). |
| **M-12** | Formation informelle du personnel et collecte des retours après mise en production | `[DÉCLARÉ — DÉTAILS À CONFIRMER]` | Comment avez-vous accompagné les serveurs, cuisiniers et caissiers lors de la prise en main ? Quelles demandes directes du restaurant ont déclenché des évolutions (ex. catégories *Tajine/Hauptgerichte*, icône *Shisha*, crédits clients, avances salaires) ? | Chapitre 8 (§ Maintenance évolutive & Conduite du changement). |
| **M-13** | Réalisation de photographies produits ou curation visuelle du catalogue | `[INDICE GIT : commits photo & scripts/assign-*-images.mjs]` | Avez-vous pris ou sélectionné manuellement les photos des plats syriens avant de les associer via les scripts d'attribution d'images ? | Chapitre 5 (§ Valorisation commerciale du menu digital). |
| **M-14** | Tests manuels sur Jenkins / Docker / Postman / Swagger hors poste actuel | `[À CONFIRMER]` | Avez-vous exécuté Jenkins, Docker Compose ou Swagger sur une autre machine (Linux/VM/Cloud) ? Si oui, disposez-vous de captures d'écran datées ? | Chapitre 7 (§ Preuves DevOps) : permettrait de passer le statut de « configuré » à « exécuté avec preuve ». |
