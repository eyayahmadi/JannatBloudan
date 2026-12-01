# Chapitre 1 — Contexte Métier, Étude de l'Existant (AS-IS) et Vision Cible (TO-BE)

## 1. Présentation de l'organisme d'accueil et du terrain métier

### 1.1 Identité vérifiée dans le dépôt (`lib/site-config.ts`)
- **Établissement** : **Jannat Bloudan** — *Restaurant syrien authentique* (`[CODE VÉRIFIÉ : lib/site-config.ts]`).
- **Localisation** : `Mainzer Str. 35, 99089 Erfurt, Thüringen, Deutschland`.
- **Amplitude horaire d'exploitation** : Lundi–Jeudi et Dimanche de `10:00` à `24:00` ; Vendredi et Samedi de `10:00` à `02:00` (soit 14 à 16 heures d'ouverture continue par jour, impliquant des pics de charge midi/soir/fin de semaine).
- **Canaux de service observés dans le SI** : service en salle (avec commande par QR Code à table et prise de commande serveur), vente au comptoir (*walk-in*), livraison à domicile avec suivi livreur, réservations de tables et organisation d'événements publics et privés.

### 1.2 Contexte professionnel d'immersion `[CONTEXTE ÉTUDIANTE]`
Le projet s'inscrit dans une démarche réelle de **transformation digitale** née d'une immersion prolongée au sein du restaurant en Allemagne, combinant :
- La compréhension quotidienne des opérations de salle, cuisine, bar, chicha, caisse et approvisionnement ;
- L'apprentissage des pratiques financières et comptables propres au contexte allemand (TVA différenciée 19 %/7 %, traçabilité de caisse, justificatifs fournisseurs) ;
- La prise de responsabilités opérationnelles et managériales ayant permis d'observer directement les frictions organisationnelles ;
- L'exploitation initiale de supports hétérogènes (**feuilles Excel, échanges WhatsApp et documents papier/PDF**) avant la construction progressive, le déploiement et l'amélioration continue d'un système d'information unifié.

> [!NOTE]
> **[À COMPLÉTER PAR L'ÉTUDIANTE]** : Ne pas oublier d'insérer dans la version finale l'historique exact du restaurant (année d'ouverture, capacité en couverts/tables réelles, effectif par poste, organigramme interne et dates clés de votre immersion). Ces éléments ne figurent pas dans le code source et ne sont pas inventés ici.

---

## 2. Cartographie des acteurs métier

L'analyse croisée du contexte métier et de la matrice de rôles implémentée dans [`lib/auth/roles.ts`](file:///c:/Users/MSI/Downloads/pfe-main/pfe-main/lib/auth/roles.ts) fait ressortir **8 profils d'acteurs** :

| Acteur | Rôle canonique (`lib/auth/roles.ts`) | Responsabilités opérationnelles & décisionnelles |
|---|---|---|
| **Client** *(sur place, web, livraison, événement)* | `CLIENT` | Consultation du menu multilingue (FR/EN/DE/AR), commande QR à table ou livraison, réservation de table, réservation d'événement, demande d'addition/assistance, suivi fidélité et interaction avec l'assistant IA |
| **Serveur** | `SERVER` / `STAFF` | Prise de commande en salle ou *walk-in*, gestion des sessions de table, réponse aux alertes clients, transfert/fusion de tables |
| **Caissier** | `CASHIER` | Encaissement multi-moyens (espèces, carte, en ligne, portefeuille, hospitalité), paiements fractionnés, gestion des crédits clients, sorties de caisse, avances employés, clôture journalière |
| **Préparateurs (Cuisine / Bar / Chicha)** | `KITCHEN` | Réception temps réel des lignes de commande routées par station, impression de tickets thermiques bilingues, acceptation/avancement/refus/remplacement, gestion de disponibilité station |
| **Livreur** | `DRIVER` | Prise en charge des commandes livraison, partage de position GPS temps réel, confirmation de livraison |
| **Manager opérationnel** | `MANAGER` | Supervision des opérations, planning, stocks, réapprovisionnements, analyse BI et alertes IA |
| **Administrateur / Direction** | `ADMIN` | Gouvernance globale du catalogue (source unique), tarification, promotions, finances/TVA, factures fournisseurs (OCR), gestion des utilisateurs/RBAC, journal d'audit, BI Studio, Ops Hub et Copilote IA |

