# 04 — Architectures Complètes du Système (13 Vues Architecturales Vérifiées)

> **Distinction systématique exigée** :
> - **[PROD ACTUELLE]** : Application Next.js `16.4.6` déployée sur **Vercel** (`https://jannat-bloudan.vercel.app`) connectée à **Supabase Cloud UE** + Stripe + OpenAI + DeepL.
> - **[LOCAL VÉRIFIÉ]** : Poste Windows exécutant Next.js `16.4.6` (`127.0.0.1:3000`) et les 5 microservices Fastify (`8080`, `3001..3004`, test live d'isolation de panne PASS en `2,43 s`) ; base Supabase distante non joignable localement (`NXDOMAIN`).
> - **[CONFIGURÉ NON EXÉCUTÉ LOCALEMENT]** : `docker-compose.yml` (+ `docker-compose.prod.yml` + RabbitMQ 3.13), `Jenkinsfile` (8 stages), `.github/workflows/ci-cd.yml` (3 jobs), `render.yaml` — binaires `docker`, `jenkins`, `k6` absents du poste Windows.
> - **[ARCHITECTURE CIBLE ALLEMAGNE]** : Couplage caisse avec **TSE certifiée BSI** (*Fiskaly / Swissbit*), export **DSFinV-K**, archivage **GoBD 10 ans** et Redis managé multi-instances.

---

## 1. Architecture Métier (`diagrammes/architecture/ARCH-01-metier.mmd`)
Organise l'entreprise en 4 chaînes de valeur intégrées : **Front-Office Omnicanal** (Menu 4 langues/RTL, QR, Salle, Livraison, Événements) → **Production 3 Stations** (Cuisine, Bar, Chicha + tickets bilingues) → **Finance & Approvisionnement** (Caisse split/TVA, crédits, sorties, OCR fournisseurs) → **Pilotage Décisionnel** (DataOps, BI Studio, MLOps Forecast, Multi-Agents).  
- **Preuves code** : `app/table/[tableId]/menu`, `app/kitchen`, `app/caisse`, `app/admin/bi`, `app/admin/ops-hub`.

## 2. Architecture Fonctionnelle (`diagrammes/architecture/ARCH-02-fonctionnelle.mmd`)
Regroupe les **18 modules fonctionnels** en 4 blocs (Omnicanal, Exploitation, Intelligence, Transverses RBAC/i18n/Audit), supprimant les silos Excel/WhatsApp initiaux.  
- **Preuves code** : `preuves/pages-inventory.json` (`108` pages), `preuves/lib-inventory.json` (`53` dossiers).

## 3. Architecture Logique (`diagrammes/architecture/ARCH-03-logique.mmd`)
Architecture en **6 couches strictes** : Présentation React 19 → Contrôleurs API (`167` routes + Gateway `:8080`) → Sécurité & Gouvernance (`requireAdmin`, `requireRoles`, `hardening.ts`, `agentops.ts`) → Services Métier (`225` fichiers `lib/`) → Services Découplés & Broker (`5` microservices + RabbitMQ) → Persistance & APIs Externes (`114` tables PostgreSQL, Storage, Stripe, OpenAI, DeepL).

## 4. Architecture Applicative (`diagrammes/architecture/ARCH-04-applicative.mmd`)
Adopte un **modèle hybride pragmatique** :
- En **[PROD ACTUELLE]**, Next.js `16.4.6` agit comme monolithe modulaire Full-Stack parlant directement à Supabase/PostgreSQL.
- En **[MODE HYBRIDE MICROSERVICES]**, Next.js délègue les flux Auth/Menu/Orders/Reservations à `api-gateway:8080` via `INTERNAL_SERVICE_TOKEN` / `BFF_SERVICE_TOKEN`.

## 5. Architecture Frontend (`diagrammes/architecture/ARCH-05-frontend.mmd`)
- **Structure vérifiée** : `108` pages (`app/**/page.tsx`), `12` layouts dédiés par portail, `198` composants (`components/`), `2` hooks (`hooks/`), `1` contexte global (`contexts/`), `0` store Redux/Zustand externe (état géré via React hooks, `BroadcastChannel` `lib/realtime/bus.ts` et `lib/orders/realtime-orders-store.ts`).
- **Rendu & Bibliothèques** : React `19.2.6`, Tailwind CSS, Radix UI (accessibilité WCAG 2.2), Recharts `2.15.4` (BI Studio / MLOps), Leaflet `1.9.4` (suivi GPS livraison).
- **Échanges de données** : `fetch` avec `Cache-Control: no-store` sur `/api/menu`, invalidation inter-onglets `BroadcastChannel`, polling stable (`lib/menu/menu-poll-stable.ts`) et Supabase Realtime.

## 6. Architecture Backend (`diagrammes/architecture/ARCH-06-backend.mmd`)
- `167` route handlers Next.js (`227` méthodes HTTP) exécutés en runtime Node.js.
- **Chaîne de traitement standardisée** : Vérification session (`getCurrentSessionUser()` sur clé `anon`) → Garde rôle (`requireAdmin()` / `requireRoles()`) → Validation entrées (Zod / bornes / magic bytes) → Exécution logique métier (`lib/`) → Transactions atomiques via `27` fonctions/RPC SQL et `50` triggers → Journalisation `audit_logs` / `agent_executions`.

## 7. Architecture Microservices (`diagrammes/architecture/ARCH-07-microservices.mmd`)
*(Correction importante des ports réels vérifiés dans `docker-compose.yml` et `services/*/src/`)* :

| Microservice | Port réel (Code & Docker) | Endpoints | Responsabilité & Sécurité |
|---|---:|---:|---|
| `api-gateway` | **`8080`** | `9` | Proxy unifié, `/health`, `/ready`, CORS, `BFF_SERVICE_TOKEN`, isolation panne `503 UPSTREAM_UNAVAILABLE` |
| `auth-service` | **`3001`** | `5` | Vérification JWT (`verifyBearer`), profils, anti-IDOR |
| `menu-service` | **`3002`** | `6` | Catalogue & validation interne prix/stocks (`/internal/*`), allowlist SQL anti-injection |
| `order-service` | **`3003`** | `4` | Création commandes, appel interne `menu-service` (`x-internal-token`), publication RabbitMQ `jannat.orders` |
| `reservation-service` | **`3004`** | `4` | Gestion réservations & capacité tables |
| `rabbitmq` | **`5672` / `15672`** | AMQP | Exchange topic `jannat.orders` persistant + Dead-Letter Queue `order.events.dlq` |

## 8. Architecture des Données (`diagrammes/architecture/ARCH-08-donnees.mmd`)
- **Base relationnelle opérationnelle** : PostgreSQL (Supabase) — **114 tables nettes**, **212 FKs**, **194 index**, **18 vues**, **27 RPC**, **50 triggers**, **60 politiques RLS** sur **35 tables**.
- **Stockage fichiers** : Supabase Storage (`menu-product-images`, justificatifs caisse, factures OCR).
- **Mémoire vectorielle & Cache** : `pgvector` (`1536` dimensions dans `client_memory_embeddings`) avec connecteur optionnel Pinecone (`lib/agent-memory/pinecone.ts`) et session chat Redis `4.7.0` optionnel (`lib/redis/chat-session.ts`).
- **Absence d'entrepôt dédié (honnêteté)** : il n'existe pas de Data Warehouse séparé (Snowflake/BigQuery) ni de Data Lake ; l'analytique opère directement en lecture seule sur PostgreSQL via couche DataOps/BI en mémoire.

## 9. Architecture Décisionnelle (`diagrammes/architecture/ARCH-09-decisionnelle.mmd`)
Chaîne unifiée **ERP (8 tables) → DataOps (`lineage.ts` v2.1 + `devops-dataops-mlops.ts`) → BI Studio (`bi-engine.ts`) & MLOps (`sales-forecast-model.ts` v2.1)** :
- Contrôle qualité 4D, réconciliation `±0,02 €` + alerte dérive cumulée, Feature Store calculé à la demande, 5 KPI × 8 dimensions × 10 graphiques Recharts, matrice BCG, heatmap 7×6, NLG et prévisions Seasonal OLS Ridge (split 3-way + Rolling CV 4 plis + export MLflow JSON).

## 10. Architecture Intelligente (`diagrammes/architecture/ARCH-10-intelligente.mmd`)
- **Orchestrateur** : `app/api/ai/coordinator/route.ts` (`multi_agent_orchestrator_v2_live`) supervisant **14 agents** (**8 `live`** + **6 `poc`**).
- **Couche AgentOps v2.2 (`lib/ai/agentops.ts`)** : `PROMPT_REGISTRY` (versions `2.2.0`/`2.1.0` hachées SHA-256), `AGENT_TOOL_REGISTRY` (**8 outils `read_only`**), `guardAgentInput()`, `sanitizeUntrustedContextData()` (`<untrusted_data>`), `validateAgentOutput()` et table `agent_executions`.

## 11. Architecture de Sécurité (`diagrammes/architecture/ARCH-11-securite.mmd`)
Défense en profondeur sur 4 frontières :
1. **HTTP Edge (`next.config.mjs`)** : `7` en-têtes (`HSTS`, `CSP`, `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, `X-DNS-Prefetch-Control`).
2. **APIs Serveur** : `116/167` routes gardées (`49` `requireAdmin`, `70` `requireRoles`), magic bytes uploads, rate-limit Stripe + `Idempotency-Key` + signature webhook.
3. **Données** : `35` tables RLS / `60` politiques, trigger anti-élévation, `audit_logs` assainis + SHA-256.
4. **IA** : AgentOps v2.2 (12/12 attaques bloquées).  
*Écarts résiduels tracés* : 20 routes `/api/ai/*` secondaires, 2 GET `/api/stations/*`, effet de bord `STAFF→SERVER` et 4 vulnérabilités `moderate` transitives (`google-gax`).

## 12. Architecture Physique et de Déploiement (`diagrammes/architecture/ARCH-12-physique-deploiement.mmd`)
Distingue explicitement **[PROD ACTUELLE]** (Vercel + Supabase UE), **[LOCAL VÉRIFIÉ]** (Windows + Node 22 + 5 microservices testés), **[CONFIGURÉ NON EXÉCUTÉ]** (Docker Compose + Jenkins + Render) et **[CIBLE ALLEMAGNE]** (TSE BSI Fiskaly + DSFinV-K + GoBD).

## 13. Architecture DevOps & DevSecOps (`diagrammes/architecture/ARCH-13-devops-devsecops.mmd`)
- **`Jenkinsfile`** : `8` stages séquentiels (`Checkout → npm ci → typecheck → DevSecOps/SBOM → Tests Métier/BI/DataOps/MLOps/AgentOps → next build → 5 Microservices + Fault-Isolation → Docker Compose config`).
- **`.github/workflows/ci-cd.yml`** : `3` jobs parallélisables (`frontend-quality-and-build`, `microservices-build-and-resilience`, `docker-compose-validation`).
- **Supply Chain** : SBOM **CycloneDX 1.5** (`435` composants), `.github/dependabot.yml`, `npm audit --omit=dev` (`0 Critical / 0 High`).
