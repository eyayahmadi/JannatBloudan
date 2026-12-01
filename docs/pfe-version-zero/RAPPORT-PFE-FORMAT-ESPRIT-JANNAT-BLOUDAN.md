# RAPPORT DE PROJET DE FIN D'ÉTUDES — FORMAT OFFICIEL ESPRIT (VERSION ZÉRO COMPLÈTE)

---

## PAGE DE GARDE *(À reporter sur le gabarit graphique officiel ESPRIT)*

- **Établissement** : **ESPRIT** — École Supérieure Privée d'Ingénierie et de Technologies *(Accréditations : UNESCO, CDIO, EUR-ACE / CTI, Conférence des Grandes Écoles)*
- **Année universitaire** : **2025 – 2026**
- **Diplôme** : **DIPLÔME NATIONAL D'INGÉNIEUR**
- **Spécialité** : **INFORMATIQUE — BUSINESS INTELLIGENCE (ERP-BI / BI)**
- **Titre du Projet de Fin d'Études** :  
  **Conception et réalisation d'un système d'information intégré orienté Business Intelligence, DataOps, MLOps et IA Multi-Agents pour la transformation digitale et le pilotage décisionnel d'un restaurant (Cas : Jannat Bloudan, Allemagne)**
- **Réalisé par** : `[Nom et Prénom de l'étudiante]`
- **Encadrant ESPRIT** : `[Titre, Nom et Prénom]`
- **Encadrant Entreprise** : `[Nom et Prénom — Restaurant Jannat Bloudan, Erfurt, Allemagne]`

---

## FORMULAIRE DE VALIDATION DU DÉPÔT PFE *(À insérer signé et scanné après la page de garde)*

> **[EMPLACEMENT PAGE 2 — Formulaire officiel ESPRIT de validation du dépôt PFE]**  
> *Action requise* : Remplir, faire signer et tamponner par l'Encadrant Entreprise (*Jannat Bloudan*) et l'Encadrant Académique ESPRIT, puis scanner et insérer obligatoirement en page 2 (conformément au règlement ESPRIT).

---

## DÉDICACES *(Modèle à personnaliser par l'étudiante)*

*À mes parents, source inépuisable de soutien, de patience et de confiance tout au long de mon parcours d'ingénieure.*  
*À ma famille, mes proches et mes amis qui m'ont encouragée durant mon immersion en Allemagne et la réalisation de ce projet.*  
*À toutes les personnes qui ont contribué de près ou de loin à la réussite de ce travail.*

---

## REMERCIEMENTS *(Modèle à personnaliser par l'étudiante)*

Avant de présenter ce mémoire, j'adresse ma profonde gratitude à l'ensemble du corps enseignant de l'**École Supérieure Privée d'Ingénierie et de Technologies (ESPRIT)** pour la qualité de la formation d'ingénieur en Business Intelligence reçue tout au long de mon cursus.

Je tiens à remercier chaleureusement mon encadrant académique à ESPRIT, **`[Nom de l'encadrant ESPRIT]`**, pour sa disponibilité, ses orientations scientifiques et ses conseils précieux.

J'exprime également toute ma reconnaissance à la direction et à l'équipe du restaurant **Jannat Bloudan** à Erfurt (Allemagne), et en particulier à mon encadrant entreprise **`[Nom de l'encadrant entreprise]`**, pour la confiance accordée durant mon immersion professionnelle et les retours terrain déterminants qui ont façonné ce système.

Enfin, j'adresse mes sincères remerciements aux membres du jury qui me font l'honneur d'évaluer ce travail.

---

## LISTE DES ABRÉVIATIONS ET ACRONYMES

| Sigle | Signification |
|---|---|
| **API** | *Application Programming Interface* |
| **BCG** | *Boston Consulting Group* (Matrice *Menu Engineering*) |
| **BI** | *Business Intelligence* (Informatique Décisionnelle) |
| **CI/CD** | *Continuous Integration / Continuous Deployment* |
| **CSP / HSTS** | *Content Security Policy / HTTP Strict Transport Security* |
| **DSFinV-K** | *Digitale Schnittstelle der Finanzverwaltung für Kassensysteme* (Allemagne) |
| **DSS / DSO** | Diagramme de Séquence Système / Diagramme de Séquence Objet |
| **ERP** | *Enterprise Resource Planning* |
| **GoBD** | *Grundsätze zur ordnungsmäßigen Führung und Aufbewahrung von Büchern* (Allemagne) |
| **KDS** | *Kitchen Display System* (Écran de production Cuisine/Bar/Chicha) |
| **KPI** | *Key Performance Indicator* (Indicateur Clé de Performance) |
| **LLM / RAG** | *Large Language Model / Retrieval-Augmented Generation* |
| **MAE / RMSE / WAPE** | *Mean Absolute Error / Root Mean Squared Error / Weighted Absolute Percentage Error* |
| **MLOps / DataOps / AgentOps** | Industrialisation des cycles Machine Learning, Données et Agents IA |
| **OLS** | *Ordinary Least Squares* (Moindres Carrés Ordinaires) |
| **POS** | *Point of Sale* (Point de Vente / Caisse) |
| **RBAC / RLS** | *Role-Based Access Control / Row Level Security* |
| **RGPD / DSGVO** | Règlement Général sur la Protection des Données |
| **SBOM** | *Software Bill of Materials* (CycloneDX 1.5) |
| **TSE** | *Technische Sicherheitseinrichtung* (Module fiscal certifié BSI en Allemagne) |

---

## INTRODUCTION GÉNÉRALE

Dans un contexte de transformation numérique accélérée, le secteur de la restauration commerciale fait face à une double exigence : offrir une expérience client fluide, rapide et multilingue sur l'ensemble des points de contact (salle, QR Code, comptoir, livraison, événements), tout en assurant une maîtrise rigoureuse des flux opérationnels, financiers et décisionnels [1]. Alors que les grandes chaînes investissent massivement dans des systèmes d'information unifiés et l'analyse prédictive, les établissements indépendants demeurent souvent contraints d'utiliser des outils fragmentés — feuilles de calcul Excel, messageries instantanées WhatsApp, caisses déconnectées et factures papier — qui limitent la fiabilité des données et empêchent tout pilotage en temps réel.

C'est dans ce contexte réel, à l'issue d'une immersion professionnelle au sein du restaurant syrien **Jannat Bloudan** situé à Erfurt (Thuringe, Allemagne), que s'inscrit notre Projet de Fin d'Études en vue de l'obtention du Diplôme National d'Ingénieur en Informatique, spécialité **Business Intelligence**, à **ESPRIT**. Le présent travail ne se limite pas à la conception d'un site vitrine : il vise la mise en place d'une plateforme intégrée reliant directement la donnée opérationnelle produite en salle, en cuisine et en caisse à une chaîne décisionnelle complète (**BI Studio, DataOps, MLOps et Multi-Agents IA gouvernés**), le tout encadré par une architecture hybride microservices et des pratiques **DevSecOps** vérifiées.

Le présent mémoire est organisé en **six chapitres** :

- **Chapitre 1 — Contexte général du projet** : présente le cadre du PFE, l'organisme d'accueil *Jannat Bloudan*, la problématique métier, l'étude critique des solutions existantes, la solution proposée et la démarche agile adoptée.
- **Chapitre 2 — Analyse et spécification des besoins (Sprint 0)** : identifie les 8 acteurs, détaille les besoins fonctionnels et non fonctionnels (ISO/IEC 25010), présente le Product Backlog, la planification des Releases/Sprints, le diagramme de cas d'utilisation global, l'environnement technique et les architectures logique et physique.
- **Chapitre 3 — Release 1 : Socle sécurisé, catalogue multilingue et chaîne opérationnelle QR → KDS (Sprints 1 & 2)** : couvre la gestion RBAC, la synchronisation temps réel du catalogue (FR/EN/DE/AR + RTL), les commandes multi-canaux et le routage KDS 3 stations avec tickets thermiques bilingues.
- **Chapitre 4 — Release 2 : Ingénierie financière, caisse, OCR fournisseurs et événements (Sprints 3 & 4)** : détaille la caisse multi-moyens idempotente, le calcul TVA allemand (19 %/7 %) en centimes exacts, les crédits clients, l'audit SHA-256, l'OCR IA des factures fournisseurs et la billetterie événements.
- **Chapitre 5 — Release 3 : Business Intelligence, DataOps, MLOps et IA Multi-Agents (Sprints 5 & 6)** : expose le cœur de la spécialité BI — *BI Studio* (matrice BCG, NLG), lignage et réconciliation DataOps, modèle de prévision des ventes *Seasonal OLS v2.1* (split 3-way & validation glissante 4 plis) et gouvernance *AgentOps v2.2*.
- **Chapitre 6 — Release 4 : Microservices, DevSecOps, CI/CD et Assurance Qualité** : démontre l'isolation de panne des 5 microservices Fastify/RabbitMQ, le durcissement OWASP (`0 Critical / 0 High`), le SBOM CycloneDX, les pipelines CI/CD et les résultats complets de tests, couverture V8 et montée en charge.

