# 10 — Spécifications UML, Sources Mermaid et Checklist Complète des Captures

Tous les diagrammes ci-dessous sont générés directement à partir des entités, routes, états et services vérifiés dans le dépôt. *(Les diagrammes AS-IS et de déploiement organisationnel restent à valider par l'étudiante selon la réalité terrain.)*

---

## 1. Diagramme de Cas d'Utilisation Global (UML — Mermaid)

```mermaid
flowchart LR
  CLI(["Client"])
  SRV(["Serveur"])
  KDS(["Cuisine / Bar / Chicha"])
  CAI(["Caissier"])
  DRV(["Livreur"])
  ADM(["Admin / Direction"])

  UC1["Consulter Menu 4 langues & Commander QR / Livraison"]
  UC2["Réserver Table / Événement & Interagir Chatbot IA"]
  UC3["Prendre Commande Salle / Walk-in & Gérer Tables"]
  UC4["Préparer, Accepter, Refuser & Imprimer Tickets Bilingues"]
  UC5["Encaisser Split / Stripe, Crédits, Sorties & Clôture"]
  UC6["Livrer & Partager Position GPS"]
  UC7["Administrer Catalogue, Stocks, OCR Fournisseurs & RBAC"]
  UC8["Piloter BI Studio, DataOps, MLOps Forecast & Copilote IA"]

  CLI --> UC1 & UC2
  SRV --> UC3
  KDS --> UC4
  CAI --> UC5
  DRV --> UC6
  ADM --> UC7 & UC8 & UC5
```

---

## 2. Diagramme de Classes du Noyau Métier & Décisionnel

```mermaid
classDiagram
  class Product {
    +uuid id
    +string name
    +decimal price
    +int stock_quantity
    +boolean is_available
    +string station
  }
  class Order {
    +uuid id
    +string channel
    +string status
    +decimal total
    +timestamp created_at
  }
  class OrderItem {
    +uuid id
    +int quantity
    +decimal unit_price
    +string station_status
  }
  class Invoice {
    +uuid id
    +decimal subtotal_ht
    +decimal tva_amount
    +decimal discount_amount
    +decimal total
    +string status
    +jsonb payment_split
  }
  class Payment {
    +uuid id
    +decimal amount
    +string currency
    +string method
    +string status
  }
  class SalesForecastArtifact {
    +string modelVersion
    +string selectedChampion
    +string dataOrigin
    +string datasetHash
  }
  Order "1" *-- "1..*" OrderItem : contient
  Product "1" <-- "0..*" OrderItem : référence
  Order "1" -- "0..1" Invoice : génère
  Invoice "1" *-- "0..*" Payment : règle
  Order ..> SalesForecastArtifact : alimente_serie_90j
```

---

## 3. Diagramme d'États-Transitions : Cycle de vie d'une Table & d'une Facture

```mermaid
stateDiagram-v2
  [*] --> Libre
  Libre --> Occupee : Scan QR / Ouverture Session (ensure_table_session)
  Occupee --> EnPreparation : Commande envoyée KDS
  EnPreparation --> Servie : Tous articles prêts
  Servie --> AdditionDemandee : /api/caisse/request-payment
  AdditionDemandee --> ANettoyer : Encaissement validé (transitionSessionToNeedsCleaning)
  ANettoyer --> Libre : /api/caisse/mark-table-cleaned
```

---

## 4. Diagramme de Déploiement (Hybride Vercel · Docker · Supabase)

```mermaid
flowchart TB
  subgraph ClientNode["Postes Utilisateurs (Smartphones QR · Tablettes Salle · Écrans KDS · PC Caisse/Admin)"]
    NAV["Navigateurs Chrome / Safari WebKit / Mobile"]
  end

  subgraph VercelNode["Plateforme Vercel (ou Conteneur Next.js Standalone)"]
    NEXT["Next.js 16.4.6 App Router (108 pages · 167 APIs)"]
  end

  subgraph DockerNode["Hôte Docker / Render (docker-compose.prod.yml)"]
    GW["api-gateway :4000"]
    MS["auth :4001 · menu :4002 · order :4003 · reservation :4004"]
    RMQ["RabbitMQ :5672 (jannat.orders + DLQ)"]
  end

  subgraph SupaNode["Supabase Cloud (UE eu-west-1)"]
    PG[("PostgreSQL + pgvector (114 tables · Pooler IPv4 :5432)")]
    STG[("Supabase Storage (menu-product-images)")]
  end

  NAV --> NEXT
  NEXT --> PG & STG
  NEXT -. "Mode microservices" .-> GW
  GW --> MS --> RMQ
  MS --> PG
```

---

## 5. Checklist Complète des 18 Captures d'Écran à Réaliser Manuellement

*(Aucune capture fabriquée — à réaliser par l'étudiante sur l'application locale ou déployée en masquant systématiquement clés API, `.env`, emails personnels et IBAN/cartes réels.)*

| Figure | Écran / Preuve | Commande / URL exacte | Éléments devant apparaître | À masquer |
|---|---|---|---|---|
| **Fig. 1.1** | Page d'accueil & Menu multilingue FR/AR RTL | `http://localhost:3000/menu` | Bascule FR → AR (`dir="rtl"`), recherche, catégories | Aucun |
| **Fig. 1.2** | Menu QR mobile (`375×812`) | `http://localhost:3000/table/1/menu` | Liste produits sans débordement horizontal, modal options, panier | Aucun |
| **Fig. 2.1** | Sync temps réel Catalogue Admin → QR | `/admin/menu/products` + `/table/1/menu` | Modification prix/stock reflétée sans rechargement | Email admin |
| **Fig. 3.1** | Écran KDS Cuisine/Bar/Chicha & Ticket bilingue | `/kitchen` + `/api/stations/print-ticket` | Lignes routées par station, boutons Accepter/Avancer, ticket FR/AR sans prix | Nom client réel |
| **Fig. 3.2** | Interface Caisse multi-moyens & Crédits | `/caisse` | Tables ouvertes, encaissement split, calcul TVA 19 %, clôture | Données clients |
| **Fig. 3.3** | OCR Factures Fournisseurs | `/admin/supplier-invoices` | Extraction JSON fournisseur, lignes HT/TVA/TTC, score confiance | Coordonnées fournisseur |
| **Fig. 4.1** | BI Studio Interactif & Matrice BCG | `/admin/bi` | Sélecteur KPI × Dimension × Graphique, quadrants Stars/Dogs, NLG | CA réel si confidentiel |
| **Fig. 4.2** | Console Ops Hub (DataOps · Feature Store · MLOps) | `/admin/ops-hub` | Score Qualité 4D, Feature Store, registre ML, santé services | Aucun |
| **Fig. 4.3** | Prévisions Ventes MLOps (`/admin/ai/forecast`) | `/admin/ai/forecast` | Badge `dataOrigin`, Champion/Rollback, Test MAE/WAPE, Rolling CV 4 plis, Drift | Aucun |
| **Fig. 4.4** | Coordinateur Multi-Agents & Copilote | `/admin/ai/coordinator` & `/admin/copilot` | Synthèse Stock/Finance/Anomalies et réponse copilote | Identifiants internes |
| **Fig. 5.1** | Suite AgentOps (Direct + Indirect + Outils RBAC) | `npm.cmd run test:agentops` | `6/6 PASS`, `12/12` scénarios directs, injection indirecte neutralisée | Aucun |
| **Fig. 5.2** | Audit DataOps & Réconciliation Cumulée | `npm.cmd run test:dataops` & `dataops:audit` | `7/7 PASS`, lignage 14 nœuds, `dataops-execution-report.json` | Aucun |
| **Fig. 6.1** | Audit Sécurité `npm audit` & DevSecOps | `$env:NODE_OPTIONS="--use-system-ca"; npm.cmd audit --omit=dev` | `0 critical`, `0 high`, 4 moderate `google-gax` ; `test:devsecops` 5/5 | Aucun |
| **Fig. 6.2** | SBOM CycloneDX 1.5 & Finance SHA-256 | `npm.cmd run security:sbom` & `test:financial` | `435` composants CycloneDX, `6/6 PASS` finance/magic-bytes/SHA-256 | Aucun |
| **Fig. 6.3** | Microservices Live Fault-Isolation & Swagger | `npm.cmd run test:microservices:fault` | Arrêt `reservation-service` → `503` isolé, `auth-service` sain | Aucun |
| **Fig. 7.1** | Couverture V8 réelle (`97,56 %`) & `next build` | `node --experimental-test-coverage --test ...` & `npm.cmd run build` | `75/75 PASS`, tableau V8 97,56 % lignes, `202/202` routes compilées | Aucun |
| **Fig. 7.2** | Playwright Multi-Navigateurs (WebKit inclus) | `npx.cmd playwright test e2e/api-security.spec.ts e2e/pfe-critical-workflows.spec.ts` | `96/100` (20/20 Chromium, 20/20 Mobile Chrome, WebKit 26.4) | Aucun |
| **Fig. 7.3** | Charge locale contrôlée (`10 461` req) & CI/CD | `load-test-next1646.json` + GitHub Actions / Jenkins UI | 10/50/100 VU `0 %` erreur + stages verts CI | Tokens/URLs privées |
