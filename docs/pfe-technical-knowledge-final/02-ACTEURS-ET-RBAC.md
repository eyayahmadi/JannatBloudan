# 02 — Acteurs, Rôles Canoniques, Alias & Matrice RBAC / RLS Complète

> **Objectif** : Résoudre définitivement les contradictions constatées dans les documents antérieurs entre `ADMIN`, `MANAGER`, `STAFF`, `SERVER`, `KITCHEN`, `BAR`, `SHISHA`, `CASHIER`, `DRIVER`, `DELIVERY` et `CLIENT`, strictement à partir du code source vérifié.

---

## 1. Résolution Définitive de la Contradiction des Rôles

L'inspection exhaustive de `lib/auth/roles.ts`, `lib/auth/admin-api.ts`, `lib/auth/staff-nav.ts`, `lib/ai/agentops.ts` et des `167` routes API révèle **deux définitions de rôles qui coexistent dans le dépôt** :

### 1.1 Source de vérité primaire : `lib/auth/roles.ts` (Authentification, Routing & APIs)
- **8 Rôles Canoniques (`ASSIGNABLE_ROLES`, lignes 86-95)** :
  1. `ADMIN` → Dashboard `/admin`
  2. `SERVER` → Dashboard `/server/tables`
  3. `KITCHEN` → Dashboard `/kitchen/orders`
  4. `BAR` → Dashboard `/bar/orders`
  5. `SHISHA` → Dashboard `/shisha/orders`
  6. `CASHIER` → Dashboard `/caisse`
  7. `DELIVERY` → Dashboard `/delivery/dashboard`
  8. `CLIENT` → Dashboard `/account`
- **2 Alias Legacy rétrocompatibles (`normalizeRole()`, lignes 30-38)** :
  - `STAFF` → normalisé automatiquement en **`SERVER`**
  - `CUSTOMER` → normalisé automatiquement en **`CLIENT`**
- **Rôles internes créables uniquement par un `ADMIN` (`INTERNAL_ROLES`, lignes 72-80)** : `ADMIN`, `SERVER`, `KITCHEN`, `BAR`, `SHISHA`, `CASHIER`, `DELIVERY` (7 rôles). Le trigger SQL `enforce_client_role_on_signup` empêche toute auto-élévation lors d'une inscription publique.

### 1.2 Source divergente secondaire : `lib/ai/agentops.ts` (Ligne 4)
`lib/ai/agentops.ts` définit un type séparé :
`export type CanonicalUserRole = "CLIENT" | "STAFF" | "SERVER" | "CASHIER" | "KITCHEN" | "DRIVER" | "MANAGER" | "ADMIN"`
- **Contradiction prouvée** : `MANAGER` et `DRIVER` **n'existent PAS** dans `lib/auth/roles.ts` (`normalizeRole("MANAGER")` et `normalizeRole("DRIVER")` renvoient silencieusement `"CLIENT"` !). À l'inverse, `BAR`, `SHISHA` et `DELIVERY` sont absents du type `CanonicalUserRole` d'`agentops.ts`.
- **Anomalie technique prouvée sur `requireRoles(["ADMIN", "STAFF"])`** :
  Dans `lib/auth/admin-api.ts:97-98`, `requireRoles(allowed)` exécute `const role = normalizeRole(user.user_metadata?.role)` PUIS teste `allowed.includes(role)`. Or `normalizeRole("STAFF")` renvoie **`"SERVER"`** ! Par conséquent, sur les 9 routes utilisant `requireRoles(["ADMIN", "STAFF"])` (dont `/api/admin/bi`, `/api/admin/ops-hub`, `/api/ai/forecast`), un utilisateur ayant le rôle legacy `STAFF` ou canonique `SERVER` est normalisé en `"SERVER"` et reçoit **`403 Forbidden`** ; seul `ADMIN` y accède réellement ! *(Documenté également dans `21-CONTRADICTIONS-ET-LIMITES.md`.)*

---

## 2. Taxonomie Complète des Acteurs du Système