---

# CHAPITRE 1 : CONTEXTE GÉNÉRAL DU PROJET

## Introduction
Ce premier chapitre pose les fondations métier et organisationnelles du projet. Nous présentons le cadre du PFE, l'établissement *Jannat Bloudan*, la problématique issue du terrain, une étude comparative critique des solutions du marché, la solution cible proposée et la méthodologie de gestion de projet retenue.

## 1.1 Cadre général
Dans le cadre du cycle d'ingénieur en informatique (spécialité Business Intelligence) à **ESPRIT**, ce Projet de Fin d'Études conclut la formation par la conception, la réalisation et la validation d'un système d'information répondant à une problématique réelle d'entreprise. Il s'appuie sur une immersion directe au sein du restaurant **Jannat Bloudan** en Allemagne `[DÉCLARÉ PAR L'ÉTUDIANTE]`, permettant d'observer le fonctionnement quotidien de l'établissement, d'assimiler les pratiques comptables allemandes et de faire évoluer progressivement l'application en conditions réelles.

## 1.2 Présentation de l'organisme d'accueil

### 1.2.1 Fiche d'identité de Jannat Bloudan
Le Tableau 1.1 synthétise les informations d'identification vérifiées dans le système (`lib/site-config.ts`).

| Attribut | Information |
|---|---|
| **Raison sociale / Enseigne** | **Jannat Bloudan** — Restaurant syrien authentique |
| **Adresse** | Mainzer Str. 35, 99089 Erfurt, Thüringen, Allemagne |
| **Téléphone / WhatsApp** | `+49 1573 7604191` (`01573 7604191`) |
| **Adresse e-mail** | `bloudanrestaurant0@gmail.com` |
| **Horaires d'exploitation** | Lun–Jeu & Dim : `10:00 – 24:00` · Ven & Sam : `10:00 – 02:00` |
| **Application Web** | `https://jannat-bloudan.vercel.app` |
| **Capacité & Effectif** | `[À COMPLÉTER PAR L'ÉTUDIANTE : nb tables/couverts, effectif, date d'ouverture]` |

*Tableau 1.1 — Fiche d'identité du restaurant Jannat Bloudan*

### 1.2.2 Domaines d'activité
L'établissement développe quatre pôles d'activité complémentaires :
- **Restauration sur place (salle & chicha)** : accueil multilingue (allemand, arabe, anglais, français) avec service continu jusqu'à minuit / 02h00 le week-end.
- **Vente au comptoir (*walk-in*) et livraison à domicile** : commandes à emporter (TVA allemande réduite 7 %) et livraisons locales suivies.
- **Réservations de tables** : gestion des groupes et pics d'affluence.
- **Événements publics et privatisations** : soirées à billetterie, dîners privés et prestations sur devis.

## 1.3 Problématique
Malgré le dynamisme commercial du restaurant, le fonctionnement initial reposait sur des supports manuels hétérogènes (**tableurs Excel, messages WhatsApp, prises de commandes papier**) `[DÉCLARÉ PAR L'ÉTUDIANTE]`, générant quatre catégories de problèmes majeurs :

