# 05 — Conception UML Complète & Modélisation BPMN

> **Priorité absolue de la mission** : Tous les diagrammes ci-dessous existent réellement en fichiers sources éditables validés (PlantUML `.puml` pour l'UML formel et Mermaid `.mmd` pour BPMN/architectures) dans `diagrammes/uml/` et `diagrammes/bpmn/`, et sont **100 % alignés sur le code source vérifié** (aucune classe, méthode ou transition inventée).

---

## 1. Diagrammes de Cas d'Utilisation (PlantUML)

| ID | Fichier Source | Périmètre & Notation UML vérifiée |
|---|---|---|
| `UML-UC-01` | `diagrammes/uml/UML-UC-01-global.puml` | Vue globale : Visiteur, `CLIENT`, `SERVER`, `KITCHEN`, `BAR`, `SHISHA`, `CASHIER`, `DELIVERY`, `ADMIN` + acteurs systèmes `Stripe`, `OpenAI/DeepL`, généralisations, `<<include>>` Auth, `<<extend>>` |
| `UML-UC-02` | `diagrammes/uml/UML-UC-02-client-qr-livraison.puml` | Parcours Client détaillé : 4 langues/RTL, QR table, variantes (`<<extend>>`), livraison Stripe (`<<include>>`), GPS Leaflet, réservations, événements, fidélité, Chatbot Client |
| `UML-UC-03` | `diagrammes/uml/UML-UC-03-salle-kds-caisse.puml` | Exploitation : plan de salle, commandes salle/walk-in, fusion/transfert, file KDS `v_station_queue`, impression ticket bilingue FR/AR, encaissement split/TVA, crédits, sorties, clôture, livreur GPS |
| `UML-UC-04` | `diagrammes/uml/UML-UC-04-admin-bi-dataops-mlops-ia.puml` | Administration & Décisionnel : catalogue magic bytes, traduction (`<<extend>>`), RBAC, OCR factures fournisseurs, audit SHA-256, BI Studio + BCG (`<<include>>`), DataOps, MLOps Forecast + export MLflow (`<<extend>>`), Multi-Agents |

*(Les spécifications textuelles détaillées des cas d'utilisation critiques sont fournies dans `06-SPECIFICATIONS-DES-CAS-UTILISATION.md`.)*

---

## 2. Diagrammes de Classes & Distinction Conceptuel vs Code TypeScript vs Persistance

Conformément à la rigueur d'architecture, nous distinguons **5 niveaux** sans confusion :
1. **Modèle conceptuel métier** (`UML-CL-01-conceptuel-global.puml`) : 15 entités pivots et leurs associations/multiplicités prouvées par les clés étrangères SQL (`212` FKs).
2. **Entités persistantes PostgreSQL** (`UML-CL-02-catalogue-commandes-kds.puml` & `UML-CL-03-finance-caisse-achats-events.puml`) : tables réelles `public.*` (`users`, `categories`, `products`, `product_option_groups`, `product_options`, `restaurant_tables`, `table_sessions`, `guest_sessions`, `orders`, `order_items`, `deliveries`, `station_availability`, `invoices`, `payments`, `customer_credit_accounts`, `cash_register_movements`, `cash_register_closings`, `audit_logs`, `suppliers`, `supplier_invoices`, `supplier_invoice_items`, `ingredients`, `events`, `event_bookings`, `event_requests`).
3. **Modules & Structures TypeScript effectivement implémentés** (`UML-CL-04-bi-dataops-mlops-ia.puml`) : **Note d'honnêteté importante** — le projet utilise une programmation **fonctionnelle modulaire TypeScript** (`export function`, `export type`, `export interface`) plutôt que des classes POO classiques (`class Foo {}`). Dans `UML-CL-04`, les stéréotypes `<<Module>>`, `<<DTO>>`, `<<Artifact>>` et `<<Route>>` distinguent explicitement les modules fonctionnels (`BiEngine`, `DataOpsLineage`, `OpsHubEngine`, `SalesForecastModel`, `AgentOpsGuard`) des structures de transfert (`BiPayload`, `SalesForecastArtifact`) et entités SQL (`ClientMemoryEmbedding`).

---

## 3. Diagrammes de Séquence Système (DSS) & Séquence Objet Détaillés (DSO)

| ID | Fichier Source | Interactions internes reconstituées (avec fragments `alt`, `opt`, `loop`, `par`) |
|---|---|---|
| `UML-DSS-01` | `diagrammes/uml/UML-DSS-01-scenarios-cles.puml` | DSS boîte noire bout-en-bout : QR→KDS, Caisse Split, Pilotage BI/MLOps |
| `UML-DSO-01` | `diagrammes/uml/UML-DSO-01-auth-sync-catalogue.puml` | Upload image `validateImageMagicBytes()` (`opt`/`alt`) → `PATCH /api/admin/products/[id]` → `requireAdmin()` (`alt` 401/403/200) → `audit_logs` → `invalidateMenuCache()` → `BroadcastChannel` → `GET /api/menu` (`no-store`) |
| `UML-DSO-02` | `diagrammes/uml/UML-DSO-02-commande-qr-kds-ticket.puml` | `POST /api/orders/qr` → `validateOrderItems()` (`alt`) → RPC `insert_table_order_with_items` → Triggers routage & stock → diffusion `par` (Cuisine/Bar/Chicha) → `print-ticket` bilingue FR/AR → `loop` avancement KDS |
| `UML-DSO-03` | `diagrammes/uml/UML-DSO-03-caisse-split-tva-audit.puml` | `POST /api/caisse/payment` → `requireRoles(["ADMIN","CASHIER"])` → `processInvoicePayment()` (`alt` 409/idempotent 200/400/ok) → `loop` inserts `payments` → `invoices` `paid` → `insertCaisseAudit()` SHA-256 → `opt` clôture session & `needs_cleaning` |
| `UML-DSO-04` | `diagrammes/uml/UML-DSO-04-livraison-ocr-events.puml` | Paiement Stripe (`rate-limit` `429` / `Idempotency-Key`), OCR IA facture fournisseur (`extract.ts` + `match.ts`), Scan QR billet événement (`409` anti-double scan) |
| `UML-DSO-05` | `diagrammes/uml/UML-DSO-05-bi-dataops-mlops-multiagent.puml` | Chatbot / Coordinator → `requireAdmin()` (`opt`) → `guardAgentInput()` + `authorizeAgentTool()` (`alt` blocked/ok) → collecte `par` (DataOps/BI + MLOps + RAG/Redis) → `sanitizeUntrustedContextData()` → LLM/Fallback (`alt`) → `validateAgentOutput()` → `agent_executions` |
| `UML-DSO-06` | `diagrammes/uml/UML-DSO-06-microservices-rabbitmq-fault.puml` | `api-gateway:8080` → `order-service:3003` → `menu-service:3002` (`x-internal-token`) → RabbitMQ `jannat.orders` (`alt` DLQ `order.events.dlq`) + destruction `reservation-service:3004` prouvant `503 UPSTREAM_UNAVAILABLE` isolé |

---

## 4. Diagramme d'Activité (`UML-ACT-01-processus-complexes.puml`)
Modélise le flux complet décisionnel du pipeline MLOps `trainAndForecastSales()` (`lib/ml/sales-forecast-model.ts`) : garde `< 28 j`, split 3-way sans fuite, branchements parallèles `fork` (Train/Val Champion vs Rollback + Rolling-Origin CV 4 plis), ré-entraînement Train+Val, évaluation non biaisée sur Test isolé, calcul de dérive et persistance JSON + export MLflow.

---

## 5. Diagrammes d'États-Transitions Réels (`UML-STM-01-etats-transitions.puml`)
États exacts extraits des contraintes SQL `CHECK`, des types TypeScript et des handlers :

| Entité | États exacts vérifiés | Transitions clés & garde-fous |
|---|---|---|
| **`orders.status`** | `pending`, `confirmed`, `preparing`, `ready`, `served`, `delivered`, `cancelled` | Annulation exclue des agrégats CA BI/DataOps/MLOps (`CANCELLED_STATUSES`) |
| **`order_items.station_status`** | `new`, `accepted`, `preparing`, `ready`, `served`, `refused` | Création `new` via trigger ; refus unitaire (`/refuse`) ou groupé (`/refuse-bulk`) |
| **`restaurant_tables.status`** | `free`, `occupied`, `billing`, `needs_cleaning`, `reserved` | Paiement intégral session → `needs_cleaning` automatique ; retour `free` uniquement via `/api/caisse/mark-table-cleaned` |
| **`invoices.status`** | `open`, `paid`, `cancelled`, `refunded` | `paid` est terminal idempotent ; `cancelled`/`refunded` rejette paiement (`409`) |
| **`payments.status`** | `pending`, `succeeded`, `failed`, `refunded` | `failed`/`cancelled` exclus de la réconciliation DataOps |
| **`deliveries.status`** | `pending`, `assigned`, `picked_up`, `on_the_way`, `delivered` | Transition pilotée par `DELIVERY` sur `/delivery/dashboard` |
| **`supplier_invoices.status`** | `pending_review`, `validated`, `rejected` | OCR dépose en `pending_review` ; validation humaine obligatoire |
| **`event_bookings.status`** | `confirmed`, `waitlisted`, `cancelled` | Promotion automatique liste d'attente sur libération de siège |

---

## 6. Diagrammes de Composants, Déploiement & BPMN
- **Composants & Déploiement** : `diagrammes/uml/UML-CMP-DEP-01-composants-deploiement.puml` (clients Erfurt → Vercel Next.js 16.4.6 → Supabase Cloud UE + Cluster Docker/Render 5 Microservices/RabbitMQ + APIs externes).
- **BPMN AS-IS vs TO-BE** :
  - `diagrammes/bpmn/BPMN-01-as-is-vs-to-be-commande-service.mmd` : **AS-IS** basé explicitement sur les faits déclarés par l'étudiante (carte papier, commande orale/papier, Excel/WhatsApp en fin de journée — à confirmer sur détails horaires/effectifs dans `22-CONTRIBUTIONS-MANUELLES-A-CONFIRMER.md`) vs **TO-BE** 100 % aligné sur le système implémenté.
  - `diagrammes/bpmn/BPMN-02-to-be-caisse-cloture-reconciliation.mmd` : Couloirs Caissier ↔ Système (TVA centimes, idempotence, audit SHA-256, réconciliation DataOps).
  - `diagrammes/bpmn/BPMN-03-to-be-decisionnel-bi-mlops-agents.mmd` : Couloirs ERP → DataOps → MLOps/BI → Direction & Multi-Agents.