---

## 3. Analyse de l'existant (AS-IS) vs Cible digitalisée (TO-BE)

*Avertissement méthodologique* : Les caractéristiques AS-IS ci-dessous reposent sur les informations fournies par l'étudiante (`[CONTEXTE ÉTUDIANTE]`) et sur les problèmes structurels auxquels répondent explicitement les modules du code (`[HYPOTHÈSE À CONFIRMER]`).

### 3.1 Limites structurelles de la situation initiale (AS-IS)
1. **Fragmentation de l'information** : coexistence de fichiers Excel isolés, de messages WhatsApp non structurés (commandes, achats urgents, plannings, réclamations) et de justificatifs papier.
2. **Absence de source unique du catalogue** : risque de divergence de prix, de rupture non signalée ou d'incohérence multilingue entre la carte physique, la salle et les commandes externes.
3. **Risques financiers et comptables** : ressaisies manuelles propices aux erreurs d'arrondi, suivi complexe des paiements partiels, des sorties de caisse, des avances employés et des clients à crédit, difficulté de rapprochement entre commandes et encaissements.
4. **Rupture de communication inter-postes** : coordination orale ou papier entre salle, cuisine, bar, chicha et caisse générant délais, oublis de suppléments/variantes ou retards lors des pics (vendredi/samedi jusqu'à 02h00).
5. **Déficit décisionnel (absence de BI)** : incapacité à calculer en temps réel la rentabilité par produit (Menu Engineering BCG), le panier moyen par canal, les anomalies de caisse ou les prévisions de chiffre d'affaires.

### 3.2 Tableau comparatif AS-IS vs TO-BE

| Dimension | Situation initiale (AS-IS) `[CONTEXTE / HYPOTHÈSE]` | Système cible implémenté (TO-BE) `[CODE VÉRIFIÉ]` |
|---|---|---|
| **Catalogue & Prix** | Supports papier/fichiers épars, mises à jour manuelles | Source unique PostgreSQL (`products`, `categories`), synchronisation temps réel (`no-store` + `BroadcastChannel`), 4 langues FR/EN/DE/AR + RTL |
| **Prise de commande** | Prise manuelle / orale / WhatsApp | Multi-canal unifié : Menu QR table (`/table/[id]/menu`), Serveur (`/server`), POS (`/pos`), Livraison (`/delivery`) |
| **Production (KDS)** | Bons papier ou transmission verbale | Routage automatique par station (`/kitchen`, `/bar`, `/shisha`), tickets bilingues sans prix, refus/remplacement tracés |
| **Encaissement & Caisse** | Calculs manuels, suivi Excel des sorties et crédits | Module `/caisse` complet : paiements fractionnés idempotents, TVA centimes exacts, crédits clients, sorties/avances tracées, clôture journalière |
| **Achats & Fournisseurs** | Factures papier saisies manuellement | OCR IA factures fournisseurs (`lib/supplier-invoices/extract.ts`), rapprochement stock et recommandations d'achats |
| **Pilotage BI & IA** | Aucune agrégation temps réel, décisions intuitives | BI Studio (`/admin/bi`, 5 KPI × 8 dim × 10 graphiques, BCG), DataOps lignage/réconciliation, MLOps prévision 3-way + Rolling CV, Multi-Agents IA |
| **Traçabilité & Sécurité** | Pas de journal d'audit structuré | RBAC 8 rôles, 70 politiques RLS, `audit_logs` + SHA-256 + `correlation_id`, DevSecOps `0 Critical / 0 High` |

---

## 4. Modélisation des processus métier (Diagrammes AS-IS, TO-BE & Flux)

### 4.1 Processus AS-IS (Situation fragmentée avant digitalisation)

```mermaid
flowchart LR
  C["Client en salle / WhatsApp"] --> S["Serveur / Gérant (papier / oral)"]
  S --> K["Cuisine / Bar / Chicha (tickets manuels)"]
  S --> CA["Caisse (calcul manuel)"]
  CA --> EX["Fichiers Excel & Factures papier"]
  EX -. "Compilation tardive & manuelle" .-> DIR["Direction (visibilité différée, pas de BI temps réel)"]
```

### 4.2 Processus TO-BE (BPMN simplifié — Commande QR/Serveur jusqu'à la décision BI)

```mermaid
flowchart TB
  subgraph LaneClient["Couloir Client"]
    A1["Scan QR Table / Accès Web 4 langues"] --> A2["Personnalisation variantes & suppléments"]
    A2 --> A3["Validation panier -> POST /api/orders/qr"]
  end

  subgraph LaneOps["Couloir Opérations (Salle · KDS · Caisse)"]
    A3 --> B1["Session table & routage auto par station"]
    B1 --> B2["Stations KDS : Cuisine / Bar / Chicha (Accept -> Ready)"]
    B2 --> B3["Service à table & Demande d'addition"]
    B3 --> B4["Caisse : Encaissement fractionné / Stripe + Audit SHA-256"]
  end

  subgraph LaneBI["Couloir DataOps · BI · MLOps · IA"]
    B4 --> C1["Persistance PostgreSQL / Supabase (114 tables)"]
    C1 --> C2["DataOps : Déduplication, Qualité 4D & Réconciliation ±0,02 €"]
    C2 --> C3["BI Studio (KPI, BCG) + MLOps Forecast + Multi-Agents IA"]
    C3 --> C4["Décisions managériales temps réel (Stock, Prix, Personnel)"]
  end
```

### 4.3 Diagramme d'interactions entre acteurs et flux d'information

```mermaid
sequenceDiagram
  actor Client
  actor Serveur
  actor KDS as Cuisine / Bar / Chicha
  actor Caissier
  actor Admin as Direction (BI / IA)
  participant SI as Plateforme Jannat Bloudan (Next.js + Microservices + PostgreSQL)

  Client->>SI: Scan QR Table & Commande (/api/orders/qr)
  SI-->>KDS: Diffusion temps réel par station + Ticket bilingue
  KDS->>SI: Acceptation & Avancement préparation (/api/stations/items/[id]/advance)
  SI-->>Serveur: Notification plats prêts
  Serveur->>Client: Service à table
  Client->>SI: Demande d'addition (/api/caisse/request-payment)
  Caissier->>SI: Encaissement multi-moyens (/api/caisse/payment)
  SI->>SI: Journalisation audit_logs (SHA-256) + Mise à jour stock
  Admin->>SI: Consultation BI Studio, Ops Hub, Forecast MLOps & Copilote IA
  SI-->>Admin: KPI réconciliés, Matrice BCG, Prévisions 7/14/30j & Alertes
```

---

## 5. Questions à compléter par l'étudiante pour enrichir le Chapitre 1

1. Quelle est la date exacte d'ouverture du restaurant Jannat Bloudan à Erfurt, son statut juridique et sa capacité exacte en tables/couverts (en lien avec les migrations `32-jannat-real-tables.sql` et `33-add-t41-n15.sql`) ?
2. Quel était l'effectif moyen par poste (serveurs, cuisiniers, bar/chicha, caisse, livreurs) durant votre immersion et quel était votre rôle précis (dates de début/fin, missions quotidiennes) ?
3. Pouvez-vous fournir 2 ou 3 exemples concrets et anonymisés de dysfonctionnements observés dans les anciens fichiers Excel/WhatsApp (ex. écarts de caisse, ruptures non communiquées, temps d'attente) ?
4. Quels retours qualitatifs réels avez-vous recueillis auprès du gérant, des serveurs et des clients après les premiers déploiements sur Vercel ?