- **Fragmentation et désynchronisation des données** :
  - Absence de source unique pour le catalogue, les prix et les ruptures entre le site, la salle, le comptoir et la livraison.
  - Difficulté à maintenir une carte cohérente en 4 langues (dont l'arabe en RTL).
- **Ruptures opérationnelles entre la salle, la production et la caisse** :
  - Transmission manuelle des variantes et suppléments vers trois postes distincts (Cuisine, Bar, Chicha), source d'erreurs et de retards lors des pics du week-end.
  - Suivi complexe des sessions de tables (fusions, transferts, addition partagée, nettoyage).
- **Risques financiers et lourdeur comptable** :
  - Calculs et rapprochements manuels exposés aux écarts d'arrondi TVA (19 %/7 %), aux doubles encaissements et au manque de traçabilité sur les remises, annulations, sorties de caisse, avances employés et clients à crédit.
  - Saisie manuelle chronophage des factures fournisseurs.
- **Cécité décisionnelle (absence de Business Intelligence et de prévision)** :
  - Aucun tableau de bord temps réel (chiffre d'affaires par canal, panier moyen, rentabilité des plats via la matrice BCG).
  - Aucune gouvernance de la qualité des données ni modèle prédictif fiable pour anticiper les ventes et les réapprovisionnements.

**Question centrale** : *Comment concevoir et industrialiser un système d'information intégré, sécurisé et évolutif permettant à un restaurant multi-canaux en Allemagne d'unifier ses opérations quotidiennes et sa gestion financière, tout en exploitant ses données en temps réel pour le pilotage Business Intelligence, la prévision MLOps et l'aide à la décision multi-agents ?*

## 1.4 Étude de l'existant

### 1.4.1 Analyse des solutions existantes du marché
Afin de positionner notre solution, nous avons analysé trois références majeures du marché de la gestion de restauration en Europe/Allemagne : **Orderbird PRO**, **Lightspeed Restaurant (K-Series)** et **Odoo POS / Restaurant**.

| Solution existante | Fonctionnalités principales | Points forts | Points faibles par rapport à Jannat Bloudan |
|---|---|---|---|
| **Orderbird PRO** | Caisse iPad dédiée à la restauration allemande, prise de commande salle, conformité TSE | Très répandu en Allemagne, conforme KassenSichV/TSE nativement, ergonomie caisse | Écosystème fermé, coûteux par module, pas de BI personnalisable/BCG, pas d'OCR fournisseur IA ni d'agents multi-agents, support limité pour 4 langues + RTL arabe |
| **Lightspeed Restaurant** | POS cloud, gestion tables, rapports standards, intégrations tierces | Interface moderne, multi-canaux, reporting commercial de base | Abonnements élevés, personnalisation métier limitée (chicha/crédits clients/événements privés sur devis), aucune gouvernance DataOps/MLOps ouverte |
| **Odoo POS & ERP** | ERP modulaire open-source (POS, stocks, comptabilité, achats) | Richesse ERP native, personnalisable | Paramétrage lourd pour une PME restauration, expérience QR/KDS bilingue FR/AR non native, pas de moteur MLOps prédictif ni AgentOps intégré |

*Tableau 1.2 — Analyse comparative des solutions existantes du marché*

### 1.4.2 Critique de l'existant
Le Tableau 1.3 met en évidence qu'aucune solution standard ne couvre simultanément l'unification opérationnelle multilingue (incluant RTL), les spécificités terrain (3 stations KDS bilingues, crédits clients, événements privés, OCR fournisseurs) et une chaîne complète **BI + DataOps + MLOps + AgentOps** maîtrisée.

| Critère | Orderbird PRO | Lightspeed | Odoo POS | **Jannat Bloudan (Notre solution)** |
|---|---|---|---|---|
| Menu QR & Site 4 langues + RTL arabe synchronisés | Non | Partiel | Non | **Oui** |
| KDS 3 stations (Cuisine/Bar/Chicha) + tickets FR/AR | Partiel | Partiel | Partiel | **Oui** |
| Caisse multi-moyens, crédits clients & sorties tracées | Partiel | Partiel | Oui | **Oui** |
| OCR IA Factures Fournisseurs & matching stock | Non | Non | Partiel | **Oui** |
| BI Studio dynamique (BCG + NLG) & Lignage DataOps | Non | Partiel | Partiel | **Oui** |
| MLOps Prévision 3-way/Rolling CV & Multi-Agents sécurisés | Non | Non | Non | **Oui** |
| Certification fiscale allemande TSE BSI native | **Oui** | **Oui** | Via module | **Non (prérequis externe documenté)** |

*Tableau 1.3 — Synthèse critique de l'existant*

## 1.5 Solution proposée
Nous proposons **Jannat Bloudan SI**, une plateforme web et microservices articulée autour de **cinq piliers** :
1. **Unification opérationnelle temps réel** : source unique PostgreSQL du catalogue synchronisée sans cache (`no-store` + `BroadcastChannel`), parcours client QR/Web/Livraison/Événements en 4 langues (FR/EN/DE/AR + RTL) et KDS 3 stations avec tickets bilingues.
2. **Ingénierie financière et traçabilité** : encaissements multi-moyens idempotents, calcul TVA 19 %/7 % en centimes exacts, crédits clients, sorties/avances, OCR IA factures fournisseurs, audit SHA-256 et matrice fiscale allemande transparente.
3. **Business Intelligence & DataOps** : *BI Studio* interactif (5 KPI × 8 dimensions × 10 graphiques, matrice BCG, NLG) alimenté par un pipeline DataOps (lignage 14 nœuds, qualité 4D, réconciliation `±0,02 €` + garde-fou dérive cumulée).
4. **MLOps & IA Multi-Agents gouvernée** : modèle prédictif *Seasonal OLS Ridge v2.1* (split 3-way, Rolling-Origin CV 4 plis, Drift, export MLflow JSON) et orchestrateur multi-agents sécurisé par RBAC outils `read_only` et défense anti-injection directe/indirecte.
5. **Architecture hybride résiliente & DevSecOps** : Next.js 16.4.6 + 5 microservices Fastify/RabbitMQ (`503` isolé), `0 Critical / 0 High`, SBOM CycloneDX 1.5, CI/CD (`Jenkinsfile` + GitHub Actions) et 76 tests automatisés.

## 1.6 Méthodologie adoptée pour la gestion du projet

### 1.6.1 Étude comparative des méthodologies
| Critères | Méthodes traditionnelles (Cycle en V / Cascade) | Approche Agile itérative & incrémentale (Scrum adapté + CRISP-DM) |
|---|---|---|
| **Livraison de valeur** | Tardive, en fin de projet | Progressive par *Releases* et *Sprints* exploitables sur le terrain |
| **Adaptation aux retours restaurant** | Faible (spécifications figées) | Forte (ajustements rapides QR, mobile, catégories, caisse) |
| **Intégration BI / Data Science** | Peu adaptée aux expérimentations ML | Couplage naturel avec le cycle **CRISP-DM** (données → modélisation → évaluation) |
| **Gestion des risques** | Détection tardive des anomalies | Validation continue (tests automatisés, E2E, DevSecOps) |

*Tableau 1.4 — Étude comparative des méthodologies*

### 1.6.2 Organisation agile observée et rôles
Nous adoptons une **démarche Agile itérative inspirée de Scrum** (structurée en 4 *Releases* et 6 *Sprints* + phase de validation finale), couplée à **CRISP-DM** pour les travaux BI/MLOps. L'historique réel du dépôt compte **95 commits** sur la branche `main` témoignant de livraisons incrémentales continues.

| Rôle dans la démarche | Responsable |
|---|---|
| **Product Owner (expression métier)** | Direction du restaurant Jannat Bloudan (Erfurt) |
| **Encadrement méthodologique & académique** | Encadrant Entreprise & Encadrant ESPRIT |
| **Ingénieure Développement, BI, DataOps & MLOps** | `[Nom et Prénom de l'étudiante]` |

*Tableau 1.5 — Répartition des rôles dans le projet*

## 1.7 Conclusion
Ce premier chapitre a permis de cerner le contexte terrain de *Jannat Bloudan*, de diagnostiquer les limites de l'existant, de positionner notre solution face aux logiciels du marché et de définir la méthodologie agile adoptée. Le chapitre suivant formalise l'analyse et la spécification complète des besoins (Sprint 0).

---

# CHAPITRE 2 : ANALYSE ET SPÉCIFICATION DES BESOINS (SPRINT 0)

## Introduction
Ce chapitre correspond au **Sprint 0** : il identifie les acteurs du système, recense les besoins fonctionnels et non fonctionnels (selon ISO/IEC 25010), établit le Product Backlog, la planification des Releases/Sprints, le diagramme de cas d'utilisation global, l'environnement technique et les architectures logique et physique.

## 2.1 Identification des acteurs
L'analyse métier et la matrice RBAC (`lib/auth/roles.ts`) définissent **8 rôles canoniques** :
- **Client (`CLIENT`)** : consulte la carte 4 langues, commande via QR à table ou en livraison, réserve table/événement, consulte sa fidélité et échange avec l'assistant IA.
- **Serveur (`SERVER` / `STAFF`)** : prend les commandes en salle et au comptoir (*walk-in*), gère les sessions/fusions/transferts de tables et répond aux alertes.
- **Préparateur KDS (`KITCHEN`)** : traite en temps réel les commandes de sa station (Cuisine, Bar, Chicha), imprime les tickets bilingues et signale ruptures/remplacements.
- **Caissier (`CASHIER`)** : encaisse (espèces, carte, en ligne, split, hospitalité), gère les crédits clients, les sorties de caisse, les avances employés et la clôture journalière.
- **Livreur (`DRIVER`)** : prend en charge les livraisons et partage sa position GPS temps réel.
- **Manager (`MANAGER`)** : supervise opérations, stocks, achats, promotions, événements et tableaux de bord BI.
- **Administrateur (`ADMIN`)** : gouverne le catalogue source unique, les utilisateurs/RBAC, la TVA, les factures fournisseurs OCR, l'audit, le BI Studio, l'Ops Hub, le MLOps et le Copilote IA.

## 2.2 Besoins fonctionnels par acteur

| Acteur | Besoins fonctionnels principaux (`[CODE VÉRIFIÉ]`) |
|---|---|
| **Client** | Consulter le menu multilingue (FR/EN/DE/AR + RTL) ; rechercher/filtrer ; scanner un QR table ; personnaliser variantes/extras ; commander sur place ou en livraison (Stripe + suivi GPS) ; demander l'addition ; réserver table/événement ; consulter historique/fidélité/avis ; dialoguer avec le chatbot IA |
| **Serveur / Staff** | Gérer le plan de salle ; prendre commande à table ou *walk-in* ; ouvrir/fusionner/transférer/nettoyer les tables ; recevoir les alertes clients |
| **Préparateur KDS** | Visualiser la file de sa station (Cuisine/Bar/Chicha) ; accepter, faire avancer, refuser (unitaire/groupé) ou remplacer un article ; gérer la disponibilité station ; imprimer les tickets thermiques bilingues FR/AR sans prix |
| **Caissier** | Consulter tables ouvertes et reste à payer ; encaisser (multi-moyens, fractionné, lot, hospitalité) ; appliquer offres ; gérer crédits clients, sorties espèces, avances employés et revenus externes ; effectuer la clôture journalière et exporter |
| **Livreur** | Consulter ses livraisons assignées ; transmettre sa géolocalisation GPS ; valider la remise client |
| **Manager / Admin** | Gérer catalogue (CRUD, réordonnancement, images vérifiées magic bytes), stocks/ingrédients, achats, OCR factures fournisseurs, utilisateurs/RBAC, TVA, événements publics/privés (devis, scan billets), journal d'audit ; piloter **BI Studio (BCG/NLG)**, **Ops Hub DataOps**, **Prévisions MLOps** et **Coordinateur Multi-Agents / Copilote IA** |

*Tableau 2.1 — Besoins fonctionnels par acteur*

## 2.3 Besoins non fonctionnels (Modèle ISO/IEC 25010 — SQuaRE)

Conformément au référentiel **ISO/IEC 25010** [2] *(utilisé comme grille d'ingénierie sans revendication de certification officielle)*, le Tableau 2.2 formalise nos exigences non fonctionnelles et leurs preuves techniques.

| Caractéristique ISO/IEC 25010 | Sous-caractéristique | Exigence définie & Preuve dans Jannat Bloudan |
|---|---|---|
| **Adéquation fonctionnelle** | Complétude & Exactitude | Couverture complète ERP/POS/QR/KDS/BI/ML/IA (`108` pages, `167` APIs) ; exactitude fiscale en centimes (`HT + TVA === TTC`, V8 100 %) |
| **Efficacité de performance** | Comportement temporel | Temps de réponse p95 `< 100 ms` à 10 VU sur `/menu` (mesuré : **54,8 ms**) et `0 %` d'erreur jusqu'à 100 VU (`10 461` requêtes) |
| **Sécurité** | Confidentialité, Intégrité, Traçabilité | RBAC 8 rôles, 70 RLS, `0 Critical / 0 High` (`Next.js 16.4.6`), CSP/HSTS, magic bytes uploads, Audit SHA-256, AgentOps `read_only` + anti-injection |
| **Fiabilité** | Tolérance aux pannes & Disponibilité | Isolation de panne microservices prouvée (`503 UPSTREAM_UNAVAILABLE`), rollback ML automatique, fallback déterministe IA |
| **Utilisabilité / Accessibilité** | Ergonomie & Inclusivité | 4 langues + RTL arabe, responsive mobile `375 px` (0 débordement), composants accessibles Radix UI (WCAG 2.2) |
| **Maintenabilité & Portabilité** | Modularité, Testabilité, Adaptabilité | TypeScript strict (`0` erreur), `76/76` tests PASS, couverture V8 **97,56 %** modules cœur, Docker/Compose/Vercel/Render |

*Tableau 2.2 — Besoins non fonctionnels selon ISO/IEC 25010*

## 2.4 Backlog Produit (Product Backlog)

| ID | Module | ID US | User Story | Priorité |
|---|---|---|---|---|
| **M1** | Auth, RBAC & Utilisateurs | `US1.1` | En tant qu'utilisateur, je veux m'authentifier de façon sécurisée afin d'accéder uniquement aux espaces autorisés par mon rôle. | Élevée |
| | | `US1.2` | En tant qu'administrateur, je veux gérer les utilisateurs, le personnel et les 8 rôles afin de contrôler les droits d'accès. | Élevée |
| **M2** | Catalogue & Sync Temps Réel | `US2.1` | En tant qu'administrateur, je veux gérer catégories, produits, variantes, extras et images sécurisées afin de disposer d'une source unique. | Élevée |
| | | `US2.2` | En tant que client ou serveur, je veux voir instantanément toute modification du menu en 4 langues (FR/EN/DE/AR) afin d'éviter toute erreur de prix ou rupture. | Élevée |
| **M3** | QR Table, Commandes & KDS | `US3.1` | En tant que client en salle, je veux scanner le QR Code de ma table, personnaliser mes plats et commander directement. | Élevée |
| | | `US3.2` | En tant que préparateur (Cuisine/Bar/Chicha), je veux recevoir les lignes routées automatiquement et imprimer des tickets bilingues FR/AR sans prix. | Élevée |
| | | `US3.3` | En tant que client en livraison, je veux payer en ligne via Stripe (EUR) et suivre mon livreur sur carte GPS. | Moyenne |
| **M4** | Caisse, Finance & Conformité | `US4.1` | En tant que caissier, je veux encaisser de manière fractionnée et idempotente avec calcul TVA 19 %/7 % exact et clôturer la caisse. | Élevée |
| | | `US4.2` | En tant que caissier/admin, je veux gérer crédits clients, sorties espèces, avances employés et consulter un journal d'audit SHA-256. | Élevée |
| **M5** | Achats OCR & Événements | `US5.1` | En tant qu'administrateur, je veux numériser une facture fournisseur par OCR IA afin d'alimenter les stocks et coûts matières. | Moyenne |
| | | `US5.2` | En tant que client/admin, je veux réserver une table ou un événement (billet QR, liste d'attente, devis privé). | Moyenne |
| **M6** | BI Studio & DataOps | `US6.1` | En tant que dirigeant, je veux choisir dynamiquement mes KPI, dimensions et graphiques et analyser la matrice BCG Menu Engineering. | Élevée |
| | | `US6.2` | En tant qu'administrateur BI, je veux contrôler la qualité 4D, le lignage et la réconciliation commandes/paiements (dérive cumulée). | Élevée |
| **M7** | MLOps & Multi-Agents IA | `US7.1` | En tant que manager, je veux consulter des prévisions de CA à 7/14/30 j validées chronologiquement sans fuite de données avec suivi de dérive. | Élevée |
| | | `US7.2` | En tant que client ou admin, je veux interagir avec des agents IA (RAG / Copilote) protégés contre les injections et fuites de secrets. | Élevée |
| **M8** | Microservices & DevSecOps | `US8.1` | En tant qu'ingénieur, je veux isoler les pannes interservices, sécuriser la Supply Chain (SBOM, audit) et automatiser les tests CI/CD. | Élevée |

*Tableau 2.3 — Backlog Produit global de Jannat Bloudan*

## 2.5 Planification des Releases et des Sprints

| Release | Sprint | Périmètre fonctionnel & technique |
|---|---|---|
| **Release 1** | **Sprint 1** | Auth, RBAC 8 rôles, Gestion utilisateurs/tables & Catalogue source unique multilingue (sync temps réel) |
| | **Sprint 2** | Menu QR Table, Commandes multi-canaux (QR/Serveur/Walk-in/Livraison) & KDS 3 stations + tickets bilingues |
| **Release 2** | **Sprint 3** | Caisse multi-moyens idempotente, TVA 19 %/7 % centimes, Crédits, Sorties, Audit SHA-256 & Matrice fiscale DE |
| | **Sprint 4** | OCR IA Factures fournisseurs, Stocks/Achats, Réservations & Événements publics/privés |
| **Release 3 (BI/IA)** | **Sprint 5** | BI Studio interactif (5 KPI × 8 dim × BCG × NLG) & Pipeline DataOps (Lignage, Qualité 4D, Réconciliation) |
| | **Sprint 6** | MLOps Prévision des ventes v2.1 (Split 3-way, Rolling CV 4 plis, MLflow JSON) & Multi-Agents / AgentOps v2.2 |
| **Release 4 (Ops)** | **Validation** | 5 Microservices Fastify + RabbitMQ, Hardening OWASP (`Next.js 16.4.6`), SBOM CycloneDX, CI/CD & Campagne QA/Charge |

*Tableau 2.4 — Planification globale des Releases et Sprints*

## 2.6 Diagramme de cas d'utilisation global

```mermaid
flowchart LR
  CLI(["Client"])
  SRV(["Serveur"])
  KDS(["Préparateur KDS"])
  CAI(["Caissier"])
  DRV(["Livreur"])
  ADM(["Administrateur / Manager"])

  UC1["Consulter Menu 4 langues & Commander QR/Livraison"]
  UC2["Réserver Table / Événement & Dialoguer Chatbot IA"]
  UC3["Gérer Salle, Tables & Commandes Serveur/Walk-in"]
  UC4["Traiter File KDS (Cuisine/Bar/Chicha) & Imprimer Tickets"]
  UC5["Encaisser Split/Stripe, Crédits, Sorties & Clôture"]
  UC6["Livrer & Partager Position GPS"]
  UC7["Administrer Catalogue, Stocks, OCR Fournisseurs & RBAC"]
  UC8["Piloter BI Studio, DataOps, MLOps Forecast & Multi-Agents"]

  CLI --> UC1 & UC2
  SRV --> UC3
  KDS --> UC4
  CAI --> UC5
  DRV --> UC6
  ADM --> UC7 & UC8 & UC5
```
*Figure 2.1 — Diagramme de cas d'utilisation global du système Jannat Bloudan*

## 2.7 Environnement de travail

### 2.7.1 Environnement matériel
`[À COMPLÉTER PAR L'ÉTUDIANTE : Modèle PC exact (ex. MSI), Processeur, RAM, Stockage — OS vérifié : Windows 64 bits]`

### 2.7.2 Outils, langages et frameworks utilisés

| Catégorie | Technologies & Versions vérifiées `[CODE VÉRIFIÉ]` | Rôle dans le projet |
|---|---|---|
| **Langages** | **TypeScript 5** (strict), **SQL / PL/pgSQL**, **HTML5 / CSS3** | Typage statique de bout en bout, logique relationnelle, triggers et RPC |
| **Frontend & Full-Stack** | **Next.js `16.4.6`** (App Router, Turbopack), **React `19.2.6`**, **Tailwind CSS**, **Radix UI**, **Recharts `2.15.4`**, **Leaflet `1.9.4`** | 108 pages responsives, 167 routes API, graphiques BI dynamiques, cartes GPS |
| **Microservices & Broker** | **Fastify**, **Node.js `22`**, **RabbitMQ (`amqplib`)**, **Swagger / OpenAPI** | 5 microservices découplés, événements persistants (`jannat.orders` + DLQ) |
| **Base de données & IA** | **PostgreSQL / Supabase** (`pgvector` 1536d, RLS, Storage, Realtime), **OpenAI API**, **Stripe `20.1.0`**, **DeepL (`deepl-node`)**, **Redis `4.7.0`** | Persistance 114 tables, RAG vectoriel, paiements EUR, traductions multilingues |
| **DevOps, QA & Sécurité** | **Git / GitHub Actions**, **Jenkins (`Jenkinsfile`)**, **Docker & Compose**, **Playwright `1.59.1`** (Chromium + WebKit 26.4), **Node Test Runner + V8 Coverage**, **CycloneDX 1.5** | CI/CD, conteneurisation, 76 tests + 100 E2E, couverture V8, SBOM Supply Chain |

*Tableau 2.5 — Environnement logiciel, langages et frameworks*

## 2.8 Architecture globale

### 2.8.1 Étude comparative des architectures (Monolithique vs SOA vs Microservices)

| Architecture | Points forts | Limites | Pertinence pour Jannat Bloudan |
|---|---|---|---|
| **Monolithique** | Déploiement simple et rapide, transactions ACID directes, faible latence interne | Couplage fort, scalabilité globale uniquement | Idéale pour lancer rapidement les 108 pages ERP/BI sur Vercel |
| **SOA (ESB)** | Réutilisation de services métiers | Lourdeur de l'ESB centralisé, coût d'exploitation élevé | Trop lourde pour une PME de restauration |
| **Microservices** | Isolation des pannes, scalabilité ciblée, déploiement indépendant | Complexité d'orchestration et de cohérence distribuée | Pertinente sur les 4 cœurs critiques (Auth, Menu, Orders, Reservations) |
| **Hybride retenue** | **Allie agilité Next.js 16 (production Vercel) et résilience des 5 microservices Fastify + RabbitMQ** | Double surface à maintenir (maîtrisée par CI/CD) | **Choix optimal pragmatique et évolutif** |

*Tableau 2.6 — Comparaison des architectures logicielles*

### 2.8.2 Architecture logique et physique

```mermaid
flowchart TB
  subgraph Clients["Couche Présentation (Navigateurs Web / Mobile QR / Tablettes Salle / KDS)"]
    UI["108 Pages Next.js · React 19 · 4 Langues (RTL) · BroadcastChannel"]
  end
  subgraph AppLayer["Couche Applicative & Sécurité (Vercel / Docker)"]
    NEXT["Next.js 16.4.6 (167 APIs · RBAC · CSP/HSTS · BI · DataOps · MLOps · AgentOps)"]
  end
  subgraph MicroLayer["Couche Microservices Fastify (Docker Compose / Render)"]
    GW["API Gateway :4000 (/ready · 503 isolé)"]
    MS["auth :4001 · menu :4002 · order :4003 · reservation :4004"]
    RMQ(("RabbitMQ :5672 (jannat.orders + DLQ)"))
  end
  subgraph DataLayer["Couche Persistance (Supabase Cloud UE)"]
    PG[("PostgreSQL :5432 Pooler IPv4 (114 tables · 27 RPC · 70 RLS · pgvector)")]
    STG[("Supabase Storage (menu-product-images)")]
  end
  UI --> NEXT
  NEXT --> PG & STG
  NEXT -. "Mode microservices" .-> GW
  GW --> MS --> RMQ
  MS --> PG
```
*Figure 2.2 — Architecture logique et physique hybride de la plateforme*

## 2.9 Conclusion
Le Sprint 0 a défini le cadre fonctionnel, qualité (ISO/IEC 25010) et architectural du système. Les chapitres suivants détaillent la conception UML et la réalisation incrémentale des quatre Releases.

---

# CHAPITRE 3 : RELEASE 1 — SOCLE SÉCURISÉ, CATALOGUE MULTILINGUE ET CHAÎNE OPÉRATIONNELLE QR → KDS (SPRINTS 1 & 2)

## Introduction
Cette première Release met en place le socle opérationnel quotidien du restaurant : sécurité d'accès (RBAC 8 rôles), source unique du catalogue synchronisée en temps réel en 4 langues, prise de commande multi-canaux (QR Table, Serveur, Walk-in, Livraison) et routage KDS vers les trois stations de production.

## 3.1 Sprint 1 : Authentification, RBAC & Synchronisation Temps Réel du Catalogue

### 3.1.1 Backlog du Sprint 1
| ID | Module | ID US | User Story |
|---|---|---|---|
| **S1.1** | Auth & RBAC | `US1.1` | S'authentifier et vérifier la session côté serveur (`auth.getUser()`) selon 8 rôles canoniques |
| | | `US1.2` | Empêcher toute auto-élévation de privilège à l'inscription (trigger `enforce_client_role_on_signup`) |
| **S1.2** | Catalogue Source Unique | `US2.1` | Créer, modifier, dupliquer, réordonner produits/catégories/variantes/extras avec upload sécurisé par magic bytes |
| | | `US2.2` | Propager immédiatement toute modification de prix ou stock vers Public, QR, Serveur, POS et Livraison en 4 langues (FR/EN/DE/AR RTL) |

*Tableau 3.1 — Backlog du Sprint 1*

### 3.1.2 Analyse du cas d'utilisation « Modifier un produit et synchroniser le catalogue »

| Rubrique | Description |
|---|---|
| **Acteurs** | Administrateur (`ADMIN`) — Consommateurs indirects : Client, Serveur, Caissier |
| **Objectif** | Mettre à jour un prix, une disponibilité ou une image en garantissant une propagation immédiate sans cache obsolète |
| **Pré-conditions** | L'administrateur est authentifié avec le rôle `ADMIN` ; le produit existe dans `public.products` |
| **Scénario principal** | 1. L'administrateur modifie le produit sur `/admin/menu/products` et valide. 2. `PATCH /api/admin/products/[id]` vérifie `requireAdmin()`. 3. La mise à jour est persistée dans PostgreSQL et tracée dans `audit_logs`. 4. Le serveur exécute `invalidateMenuCache()` et sert `/api/menu` avec `Cache-Control: no-store`. 5. Le navigateur diffuse l'événement via `BroadcastChannel` (`lib/realtime/bus.ts`), rafraîchissant automatiquement les onglets Public, QR, Serveur et Caisse. |
| **Scénario alternatif** | Upload d'une image au format falsifié (ex. SVG renommé `.png`) → rejeté `400` par `validateImageMagicBytes()`. Utilisateur non `ADMIN` → rejeté `401`/`403`. |

*Tableau 3.2 — Description textuelle : Modification produit et synchronisation temps réel*

### 3.1.3 Diagramme de séquence objet (DSO) — Synchronisation Catalogue
```mermaid
sequenceDiagram
  actor Admin
  participant UI as AdminMenuUI
  participant API as PATCH /api/admin/products/[id]
  participant DB as PostgreSQL (products + audit_logs)
  participant Bus as BroadcastChannel (lib/realtime/bus.ts)
  participant QR as QrMenuClient (/table/[id]/menu)

  Admin->>UI: Modifie prix/stock & clique Enregistrer
  UI->>API: PATCH JSON (JWT Cookie)
  API->>API: requireAdmin() + validation entrées
  API->>DB: UPDATE products + INSERT audit_logs
  DB-->>API: 200 OK
  API->>API: invalidateMenuCache()
  API-->>UI: Produit mis à jour
  UI->>Bus: publishMenuInvalidation()
  Bus-->>QR: Event menu:updated
  QR->>API: GET /api/menu?locale=ar&_=timestamp (no-store)
  API-->>QR: Catalogue localisé à jour
```
*Figure 3.1 — Diagramme de séquence objet : Synchronisation multicanal du catalogue*

> **[EMPLACEMENT FIGURES 3.2 & 3.3 — Menu multilingue FR/AR RTL & Sync Admin → QR]**  
> *Captures à intégrer* : `/menu` (bascule FR → AR `dir="rtl"`), `/admin/menu/products` côte à côte avec `/table/1/menu` en vue mobile `375×812`. *(Masquer l'email admin.)*

## 3.2 Sprint 2 : Commande QR Table, Livraison Stripe/GPS & KDS 3 Stations

### 3.2.1 Backlog du Sprint 2
| ID | Module | ID US | User Story |
|---|---|---|---|
| **S2.1** | Commande QR & Salle | `US3.1` | Scanner QR table, personnaliser variantes/suppléments et soumettre la commande (`POST /api/orders/qr`) |
| **S2.2** | KDS 3 Stations | `US3.2` | Router automatiquement chaque ligne vers Cuisine, Bar ou Chicha, gérer Accept/Advance/Refuse/Replace et imprimer des tickets bilingues FR/AR sans prix |
| **S2.3** | Livraison & GPS | `US3.3` | Passer commande livraison avec paiement Stripe sécurisé (`EUR`, `Idempotency-Key`, rate-limit) et suivi livreur Leaflet |

*Tableau 3.3 — Backlog du Sprint 2*

### 3.2.2 Diagramme de classes du noyau opérationnel (Sprint 2)
```mermaid
classDiagram
  class Category {
    +uuid id
    +string name_fr
    +string name_de
    +string name_ar
    +int display_order
  }
  class Product {
    +uuid id
    +string name
    +decimal price
    +int stock_quantity
    +string station
    +boolean is_available
  }
  class RestaurantTable {
    +uuid id
    +string table_number
    +int capacity
    +string qr_token
  }
  class TableSession {
    +uuid id
    +string status
    +timestamp opened_at
  }
  class Order {
    +uuid id
    +string channel
    +string status
    +decimal total
  }
  class OrderItem {
    +uuid id
    +int quantity
    +decimal unit_price
    +string station_status
  }
  Category "1" *-- "*" Product
  RestaurantTable "1" -- "*" TableSession
  TableSession "1" -- "*" Order
  Order "1" *-- "1..*" OrderItem
  Product "1" <-- "*" OrderItem
```
*Figure 3.4 — Diagramme de classes du Sprint 2 (Catalogue, Tables, Commandes & KDS)*

### 3.2.3 Analyse & Séquence Système (DSS) — Commande QR vers KDS
```mermaid
sequenceDiagram
  actor Client
  participant Sys as Système Jannat Bloudan
  actor KDS as Préparateur (Cuisine / Bar / Chicha)

  Client->>Sys: Scan QR (/table/[tableId]/menu)
  Sys-->>Client: Menu localisé + session table assurée
  Client->>Sys: Valide panier (variantes + suppléments)
  Sys->>Sys: RPC insert_table_order_with_items + trigger auto_dispatch_station + décrément stock
  Sys-->>Client: Confirmation commande & suivi temps réel
  Sys-->>KDS: Diffusion ligne sur station cible + impression ticket bilingue FR/AR (sans prix)
  KDS->>Sys: Accepter -> En préparation -> Prêt (/api/stations/items/[id]/advance)
```
*Figure 3.5 — Diagramme de séquence système : Commande QR et routage KDS*

> **[EMPLACEMENT FIGURES 3.6 & 3.7 — Menu QR Mobile 375px, Écran KDS & Ticket Bilingue]**  
> *Captures à intégrer* : `/table/1/menu` (panier + options), `/kitchen` (file active) et aperçu HTML du ticket thermique bilingue FR/AR sans prix (`lib/print/kitchen-ticket.ts`).

## 3.3 Conclusion
La Release 1 établit une chaîne opérationnelle fiable et synchronisée (`test:menu-i18n` **7/7 PASS**, `test:prep-ticket` **7/7 PASS**). La Release 2 traite la sécurisation financière, la caisse et la gestion commerciale avancée.

---

# CHAPITRE 4 : RELEASE 2 — INGÉNIERIE FINANCIÈRE, CAISSE, OCR FOURNISSEURS ET ÉVÉNEMENTS (SPRINTS 3 & 4)

## Introduction
Les exigences financières et comptables propres au contexte allemand constituent un pilier fondateur du projet. Cette Release couvre la caisse multi-moyens, le calcul fiscal exact, la traçabilité SHA-256, les crédits clients, l'OCR IA des factures fournisseurs et la gestion des événements.

## 4.1 Sprint 3 : Caisse, TVA Allemande en Centimes, Crédits & Audit Trail

### 4.1.1 Formules financières exactes vérifiées (`lib/tax/calculate-tax.ts`)
Les prix menu étant TTC, la décomposition HT/TVA s'effectue en **centimes entiers** afin d'éliminer les erreurs binaires IEEE 754 et de garantir $\text{HT} + \text{TVA} \equiv \text{TTC}$ pour les deux taux allemands (UStG : **19 %** sur place et **7 %** à emporter) :
$$\text{TTC}_c = \text{round}((\text{TTC} + \varepsilon)\times 100), \quad \text{HT}_c = \text{round}\!\left(\frac{\text{TTC}_c}{1 + r/100}\right), \quad \text{TVA}_c = \text{TTC}_c - \text{HT}_c$$
- *Exemple vérifié* : $10{,}00\;\text{€}$ TTC à $19\;\% \Rightarrow \text{HT} = 8{,}40\;\text{€}$, $\text{TVA} = 1{,}60\;\text{€}$ (à $7\;\% \Rightarrow \text{HT} = 9{,}35\;\text{€}$, $\text{TVA} = 0{,}65\;\text{€}$).
- *Plafonnement des remises* (`calculateInvoiceTotalsFromGrossTtc`) : $D_{\text{cap}} = \min(D, G)$, empêchant toute facture négative (`test:financial` **6/6 PASS**, couverture V8 `calculate-tax.ts` **100 % lignes**).

### 4.1.2 Analyse du cas d'utilisation « Encaisser une facture (paiement fractionné) »

| Rubrique | Description |
|---|---|
| **Acteurs** | Caissier (`CASHIER`) ou Administrateur (`ADMIN`) |
| **Objectif** | Encaisser une addition par un ou plusieurs moyens (`cash`, `card`, `online`, `wallet`, `hospitality`) sans double encaissement |
| **Pré-conditions** | Session authentifiée `CASHIER`/`ADMIN` ; facture ouverte non annulée |
| **Scénario principal** | 1. Le caissier sélectionne la table sur `/caisse` et saisit la ventilation (ex. `20 €` espèces + `16,40 €` carte). 2. `POST /api/caisse/payment` appelle `processInvoicePayment()`. 3. Vérification de la somme ($|\sum p_k - \text{TTC}| \le 0{,}03\;\text{€}$). 4. Insertion dans `payments`, passage de `invoices.status` à `paid`, transition de la table vers `needs_cleaning`. 5. `insertCaisseAudit()` assainit les métadonnées (aucun IBAN/CVV/token) et enregistre `correlation_id` + `integrity_sha256` dans `audit_logs`. |
| **Scénarios alternatifs** | Facture déjà `paid` → retour **idempotent** sans doublon. Facture `cancelled`/`refunded` → rejet `409 Conflict`. Somme incohérente → rejet `400 Bad Request`. |

*Tableau 4.1 — Description textuelle : Encaissement caisse multi-moyens*

### 4.1.3 Préparation réglementaire allemande (`lib/compliance/de-fiscal-readiness.ts`)
Conformément à l'éthique d'ingénieur, notre logiciel distingue clairement :
- **Ce qui est couvert** : TVA 19 %/7 % exacte, caisse multi-moyens, crédits clients (`lib/credit/process-credit.ts`), sorties espèces/avances, clôture Z interne, audit SHA-256 et minimisation RGPD/DSGVO.
- **Ce qui exige une intégration externe avant usage fiscal officiel en Allemagne** : une **TSE certifiée BSI** (selon *KassenSichV*, § 146a AO — ex. Fiskaly Cloud TSE) et l'export normalisé **DSFinV-K**. Aucune fausse TSE n'est simulée (`tseSignature: null` explicite).

## 4.2 Sprint 4 : OCR IA Factures Fournisseurs, Stocks & Événements
- **OCR Factures Fournisseurs (`lib/supplier-invoices/extract.ts` & `match.ts`)** : extraction JSON structurée (`supplier_name`, `invoice_number`, lignes quantités/prix/TVA, `extraction_confidence ∈ [0,1]`) suivie d'un matching automatique avec `ingredients` et validation humaine sur `/admin/supplier-invoices`.
- **Événements publics & privés (`/admin/events/*`, `/events/*`)** : billetterie avec scan QR (`/admin/events/[id]/scan`), liste d'attente (`/waiting-list`), libération de siège, devis privés (`/quotes`), check-lists de préparation et cron rappels.

> **[EMPLACEMENT FIGURES 4.1 & 4.2 — Interface Caisse/Crédits & OCR Factures Fournisseurs]**  
> *Captures à intégrer* : `/caisse` (encaissement fractionné + synthèse session) et `/admin/supplier-invoices` (résultat d'extraction OCR). *(Masquer noms/coordonnées réels.)*

## 4.3 Conclusion
La Release 2 fiabilise l'ensemble des flux monétaires et d'approvisionnement (`test:tax` 3/3, `test:invoice-remaining` 5/5, `test:financial` 6/6). Ces données propres et tracées alimentent désormais le cœur **Business Intelligence & IA** de la Release 3.

---

# CHAPITRE 5 : RELEASE 3 — BUSINESS INTELLIGENCE, DATAOPS, MLOPS ET IA MULTI-AGENTS (SPRINTS 5 & 6)

## Introduction
Ce chapitre représente le **cœur scientifique de la spécialité Business Intelligence**. Il démontre la transformation bout en bout des données ERP transactionnelles en indicateurs décisionnels interactifs (*BI Studio*), gouvernés (*DataOps*), prédictifs (*MLOps*) et conversationnels sécurisés (*AgentOps*).

## 5.1 Sprint 5 : BI Studio Interactif & Pipeline DataOps

### 5.1.1 Backlog du Sprint 5
| ID | Module | ID US | User Story |
|---|---|---|---|
| **S5.1** | BI Studio & BCG | `US6.1` | Explorer dynamiquement 5 KPI × 8 dimensions × 10 types de graphiques avec recommandation visuelle automatique, matrice BCG et narratif NLG |
| **S5.2** | DataOps & Lignage | `US6.2` | Tracer le lignage (14 nœuds), évaluer la qualité 4D, vérifier l'intégrité référentielle et réconcilier commandes/paiements avec détection de dérive cumulée |

*Tableau 5.1 — Backlog du Sprint 5*

### 5.1.2 Moteur BI Studio (`lib/bi/bi-engine.ts`) & Matrice BCG
Exposé via `GET /api/admin/bi` (`requireRoles(["ADMIN", "STAFF"])`), le moteur collecte 8 tables ERP (`orders`, `order_items`, `payments`, `products`, `categories`, `reservations`, `reviews`, `expenses`) et fournit :
- **5 KPI** (CA TTC, commandes, panier moyen avec garde division par zéro, marge/dépenses, volumes) croisés sur **8 dimensions** (jour, heure, jour de semaine, catégorie, produit, canal, mode de paiement, statut) et **10 visualisations** guidées par `recommendChartType()`.
- **Matrice BCG *Menu Engineering* (`classifyMenuEngineering`)** : classe chaque plat en *Stars*, *Plowhorses*, *Puzzles* ou *Dogs* selon popularité × contribution financière, complétée par des recommandations narratives automatiques (**NLG**).

### 5.1.3 Gouvernance DataOps & Réconciliation Anti-Masquage (`lib/dataops/lineage.ts` v2.1)
```mermaid
flowchart LR
  ERP["8 Tables ERP (orders, order_items, payments, products, categories, reservations, reviews, audit_logs)"] --> DEDUP["Déduplication idempotente"]
  DEDUP --> CLEAN["Nettoyage schémas & montants >= 0"]
  CLEAN --> FK["Intégrité référentielle FK"]
  FK --> REC["Réconciliation ±0,02 € + Plafond Dérive Cumulée"]
  REC --> OUT["BI Studio · Feature Store 4D · MLOps Forecast · Multi-Agents"]
```
*Figure 5.1 — Pipeline DataOps et lignage des données (14 nœuds, 13 arcs)*

- **Garde-fou anti-masquage** : la tolérance unitaire `±0,02 €` (arrondis TVA/split) est doublée d'un plafond sur la dérive cumulée $|\sum \Delta_i| > \max(0{,}50\;\text{€},\; 0{,}005 \times N)$, empêchant toute fuite financière systématique (`test:dataops` **7/7 PASS**, V8 **96,60 %**, rapport archivé `docs/reports/dataops-execution-report.json`).

> **[EMPLACEMENT FIGURES 5.2 & 5.3 — BI Studio (BCG/NLG) & Console Ops Hub DataOps]**  
> *Captures à intégrer* : `/admin/bi` et `/admin/ops-hub` en session `ADMIN`.

## 5.2 Sprint 6 : MLOps Prévision des Ventes v2.1 & Multi-Agents / AgentOps v2.2

### 5.2.1 Modèle ML Seasonal OLS Ridge v2.1 (`lib/ml/sales-forecast-model.ts`)
Contrairement à une simple moyenne mobile ou génération aléatoire, le module `/api/ai/forecast` (`requireRoles(["ADMIN", "STAFF"])`) et son interface `/admin/ai/forecast` implémentent un pipeline ML complet :
- **Formulation** : tendance linéaire Ridge OLS ($\lambda = 2{,}0$) combinée à des facteurs saisonniers hebdomadaires régularisés ($p = 0{,}5$) :
  $$\hat{y}_t = \max\left(0,\; (\hat{\beta}_0 + \hat{\beta}_1 t)\cdot \hat{s}_{d(t)}\right), \qquad \text{IC}_{90\%}(h) = \hat{y}_t \pm 1{,}645\,\sigma_{\text{res}}(1 + 0{,}02 h)$$
- **Protocole anti-fuite strict** : **split chronologique 3-way** (`58 j Train` → `14 j Validation` réservée à la sélection Champion/Rollback → `18 j Test isolé` jamais vu avant l'évaluation finale, `leakageCheckPassed = true`) + **validation temporelle glissante (Rolling-Origin CV sur 4 plis × 7 j)**.
- **Transparence scientifique sur les données** : l'origine est explicitement typée (`synthetic_benchmark_90d` localement suite au `NXDOMAIN` de la base Supabase distante ; bascule automatique vers `live_supabase_orders` dès ≥ 28 jours réels).

| Phase d'évaluation (`synthetic_benchmark_90d`) | Seasonal OLS Ridge v2.1 | Baseline Naive (J-7) | Gain OLS |
|---|---:|---:|---:|
| **Validation (14 j — Sélection Champion)** | MAE **42,90 €** · WAPE **3,58 %** | MAE 73,39 € · WAPE 6,13 % | **-41,55 % MAE** |
| **Test Isolé (18 j — Évaluation finale)** | MAE **43,61 €** · RMSE **50,70 €** · WAPE **3,42 %** | MAE 85,79 € · RMSE 98,42 € · WAPE 6,72 % | **-49,17 % MAE** |
| **Rolling-Origin CV (Moy. 4 plis × 7 j)** | MAE **57,71 €** · RMSE **62,93 €** · WAPE **4,81 %** | MAE 74,61 € · RMSE 87,30 € · WAPE 6,10 % | **-22,65 % MAE** |

*Tableau 5.2 — Évaluation comparative MLOps (Modèle Champion vs Baseline)*

- **Persistance & MLflow** : artefacts sauvegardés dans `data/ml-artifacts/sales-forecast-latest.json` + export JSON standard **compatible MLflow (`mlflow-run-export-v1`)** via `lib/mlops/mlflow-compatible.ts`, évitant un serveur Python dédié en production (`test:mlops` **5/5 PASS**, V8 **99,49 %**).

### 5.2.2 Système Multi-Agents IA & AgentOps v2.2 (`lib/ai/agentops.ts`)
```mermaid
sequenceDiagram
  actor User as Utilisateur (Client / Admin)
  participant API as POST /api/chatbot
  participant Guard as AgentOps (guardAgentInput + AGENT_TOOL_REGISTRY)
  participant RAG as Mémoire pgvector + sanitizeUntrustedContextData
  participant LLM as LLM OpenAI / Fallback Règles
  participant Out as validateAgentOutput + agent_executions

  User->>API: Message utilisateur
  API->>API: Si role=admin -> requireAdmin()
  API->>Guard: Vérification prompt injection / SQL / secrets / RBAC outil read_only
  alt Requête malveillante ou non autorisée
    Guard-->>API: Blocked -> logAgentExecution(status="blocked")
    API-->>User: Refus sécurisé (intent: guardrail_blocked)
  else Requête autorisée
    API->>RAG: Charge contexte & encapsule <untrusted_data>
    API->>LLM: Prompt versionné v2.2.0 + contexte assaini
    LLM-->>Out: Réponse générée
    Out->>Out: Masquage secrets/JWT + journalisation latence
    Out-->>User: Réponse validée + promptVersion
  end
```
*Figure 5.4 — Diagramme de séquence objet : Sécurisation AgentOps des requêtes IA*

- **Résultats mesurés (`test:agentops` 6/6 PASS, V8 97,67 %)** : **12/12** scénarios directs validés, neutralisation d'une **prompt injection indirecte** dans un avis client, RBAC outils `read_only` (9/9 assertions), orchestration bout en bout DataOps → Feature Store → MLOps → Multi-Agents vérifiée en `50–105 ms`.

> **[EMPLACEMENT FIGURES 5.5 & 5.6 — Dashboard MLOps `/admin/ai/forecast` & Coordinateur Multi-Agents]**  
> *Captures à intégrer* : `/admin/ai/forecast` (badge `dataOrigin`, Test MAE/WAPE, tableau Rolling CV 4 plis, Drift) et `/admin/ai/coordinator`.

## 5.3 Conclusion
La Release 3 concrétise la promesse de la spécialité BI : des données ERP réconciliées alimentent directement l'analyse interactive, la prévision validée scientifiquement et des agents IA gouvernés.

---

# CHAPITRE 6 : RELEASE 4 — MICROSERVICES, DEVSECOPS, DEVOPS CI/CD ET ASSURANCE QUALITÉ

## Introduction
Ce dernier chapitre technique démontre la maturité industrielle de la plateforme : résilience des 5 microservices, durcissement OWASP/DevSecOps Avant/Après, chaîne CI/CD et campagne de validation complète.

## 6.1 Microservices Fastify, RabbitMQ & Preuve d'Isolation de Panne
Les 5 services (`api-gateway:4000`, `auth-service:4001`, `menu-service:4002`, `order-service:4003`, `reservation-service:4004`) compilent avec **0 erreur TypeScript** (`tsc`) et intègrent allowlist SQL (`menu-service`), anti-IDOR `verifyBearer` (`auth-service`) et **RabbitMQ** persistant (`jannat.orders` + **DLQ `order.events.dlq`**). Le test live `npm.cmd run test:microservices:fault` tue brutalement `reservation-service` et prouve que `api-gateway` renvoie `503 UPSTREAM_UNAVAILABLE` tout en maintenant `auth-service` opérationnel (**PASS en 2,43 s**).

## 6.2 Audit de Sécurité OWASP & Supply Chain (Avant / Après)

| Indicateur sécurité | Avant clôture (`next@16.2.6`) | Après clôture (`next@16.4.6`) |
|---|---:|---:|
| Vulnérabilités `npm audit --omit=dev` **Critical** | **1** (`next < 16.2.11`) | **0 (-100 %)** |
| Vulnérabilités `npm audit --omit=dev` **High** | **14** | **0 (-100 %)** |
| Vulnérabilités `npm audit --omit=dev` **Moderate** | **5** | **4** *(chaîne transitive `google-gax`)* |
| En-têtes HTTP (`next.config.mjs`) | 4 en-têtes | **6 en-têtes** (+ `HSTS` & `Content-Security-Policy`) |
| Supply Chain | Aucun SBOM | **SBOM CycloneDX 1.5 (`435` composants)** + **Dependabot** |
| Hardening API | Stripe sans rate-limit/idempotence, MIME seul sur uploads | **Stripe EUR + rate-limit + `Idempotency-Key`**, **Magic bytes uploads**, **Audit SHA-256** |

*Tableau 6.1 — Bilan comparatif DevSecOps Avant / Après*

## 6.3 DevOps CI/CD & Campagne Complète de Validation

`Jenkinsfile` (8 stages) et `.github/workflows/ci-cd.yml` (3 jobs) unifient les portes qualité. *(Transparence : `jenkins`, `docker`, `k6` et `eslint` étant absents du poste Windows local, seuls les stages applicatifs 1 à 7 ont été exécutés localement ; le stage `docker compose config` est prêt pour GitHub Actions/Docker.)*

| Campagne de validation | Résultat réel mesuré (`Next.js 16.4.6`) | Statut |
|---|---|---|
| **Typage & Build Production** | `tsc --noEmit` **0 erreur** · `next build` **202/202 routes** (11,2 s) · 5/5 microservices `tsc` | **PASS** |
| **Suite automatisée (`test:all`)** | **76 / 76 tests PASS (100 %)** (DevSecOps 5, Finance 6, Tax 3, Invoice 5, Ticket 7, RBAC 15, Menu/i18n 7, BI 5, Ops 4, DataOps 7, MLOps 5, AgentOps 6, Fault-Isolation 1) | **PASS** |
| **Couverture de code V8 réelle** *(9 modules cœur)* | **97,56 % lignes · 68,15 % branches · 100,00 % fonctions** (`tax` 100 %, `ml` 99,49 %, `agentops` 97,67 %, `bi` 97,27 %, `lineage` 96,60 %, `hardening` 96,59 %) | **PASS** |
| **Playwright E2E (5 profils dont WebKit 26.4)** | **96 / 100 PASS** (20/20 Chromium, 20/20 Mobile Chrome, 56/60 WebKit — 4 notifications d'annulation `fetch` de fond sur `reload()`) | **PARTIAL** |
| **Charge locale contrôlée (`127.0.0.1:3000`)** | **10 461 requêtes (10/50/100 VU) · 0 % erreur** (p95 `/menu` = 54,8 ms à 10 VU ; API Gateway jusqu'à 1 218 req/s) | **PASS** |

*Tableau 6.2 — Synthèse des preuves expérimentales de qualité logicielle*

> **[EMPLACEMENT FIGURES 6.1 & 6.2 — Preuves V8 Coverage, `npm audit`, Fault-Isolation & Charge Locale]**  
> *Captures à intégrer* : sorties terminal de `npm audit --omit=dev`, `node --experimental-test-coverage --test ...`, `test:microservices:fault` et `load-test.mjs`.

## 6.4 Conclusion
Cette Release apporte des preuves quantitatives solides de sécurité, résilience et performance alignées sur ISO/IEC 25010, tout en documentant honnêtement les quelques prérequis externes restants.

---

# CONCLUSION GÉNÉRALE ET PERSPECTIVES

Ce Projet de Fin d'Études, mené à partir d'une immersion réelle au restaurant **Jannat Bloudan** à Erfurt (Allemagne), a permis de concevoir, développer et valider un **système d'information intégré de bout en bout** unifiant l'exploitation multi-canaux (108 pages, 167 routes API, 114 tables PostgreSQL, 4 langues + RTL), l'ingénierie financière en centimes exacts, le pilotage **Business Intelligence** (*BI Studio* + BCG + NLG), la gouvernance **DataOps**, la prévision **MLOps** (*Seasonal OLS v2.1* validé par split 3-way et Rolling-Origin CV), l'orchestration **Multi-Agents / AgentOps**, 5 microservices résilients et un socle **DevSecOps** (`0 Critical / 0 High`, SBOM CycloneDX, 76/76 tests, couverture V8 **97,56 %**).

### Limites assumées et perspectives
Avec la rigueur attendue d'une future ingénieure, plusieurs perspectives structurées se dégagent :
- **À court terme** : reconnecter la référence projet Supabase active dans `.env.local` (résolution du `NXDOMAIN` local) pour exécuter DataOps/MLOps sur les commandes historiques réelles et tester une restauration backup en staging ; généraliser le garde serveur `requireRoles()` aux ~19 routes secondaires `/api/ai/*` ; exécuter le pipeline sur serveur Jenkins/Docker.
- **À moyen terme (exploitation fiscale allemande)** : coupler le module `/caisse` à une **TSE certifiée BSI** (*KassenSichV*, ex. Fiskaly) avec export normalisé **DSFinV-K** et archivage **GoBD 10 ans** validé par un *Steuerberater*.
- **À long terme** : enrichir le modèle prédictif MLOps par des variables exogènes (météo d'Erfurt, jours fériés de Thuringe, événements locaux) et étendre la plateforme au mode multi-établissements.

---

# BIBLIOGRAPHIE

- **[1]** Kasavana, M. L., & Smith, D. I. *Menu Engineering: A Practical Guide to Menu Analysis*. Hospitality Publications. *(Référence fondatrice de la matrice BCG appliquée à la restauration — édition à vérifier)*
- **[2]** International Organization for Standardization (ISO). *ISO/IEC 25010 — Systems and software engineering — Systems and software Quality Requirements and Evaluation (SQuaRE) — Product quality model*, 2011 / 2023. Disponible sur : https://www.iso.org/standard/78176.html
- **[3]** OWASP Foundation. *OWASP Top 10:2021 — The Ten Most Critical Web Application Security Risks*. https://owasp.org/Top10/
- **[4]** OWASP Foundation. *OWASP API Security Top 10 (2023)*. https://owasp.org/API-Security/
- **[5]** OWASP Foundation. *OWASP Top 10 for Large Language Model Applications & Generative AI Security*, 2025. https://genai.owasp.org/
- **[6]** OWASP CycloneDX. *CycloneDX Software Bill of Materials (SBOM) Specification v1.5*. https://cyclonedx.org/
- **[7]** W3C. *Web Content Accessibility Guidelines (WCAG) 2.2*, 2023. https://www.w3.org/TR/WCAG22/
- **[8]** Hyndman, R. J., & Athanasopoulos, G. *Forecasting: Principles and Practice* (3rd ed.). OTexts, 2021. https://otexts.com/fpp3/
- **[9]** Newman, S. *Building Microservices: Designing Fine-Grained Systems* (2nd ed.). O'Reilly Media, 2021.
- **[10]** Bundesministerium der Finanzen (BMF) / BSI. *UStG § 12, AO § 146a, KassenSichV, GoBD & DSFinV-K* — Cadre fiscal des caisses électroniques en Allemagne.
- **[11]** Union Européenne. *Règlement (UE) 2016/679 (RGPD / DSGVO)* relatif à la protection des données personnelles. EUR-Lex.
- **[12]** Vercel Inc. *Next.js 16 Documentation (App Router & Turbopack)*. https://nextjs.org/docs
- **[13]** Meta Platforms Inc. *React 19 Documentation*. https://react.dev
- **[14]** Microsoft. *TypeScript Documentation*. https://www.typescriptlang.org/docs/
- **[15]** PostgreSQL Global Development Group. *PostgreSQL Documentation (ACID, Triggers, PL/pgSQL, RLS)*. https://www.postgresql.org/docs/
- **[16]** Supabase Inc. *Supabase Documentation (Auth, RLS, Realtime, Storage & pgvector)*. https://supabase.com/docs
- **[17]** Fastify. *Fastify Web Framework Documentation*. https://fastify.dev/docs/latest/
- **[18]** Broadcom / RabbitMQ. *RabbitMQ Documentation (Topic Exchanges & Dead Letter Queues)*. https://www.rabbitmq.com/docs
- **[19]** Microsoft. *Playwright Cross-Browser Testing Documentation*. https://playwright.dev/docs/intro
- **[20]** Stripe Inc. & OpenAI. *Stripe PaymentIntents / Idempotency API* (https://docs.stripe.com/api) & *OpenAI API Reference* (https://platform.openai.com/docs).
