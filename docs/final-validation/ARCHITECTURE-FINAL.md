# Architecture Finale du Système d'Information — Jannat Bloudan

Ce document synthétise l'architecture logicielle, microservices, DevOps, DataOps, MLOps, Multi-Agents, Observabilité et Sécurité du système **Jannat Bloudan**, illustrée par huit diagrammes Mermaid vérifiés par rapport au code source réel.

---

## 1. Architecture applicative globale (ERP · POS · QR · BI · IA)

```mermaid
flowchart LR
  subgraph Channels["Canaux Utilisateurs (FR / EN / DE / AR + RTL)"]
    WEB["Site Public & Menu (/menu)"]
    QR["Menu QR Tables (/table/[id]/menu)"]
    STAFF["Portails Staff (POS / Serveur / KDS / Caisse)"]
    ADMIN["Portail Direction (/admin, /admin/bi, /admin/ops-hub)"]
  end

  subgraph Core["Next.js 16 App Router (202 Routes)"]
    API["API Routes Sécurisées (RBAC 8 rôles)"]
    BI["Moteur BI Studio (lib/bi/bi-engine.ts)"]
    OPS["DataOps · Feature Store · MLOps Hub"]
    ML["Moteur ML Prévision (lib/ml/sales-forecast-model.ts)"]
    AGT["AgentOps & Multi-Agents (/api/chatbot, /api/ai/coordinator)"]
  end

  subgraph Data["Persistance & Bus"]
    PG[("PostgreSQL / Supabase (ERP + RLS + audit_logs)")]
    VEC[("pgvector (client_memory_embeddings 1536d)")]
    RT["Sync Temps Réel (BroadcastChannel + no-store)"]
  end

  WEB & QR & STAFF & ADMIN --> API
  API --> BI & OPS & ML & AGT
  API --> PG
  AGT --> VEC
  API --> RT
```

---

## 2. Architecture Microservices & Résilience (Isolation de panne)

```mermaid
flowchart TB
  CLIENT["Clients Web / Mobile / POS"] --> GW["API Gateway (:4000) + x-correlation-id + /ready"]
  GW --> AUTH["auth-service (:4001) · JWT & /users/:id protégé"]
  GW --> MENU["menu-service (:4002) · Catalogue & Allowlist SQL"]
  GW --> ORD["order-service (:4003) · Commandes & Statuts contrôlés"]
  GW --> RES["reservation-service (:4004) · Réservations & Validation"]
  ORD --> RMQ(("RabbitMQ · Événements asynchrones"))
  AUTH & MENU & ORD & RES --> DB[("PostgreSQL / Supabase")]
  GW -. "Panne d'un service amont" .-> ERR["HTTP 503 UPSTREAM_UNAVAILABLE (autres services sains)"]
```

---

## 3. Pipeline DevOps CI/CD (GitHub Actions + Jenkinsfile)

```mermaid
flowchart LR
  S1["1. Checkout & Node 22"] --> S2["2. npm ci reproductible"]
  S2 --> S3["3. TypeScript tsc --noEmit"]
  S3 --> S4["4. DevSecOps Gate + RBAC (20 tests)"]
  S4 --> S5["5. Tests Métier, i18n, BI, DataOps, MLOps, AgentOps (46 tests)"]
  S5 --> S6["6. Next.js Production Build (202 routes)"]
  S6 --> S7["7. Build 5 Microservices + Fault Isolation Live"]
  S7 --> S8["8. Validation Docker Compose (Dev & Prod)"]
  S8 --> S9["9. Audit npm --omit=dev & Archivage Artefacts"]
```

---

## 4. Pipeline DataOps & Lignage des données (ERP → BI / IA)

```mermaid
flowchart LR
  subgraph ERP["Sources ERP PostgreSQL"]
    O["orders"]
    OI["order_items"]
    P["payments"]
    PR["products & categories"]
    R["reservations & reviews"]
    AL["audit_logs"]
  end

  subgraph DataOps["Couche DataOps (lib/dataops/lineage.ts)"]
    DEDUP["Déduplication idempotente par ID"]
    CLEAN["Nettoyage & validation schémas/montants"]
    RECON["Réconciliation Commandes vs Paiements (±0,02 €)"]
    QUAL["Score Qualité 4D (Complétude, Unicité, Validité, Fraîcheur)"]
    RAG["Ingestion Embeddings pgvector (1536d)"]
  end

  subgraph Consumers["Consommateurs Décisionnels"]
    BIS["BI Studio & Matrice BCG"]
    FS["Feature Store Temps Réel"]
    MLF["MLOps Forecast (Seasonal OLS)"]
    MA["Agents IA & Copilote Exécutif"]
  end

  O & OI & P & PR --> DEDUP --> CLEAN --> RECON --> QUAL
  R --> RAG
  QUAL --> BIS & FS & MLF
  FS & RAG & AL --> MA
```

