# Contexte professionnel, analyse AS-IS / TO-BE

## 1. Organisation et secteur (à compléter par l'étudiant)

### 1.1 Fait vérifiable dans le dépôt

- **Nom commercial** : Jannat Bloudan (orthographe code : `jannat-bloudan-pfe`, tables données `scripts/32-jannat-real-tables.sql`).
- **Localisation implicite** : contexte fiscal allemand (TVA 19 % / 7 %, conformité KassenSichV documentée) → **Erfurt / Allemagne** (confirmé dans les échanges étudiant, **pas** dans une charte juridique versionnée).
- **Type d'activité** : restauration avec cuisine syrienne/moyen-orientale, service à table, bar, chicha, livraison, événements privés (modules `events`, `shisha`, menu multilingue DE/FR/EN/AR).

### 1.2 Informations **fournies par l'étudiant** (à insérer au mémoire avec validation)

Les éléments suivants proviennent du prompt maître et **ne sont pas attesters par le code** :

- Immersion terrain, responsabilités opérationnelles et managerial.
- Sources historiques fragmentées (Excel, WhatsApp, documents papier).
- Difficultés de coordination, fiabilité des données, décision sans tableau de bord.
- Déploiement et retours d'usage réels.

**À compléter obligatoirement** : date d'ouverture, effectifs, CA, nombre de tables réel, outils AS-IS nominatifs, interviews, citations managers.

---

## 2. Acteurs métier (modèle TO-BE supporté par l'application)

| Acteur | Rôle applicatif (`lib/auth/roles.ts`) | Interfaces principales |
|--------|--------------------------------------|-------------------------|
| Direction / administrateur | `ADMIN` | `/admin`, BI, Ops Hub, finance, catalogue |
| Serveur | `SERVER` | `/server`, commandes table, menu staff |
| Cuisine | `KITCHEN` | `/kitchen/orders`, KDS |
| Bar | `BAR` | `/bar/orders` |
| Chicha | `SHISHA` | `/shisha/orders` |
| Caissier | `CASHIER` | `/caisse` |
| Livreur | `DELIVERY` | `/delivery/dashboard`, suivi GPS |
| Client | `CLIENT` | `/menu`, QR table, compte, réservations |

---

## 3. Analyse AS-IS (structure pour le mémoire)

> **Hypothèses** issues du cadrage projet — chaque item doit être **validé ou corrigé** par Yahmadi.

### 3.1 Processus opérationnels typiques (avant intégration numérique)

| Domaine | AS-IS (hypothèse documentaire) | Risques |
|---------|--------------------------------|--------|
| Prise de commande | Papier / messagerie / mémoire orale | Erreurs, pertes, délais |
| Transmission cuisine | Appels, tickets manuscrits | Goulets, confusion stations |
| Paiement | Caisse unique, formats hétérogènes | Rapprochement difficile |
| Stock / achats | Tableurs, intuition | Ruptures, surstock |
| Reporting | Export manuel, pas de KPIs temps réel | Décision tardive |
| Multilingue | DE + AR + FR en parallèle non synchronisé | Incohérence carte / client |

### 3.2 Système d'information AS-IS (hypothèse)

- Données **non centralisées** (Excel, WhatsApp, caisse partielle).
- Absence de **ligne de conduite unique** commande → facture → paiement.
- Pas de traçabilité fine (audit, annulations, remplacements article).

**Question étudiant** : décrire précisément les outils utilisés en 2024–2025 avant ce PFE.

---

## 4. Analyse TO-BE (implémentée dans le dépôt)

### 4.1 Vision cible

Un **ERP restaurant intégré** : canal unique PostgreSQL/Supabase, application Next.js, stations temps réel, caisse avec TVA allemande, couche BI, pipelines DataOps, prévision ventes MLOps, agents IA supervisés (AgentOps), option microservices pour résilience et séparation catalogue/commandes.

### 4.2 Processus TO-BE (traçabilité code)

```mermaid
flowchart TB
  subgraph Canal
    QR[QR / Table / Menu digital]
    SRV[Serveur / POS / Walk-in]
    DEL[Livraison]
  end
  subgraph Core[Next.js ERP]
    ORD[orders + order_items + options_snapshot]
    STA[Stations KITCHEN BAR SHISHA]
    INV[Facturation caisse + TVA]
    PAY[Paiements Stripe / caisse]
  end
  subgraph Decision
    BI[BI Studio]
    ML[Prévision ventes]
    OPS[Ops Hub DataOps MLOps]
    AI[Agents + RAG pgvector]
  end
  QR & SRV & DEL --> ORD
  ORD --> STA
  STA --> INV
  INV --> PAY
  ORD & PAY --> BI
  BI --> ML
  ORD --> OPS
  BI & OPS --> AI
```

### 4.3 Tableau comparatif (synthèse)

| Dimension | AS-IS (à valider) | TO-BE (vérifiable) |
|-----------|-------------------|---------------------|
| Commande | Manuelle / fragmentée | QR, serveur, POS, API `orders/*` |
| Stations | Non outillées | KDS + états article `stations/items/*` |
| Caisse | Partielle | Module `/api/caisse/*`, TVA `lib/tax/calculate-tax.ts` |
| Données | Silos | PostgreSQL + RLS + `audit_logs` |
| Décision | Retardée | `lib/bi/bi-engine.ts`, `/admin/bi` |
| Qualité données | Non mesurée | `lib/dataops/lineage.ts`, score 4D |
| IA | Absente | `/api/ai/*`, chatbot, coordinator |
| Intégration fiscale DE | Processus manuel | Panneau readiness **sans TSE** (`lib/compliance/de-fiscal-readiness.ts`) |

---

## 5. Spécifications pour diagrammes BPMN (à produire par l'étudiant)

| Diagramme | Contenu attendu | Sources code |
|-----------|-----------------|--------------|
| BPMN « Prise commande QR » | Scan table → panier → validation → RPC commande | `app/table/*`, `api/orders/qr` |
| BPMN « Cycle article station » | reçu → accepté → préparation → refus/remplacement | `api/stations/items/*` |
| BPMN « Encaissement table » | demande paiement → facture → Stripe/caisse → clôture | `api/caisse/*` |
| BPMN « Clôture caisse » | sorties, mouvements, rapport | `api/caisse/closing` |
| BPMN « Réservation / événement » | privé vs public, billets | `events/*`, `reservations` |

---

## 6. Questions ouvertes pour Yahmadi (chapitre contexte)

1. Historique chronologique : premières versions, mise en prod Vercel, incidents majeurs.
2. Volume métier : commandes/jour, pic week-end, part livraison vs salle.
3. Organisation équipe et répartition des rôles réels vs rôles applicatifs.
4. Contraintes juridiques allemandes rencontrées **avant** le projet (TSE, GoBD).
5. Liste des fichiers Excel/WhatsApp migrés ou abandonnés.
6. Retours utilisateurs staff (cuisine, caisse) — citations anonymisables.
7. Partenariats (Fiskaly, Stripe, Supabase) et contrats.
8. Orthographe officielle : Jannat vs Jannah (harmoniser mémoire et communication).