| Catégorie | Identifiant exact | Nature | Espace UI dédié |
|---|---|---|---|
| **Utilisateur Anonyme** | *Visiteur / Invité QR* | Non authentifié (clé `anon` / QR token) | `/`, `/menu`, `/table/[id]/menu`, `/reservation`, `/events` |
| **Rôle Canonique Client** | `CLIENT` *(alias `CUSTOMER`)* | Client inscrit (Supabase Auth) | `/account`, `/delivery`, `/delivery/track/*`, `/events` |
| **Rôle Canonique Salle** | `SERVER` *(alias `STAFF`)* | Serveur salle & comptoir | `/server/tables`, `/server/*`, `/pos` |
| **Stations de Production** | `KITCHEN`, `BAR`, `SHISHA` | 3 rôles canoniques distincts mappés aux 3 stations KDS | `/kitchen/orders`, `/bar/orders`, `/shisha/orders` |
| **Rôle Canonique Caisse** | `CASHIER` | Encaissement, crédits, sorties, clôture | `/caisse` |
| **Rôle Canonique Livraison** | `DELIVERY` *(alias docs : `DRIVER`)* | Livreur GPS | `/delivery/dashboard` |
| **Rôle Canonique Direction** | `ADMIN` *(inclut fonctions Manager)* | Administration globale, BI, DataOps, MLOps, IA | `/admin/*` |
| **Services Externes** | `Stripe`, `OpenAI`, `DeepL/GTranslate`, `Supabase`, `RabbitMQ`, `Redis/Pinecone` | Systèmes tiers / infrastructure | Webhooks & appels serveur |

---

## 3. Distinction Critique : Restriction d'Affichage Frontend vs Autorisation Serveur vs RLS