---

## 5. Cycle de vie MLOps (Prévision des ventes)

```mermaid
flowchart LR
  RAW["Commandes ERP 90j"] --> AGG["Agrégation journalière continue (exclusion annulées)"]
  AGG --> SPLIT["Split chronologique strict 80/20 (zéro fuite future)"]
  SPLIT --> TRAIN["Entraînement Seasonal OLS Ridge + Shrinkage Jours"]
  SPLIT --> BASE["Baseline Seasonal Naive (J-7)"]
  TRAIN & BASE --> EVAL["Évaluation Out-of-Sample (MAE, RMSE, WAPE)"]
  EVAL --> GATE{"MAE OLS <= MAE Naive ?"}
  GATE -- "Oui" --> CHAMP["Promotion Champion : sales-forecast-seasonal-ols-v2.0"]
  GATE -- "Non" --> ROLL["Rollback Automatique : seasonal-naive-j7-v1.0"]
  CHAMP & ROLL --> DRIFT["Monitoring Dérive (Mean Shift 7j vs Train)"]
```

---

## 6. Architecture Multi-Agents IA & AgentOps

```mermaid
flowchart TB
  USER["Utilisateur (Client ou Admin)"] --> RBAC["Contrôle RBAC (Admin strict via requireAdmin)"]
  RBAC --> INGUARD["Input Guardrail (lib/ai/agentops.ts) · Anti-Injection / SQL / Secrets / Escalade"]
  INGUARD -- "Bloqué" --> REFUS["Refus sécurisé + Trace agent_executions (blocked)"]
  INGUARD -- "Autorisé" --> ROUTER["Routeur d'Intention & Registre Prompts Versionnés"]
  ROUTER --> A1["Agent Stock & Ruptures"]
  ROUTER --> A2["Agent Finance & BI"]
  ROUTER --> A3["Agent Anomalies & Audit"]
  ROUTER --> A4["Agent Recommandation & RAG"]
  A1 & A2 & A3 & A4 --> LLM["LLM OpenAI ou Fallback Déterministe"]
  LLM --> OUTGUARD["Output Validator · Masquage Secrets/JWT & Limite Taille"]
  OUTGUARD --> OBS["Journalisation agent_executions (latence, tokens, coût, version)"]
```

---

## 7. Architecture d'Observabilité & Supervision

```mermaid
flowchart LR
  APP["Next.js API & Microservices"] --> CORR["En-tête x-correlation-id"]
  APP --> HEALTH["Endpoints /health, /ready & /api/menu/health"]
  APP --> AUDIT[("audit_logs (Actions sensibles & Caisse)")]
  APP --> AIEXEC[("agent_executions (Latence, Statut, Coût, Guardrails)")]
  APP --> OPSUI["Ops Hub (/admin/ops-hub) · Qualité 4D & Drift ML"]
  HEALTH --> SCRIPT["infrastructure/scripts/healthcheck-all.ps1"]
```

---

## 8. Architecture de Sécurité (Défense en profondeur DevSecOps)

```mermaid
flowchart TB
  REQ["Requête HTTP entrante"] --> HDR["En-têtes HTTP (HSTS, X-Frame-Options, nosniff, Referrer, Permissions)"]
  HDR --> MW["Middleware Next.js & API Gateway"]
  MW --> AUTH["Vérification JWT serveur (supabase.auth.getUser / verifyBearer)"]
  AUTH --> ROLE["Contrôle RBAC 8 rôles (requireAdmin / requireRoles)"]
  ROLE --> VAL["Validation entrées (Allowlists SQL, bornes, Guardrails AgentOps)"]
  VAL --> RLS["Row Level Security PostgreSQL/Supabase"]
  RLS --> LOG["Journalisation immuable (audit_logs)"]
```
