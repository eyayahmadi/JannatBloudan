# Analyse du diagramme de cas d'utilisation global (Figure 1.3)

Document d'accompagnement du rapport PFE — **Jannat Bloudan**, ERP & BI restaurant.  
Source diagramme : `use-case-global-fig-1.3.puml` (52 cas d'utilisation, 13 packages).

---

## 1. Objectif et périmètre

La Figure 1.3 présente une **vue d'ensemble métier** du système d'information intégré : qui interagit avec la plateforme (acteurs humains et services externes), quels grands comportements sont offerts (cas d'utilisation), et comment ils se regroupent en **modules cohérents** (packages PlantUML).

Elle ne remplace pas les diagrammes détaillés (`UML-UC-02` parcours client, `UML-DSO-*` scénarios techniques). Volontairement **absents** du global : persistance RPC inter-services, webhooks détaillés, files RabbitMQ — réservés aux diagrammes de séquence et au chapitre architecture.

---

## 2. Frontière du système

Le rectangle **« Jannat Bloudan — ERP & BI »** matérialise le système étudié : application Next.js (BFF + UI), règles métier `lib/`, APIs `app/api/**`, option microservices Docker, et la couche décisionnelle (BI, DataOps, MLOps, IA encadrée).  

**Hors frontière** (acteurs `<<external>>`) : Stripe (paiements carte EUR), OpenAI (chatbot, copilot, extraction facture), DeepL / Google Translate (assistance à la traduction catalogue côté administration).

L'infrastructure Supabase (PostgreSQL, Auth, Storage) est traitée comme **plateforme d'hébergement** dans l'architecture physique ; seule l'**authentification** apparaît comme cas visible pour les utilisateurs.

---

## 3. Identification des acteurs

### 3.1 Acteurs humains — public

| Acteur | Rôle | Justification projet |
|--------|------|----------------------|
| **Visiteur non authentifié** | Découverte sans compte | Menu public, QR invité, événements, inscription/connexion |
| **Client (CLIENT)** | Usager authentifié | Compte, commandes, livraison, réservations, Stripe en ligne, chatbot |

### 3.2 Personnel opérationnel (généralisation UML)

L'acteur abstrait **Personnel opérationnel** regroupe les rôles terrain **SERVER**, stations **KITCHEN / BAR / SHISHA**, **CASHIER** et **DELIVERY**. Ils partagent la nécessité de **s'authentifier** avant d'accéder aux écrans métier.

Le choix du libellé « opérationnel » évite la contradiction sémantique avec **ADMIN** : l'administrateur appartient bien au **personnel interne** de l'établissement (`INTERNAL_ROLES` dans `lib/auth/roles.ts`), mais n'est **pas** une spécialisation du personnel de salle/caisse/cuisine.

### 3.3 Administrateur (ADMIN)

Acteur **distinct** : gouvernance (catalogue, RBAC, audit, finance, stocks, BI, DataOps, MLOps, copilot). Il est relié à **S'authentifier** comme tout rôle interne sensible.

### 3.4 Huit rôles canoniques (traçabilité code)

`ADMIN`, `SERVER`, `KITCHEN`, `BAR`, `SHISHA`, `CASHIER`, `DELIVERY`, `CLIENT` — plus visiteur anonyme. Le diagramme **factorise** les trois stations KDS en un seul acteur **Station KDS** pour la lisibilité d'une page ; le détail par rôle reste dans `02-ACTEURS-ET-RBAC.md` et les maquettes KDS.

### 3.5 Acteurs systèmes externes

| Acteur externe | Cas reliés | Rôle dans le projet |
|----------------|------------|---------------------|
| **Stripe** | Paiement en ligne (Stripe) | Livraison, billetterie événements, vérification paiement caisse (`/api/payments/stripe`) |
| **OpenAI** | Chatbot, Copilot, OCR facture | Assistants encadrés (`agentops`) et extraction fournisseur |
| **DeepL / Google** | Administrer le catalogue | Traduction assistée à la création/édition des libellés (F02) ; affichage client via `menu-i18n` |

La traduction n'est **pas** associée directement à « Consulter le menu » : le multilingue côté client consomme des libellés déjà gérés (et éventuellement enrichis) au catalogue admin.

---

## 4. Organisation modulaire — les 13 packages

Chaque package regroupe des cas d'utilisation homogènes ; la couleur pastel facilite la lecture sur une page paysage.

| # | Package | Nb cas | Rôle dans la chaîne de valeur |
|---|---------|--------|-------------------------------|
| 1 | Authentification et comptes | 3 | Porte d'entrée RBAC |
| 2 | Catalogue et parcours client | 2 | Vitrine omnicanale |
| 3 | Commandes et gestion des tables | 5 | QR, salle, POS, validation |
| 4 | Production KDS | 4 | Cuisine / bar / chicha |
| 5 | Caisse et gestion financière | 9 | Encaissement, TVA allemande, clôture |
| 6 | Livraison | 4 | Commande, suivi, GPS livreur |
| 7 | Réservations et événements | 4 | Tables et billetterie |
| 8 | Administration du restaurant | 5 | Back-office quotidien |
| 9 | Stocks et achats | 5 | STO, fournisseurs, réappro, OCR |
| 10 | Business Intelligence | 3 | KPI, BI Studio, menu engineering |
| 11 | DataOps | 3 | Qualité, lignage, réconciliation |
| 12 | MLOps | 3 | Prévision, métriques, dérive |
| 13 | IA encadrée | 2 | Chatbot client, copilot admin |

**Total : 52 cas d'utilisation.**

Cette structuration recoupe les **18 modules fonctionnels** de l'inventaire (`01-INVENTAIRE-FONCTIONNEL-COMPLET.md`) en regroupant certains blocs transverses (DataOps/MLOps séparés de BI pour coller au récit Release 3 du rapport).

---

## 5. Relations entre cas d'utilisation

### 5.1 Associations acteur ↔ cas

Représentées par un **trait continu sans flèche** (notation demandée pour le rapport : communication, sans imposer un sens de déclenchement sur le papier).

### 5.2 Relations `<<include>>` (obligatoires)

| Cas de base | Inclus | Justification métier / technique |
|-------------|--------|----------------------------------|
| Commander (QR, salle, POS, livraison) | Vérifier prix et disponibilités | Validation catalogue, variantes, stock disponible avant acceptation (`validate-items`, règles RM-CAT) |
| Encaisser une commande | Calculer la TVA (TTC) | Conformité UStG § 12 — arithmétique TTC intégrée à chaque encaissement |

### 5.3 Relations `<<extend>>` (optionnelles)

| Extension | Cas étendu | Condition |
|-----------|------------|-----------|
| Fractionner le paiement | Encaisser | Paiement échelonné / split — non systématique |
| Paiement en ligne (Stripe) | Encaisser | Alternative au règlement comptant (ex. vérification en caisse) |
| Paiement en ligne (Stripe) | Participer à un événement | Billetterie payante — dépend du type d'événement |
| Extraction OCR facture | Importer facture fournisseur | Déclenchée à l'**upload** fichier ; saisie **manuelle** possible sans OCR (`supplier-invoices` POST vs upload) |

**Note Stripe — client :** le client est associé au cas « Paiement en ligne (Stripe) » (livraison, événements). L'**extend** vers « Encaisser » modélise le parcours **caisse** lorsque l'encaissement passe par Stripe ; les deux vues (acteur client vs variante d'encaissement) sont complémentaires au niveau global.

---

## 6. Couverture fonctionnelle et limites volontaires

**Points forts couverts (évaluation indicative ~9,5/10 sur la couverture)**  
Omnicanal (QR, salle, POS, livraison), KDS multistations, caisse/TVA, crédits clients, événements, stocks + réappro intelligente, OCR fournisseurs, BI/DataOps/MLOps, IA encadrée, journal d'audit.

**Ce que le diagramme global ne montre pas** (détail ailleurs)  
- Matrice RBAC route par route (`preuves/rbac-matrix-api.md`)  
- Gateway JWT et microservices optionnels  
- Tests E2E, AgentOps, DevSecOps  
- Généralisation Visiteur → Client (le client **est** un usager authentifié ; les liens distincts reflètent les droits réels)

---

## 7. Lecture par acteur (synthèse pour le jury)

**Visiteur** — Découverte : menu, promotions, QR sans compte obligatoire, événements publics, création de compte.

**Client** — Parcours complet self-service : compte, commandes multicanal, livraison + suivi, réservations, participation événements (dont paiement Stripe si billetterie), assistance chatbot.

**Serveur** — Prise de commande salle, POS, sessions de tables.

**Station KDS** — File d'attente, préparation, refus/remplacement article, impression ticket FR/AR (sans prix — RM-OPS-05).

**Caissier** — POS, encaissement, split, crédits, mouvements et clôture caisse.

**Livreur** — Traitement tournées et partage GPS.

**Administrateur** — Pilotage transversal : catalogue (dont chaîne multilingue assistée), utilisateurs, QR admin, promotions, événements, audit, finance, stocks/fournisseurs/OCR, décisionnel (BI, DataOps, MLOps), copilot.

**Services externes** — Exécution des appels API sécurisés côté serveur (clés hors dépôt, conformité RM-SEC).

---

## 8. Insertion dans le rapport (après la figure)

Texte type pour le chapitre Conception (à adapter au style LaTeX ESPRIT) :

> *La Figure 1.3 synthétise l'ensemble des interactions entre les huit rôles métiers, le public (visiteur/client) et trois familles de services externes. Les treize packages matérialisent la modularité retenue pour le développement incrémental (Releases 1 à 3). Les relations `<<include>>` formalisent les contrôles obligatoires (validation commande, TVA) ; les `<<extend>>` marquent les variantes optionnelles (paiement fractionné, Stripe, OCR à l'import fichier). Cette vue constitue la carte de lecture des spécifications détaillées (Tableau de traçabilité §18 et cas d'utilisation nominaux §06).*

---

## 9. Rendu et lisibilité

Voir `FIGURE-1.3-LECTURE.md` : export SVG, page A4 **paysage**, `scale max 1500 width`. Si la figure déborde après ajout des acteurs externes, réduire à `1400` ou légèrement la taille de police.

---

*Dernière révision alignée sur le dépôt Jannat Bloudan — rôles `lib/auth/roles.ts`, BF `BESOINS-FONCTIONNELS-ET-NON-FONCTIONNELS.md`.*