| Couche | Mécanisme réel dans le projet | Niveau de sécurité réel |
|---|---|---|
| **1. Frontend / Navigation UI** | `dashboardPathForRole()` (`lib/auth/roles.ts`), `getStaffPortalBackNav()` (`lib/auth/staff-nav.ts`), layouts admin/staff | **Ergonomie uniquement — N'EST PAS une barrière de sécurité.** |
| **2. Route Handlers Serveur (Next.js)** | `requireAdmin()` (**49 routes**), `requireRoles(...)` (**70 routes**), `CRON_SECRET`, `Stripe-Signature` (`lib/auth/admin-api.ts`) | **Barrière de sécurité primaire** (vérification JWT via `supabase.auth.getUser()` sur clé `anon`, puis bascule contrôlée sur `service_role`). |
| **3. Microservices Fastify** | `verifyBearer` JWT dans `auth-service:3001`, `x-internal-token` interservices (`order-service` → `menu-service`), allowlist SQL | **Barrière de sécurité distribuée** sur le cluster microservices. |
| **4. Base PostgreSQL (RLS & Triggers)** | **35 tables RLS activées**, **60 politiques RLS uniques**, trigger `enforce_client_role_on_signup` | **Défense en profondeur** *(contournée volontairement par `createServiceRoleClient()` uniquement APRÈS validation `requireAdmin`/`requireRoles`, sauf sur 7 routes publiques listées en section 4)*. |
| **5. Gouvernance IA (AgentOps v2.2)** | `AGENT_TOOL_REGISTRY` (**8 outils `read_only`**), `authorizeAgentTool()`, `guardAgentInput()` | **Moindre privilège IA** (zéro outil d'écriture ou de suppression). |

---

## 4. Matrice Complète : Acteur × Fonctionnalité × Permission × Contrôle Serveur × Politique de Données

| Domaine / Fonctionnalité | Acteurs autorisés | Permission | Contrôle Serveur Vérifié | Politique de Données (RLS / Service Role) |
|---|---|---|---|---|
| **Consultation Menu 4 Langues & Promos** | Tous (Anonyme, `CLIENT`, Staff, `ADMIN`) | Lecture (`GET`) | Public (`Cache-Control: no-store` sur `/api/menu`) | `service_role` lecture publique filtrée (`is_available`) + RLS SELECT public |
| **Commande QR Table** | Anonyme QR, `CLIENT` | Création (`POST /api/orders/qr`) | Validation serveur `validateOrderItems()` + RPC atomique | `service_role` contrôlé (session table résolue) |
| **Commande Serveur / Walk-in & Tables** | `ADMIN`, `SERVER`, `CASHIER` | CRUD Commandes/Tables | `requireRoles(["ADMIN","SERVER","CASHIER"])` | `service_role` après garde + triggers stock/facture |
| **File KDS Lecture (`GET /api/stations/*`)** | `KITCHEN`, `BAR`, `SHISHA`, `ADMIN` | Lecture file station | **ÉCART CONSTATÉ** : pas de `requireRoles` sur 2 routes `GET` (`/api/stations/[station]`, `/api/stations/availability`) | Client Supabase serveur (`anon`/cookie) soumis aux vues `v_station_queue` |
| **Mutations KDS (Accept/Advance/Refuse/Replace/Print)** | `ADMIN`, `KITCHEN`, `BAR`, `SHISHA` (+ `SERVER` selon action) | Modification statut & impression | `requireRoles(STAFF_ROLES)` vérifié sur toutes les mutations | `service_role` après garde + mise à jour `order_items` |
| **Caisse : Encaissement Simple/Split/Batch/Hospitalité** | `ADMIN`, `CASHIER` | Encaissement (`POST /api/caisse/payment`, `batch-pay`) | `requireRoles(["ADMIN","CASHIER"])` | `service_role` après garde + `insertCaisseAudit()` SHA-256 |
| **Caisse : Crédits, Sorties, Avances, Clôture** | `ADMIN`, `CASHIER` | Gestion financière caisse | `requireRoles(["ADMIN","CASHIER"])` sur **100 % des routes `/api/caisse/*`** | `service_role` après garde + `audit_logs` |
| **Paiement Livraison Stripe** | Anonyme/Client commande | Création PaymentIntent EUR | Rate-limit glissant + bornes EUR (`0,50..5000`) + `Idempotency-Key` + Webhook `Stripe-Signature` | Mise à jour statut paiement vérifiée par signature Stripe |
| **Livraison Dashboard & GPS** | `DELIVERY`, `ADMIN` | Lecture courses & MAJ GPS | `requireRoles` / session authentifiée | `deliveries` + RLS |
| **Administration Catalogue, Uploads Magic Bytes, RBAC** | `ADMIN` uniquement | CRUD complet | `requireAdmin()` (`49` routes) + `validateImageMagicBytes()` | `service_role` après `requireAdmin()` + `audit_logs` |
| **OCR IA Factures Fournisseurs & Stocks** | `ADMIN` uniquement | Extraction & validation stocks | `requireAdmin()` | `service_role` + `supplier_invoices` / `ingredients` |
| **Événements Privés & Préparation** | `ADMIN`, `SERVER`, `CASHIER`, `KITCHEN`, `BAR`, `SHISHA` | Consultation & suivi | `requireRoles(STAFF_ROLES)` | `service_role` après garde |
| **BI Studio (`/api/admin/bi`) & Ops Hub (`/api/admin/ops-hub`)** | `ADMIN` *(et intentionnellement `STAFF`, bloqué par normalisation→`SERVER`)* | Lecture analytique | `requireRoles(["ADMIN","STAFF"])` | Lecture seule 8 tables ERP (`service_role` ou `demo-fallback`) |
| **MLOps Forecast (`/api/ai/forecast`)** | `ADMIN` *(idem bug `STAFF`)* | Entraînement & prévision | `requireRoles(["ADMIN","STAFF"])` | Lecture seule `orders` + écriture artefact JSON local |
| **Coordinateur Multi-Agents (`/api/ai/coordinator`)** | `ADMIN` uniquement | Orchestration 14 agents | `requireAdmin()` | Lecture seule signaux + `agent_executions` |
| **Chatbot Client vs Copilote Admin (`/api/chatbot`)** | Client (mode `client`), `ADMIN` (mode `admin`) | Conversation + RAG | Si `role==="admin"` → `requireAdmin()` obligatoire + `guardAgentInput()` + `AGENT_TOOL_REGISTRY` | `client_memory_embeddings` isolé par session + `agent_executions` |
| **20 Routes Secondaires `/api/ai/*`** | Destinées à `ADMIN` (UI `/admin/ai/*`) | Analyse / POC | **ÉCART CONSTATÉ** : aucun `requireAdmin()`/`requireRoles()` serveur sur ces 20 routes | Lecture Supabase anon/serveur ou fallback déterministe *(à durcir)* |

---

## 5. Synthèse des Points Forts et Écarts RBAC

- **Points forts vérifiés** : `100 %` des routes `/api/admin/*` et `/api/caisse/*` sont protégées côté serveur ; le trigger SQL `enforce_client_role_on_signup` empêche toute auto-élévation ; les tests `test:security` (**15/15 PASS**) valident `normalizeRole`, `dashboardPathForRole` et les règles d'accès.
- **Écarts honnêtement documentés** :
  1. Divergence d'énumération des rôles entre `lib/auth/roles.ts` et `lib/ai/agentops.ts`.
  2. Effet de bord de `normalizeRole("STAFF") -> "SERVER"` face à `requireRoles(["ADMIN", "STAFF"])`.
  3. 20 routes `/api/ai/*` secondaires et 2 routes `GET /api/stations/*` sans garde `requireRoles` explicite côté route handler.
