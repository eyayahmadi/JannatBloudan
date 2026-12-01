# 14 — Intelligence Artificielle, Système Multi-Agent, RAG & AgentOps v2.2

> **Exigence critique de rigueur** : Distinguer sans ambiguïté les **agents véritablement connectés aux données/LLM (`live`)**, les **prototypes/règles déterministes (`poc`)** et les **simples routes API**, tels qu'ils existent dans le dépôt (`24` routes API IA/Chatbot, `app/api/ai/coordinator/route.ts`, `app/api/chatbot/route.ts`, `lib/ai/agentops.ts`).

---

## 1. Inventaire Complet & Honnête des 14 Agents Enregistrés dans `coordinator/route.ts`

`app/api/ai/coordinator/route.ts` (`multi_agent_orchestrator_v2_live`, protégé par `requireAdmin()`) recense **14 agents** classés explicitement par `maturity: "live" | "poc"` :

| # | ID Agent | Nom exact | Domaine | Maturité code | Endpoint | Page UI | Nature technique réelle | Garde Serveur API |
|---:|---|---|---|---|---|---|---|---|
| 1 | `coordinator` | Agent Coordinator | `orchestration` | **`live`** | `/api/ai/coordinator` | `/admin/ai/coordinator` | Agrégateur live de signaux 7 tables + `agent_executions` + orchestration `POST` | **`requireAdmin()`** |
| 2 | `chatbot` | Agent Chatbot & Copilot | `client` | **`live`** | `/api/chatbot` | `/admin/copilot` + Widget | **Véritable agent dual LLM + RAG + Redis + Fallback règles** sous AgentOps v2.2 | Public (client) / **`requireAdmin()` (admin)** |
| 3 | `stock` | Agent Stock Prédictif | `operations` | **`live`** | `/api/ai/stock` | `/admin/ai/stock` | Calcul seuils `ingredients.stock_quantity <= min_stock_level` + alertes | *Sans garde serveur* |
| 4 | `analytics` | Agent Analytics & BI | `finance` | **`live`** | `/api/ai/analytics` | `/admin/reports` | Agrégats KPI CA/commandes 7j & 30j | **`requireRoles(["ADMIN","STAFF"])`** |
| 5 | `anomaly` | Agent Détection Anomalies & Audit | `orchestration` | **`live`** | `/api/ai/anomalies` | `/admin/ai/anomalies` | Surveillance `audit_logs`, commandes bloquées, Z-score | *Sans garde serveur* |
| 6 | `reservation` | Agent Réservations & Événements | `operations` | **`live`** | `/api/ai/reservation` | `/admin/ai/reservation` | Charge réservations & créneaux à venir | *Sans garde serveur* |
| 7 | `recommendation` | Agent Recommandation & Upsell | `client` | **`live`** | `/api/ai/recommendations` | `/admin/ai/recommendations` | Co-occurrence & popularité catalogue produits | *Sans garde serveur* |
| 8 | `memory` | Agent Mémoire & RAG | `client` | **`live`** | `/api/ai/memory` | `/admin/ai/memory` | Embeddings `pgvector` 1536d (`client_memory_embeddings`) / Pinecone opt. | *Sans garde serveur* |
| 9 | `kitchen` | Agent Optimisation Cuisine | `operations` | **`poc`** | `/api/ai/kitchen` | `/admin/ai/kitchen` | Heuristiques temps d'attente & charge stations | *Sans garde serveur* |
| 10 | `pricing` | Agent Pricing Dynamique | `finance` | **`poc`** | `/api/ai/pricing` | `/admin/ai/pricing` | Règles demande/marge (proposition tarifaire) | *Sans garde serveur* |
| 11 | `forecast` | Agent Prévision Business | `finance` | **`poc`** *(étiquette obsolète : moteur v2.1 réel !)* | `/api/ai/forecast` | `/admin/ai/forecast` | **Vrai pipeline MLOps Seasonal OLS Ridge v2.1** (`lib/ml/sales-forecast-model.ts`) | **`requireRoles(["ADMIN","STAFF"])`** |
| 12 | `sentiment` | Agent Analyse Sentiment | `client` | **`poc`** | `/api/ai/sentiment` | `/admin/ai/sentiment` | Analyse lexicale / NLP sur avis & messages | *Sans garde serveur* |
| 13 | `menuEng` | Agent Menu Engineering | `finance` | **`poc`** | `/api/ai/menu-engineering` | `/admin/ai/menu-engineering` | Matrice BCG plats (alignée sur `bi-engine.ts`) | *Sans garde serveur* |
| 14 | `vision` | Agent Vision & Qualité | `operations` | **`poc`** | `/api/ai/vision` | `/admin/ai/vision` | Contrôle qualité visuel POC *(distinct de l'OCR factures fournisseurs qui est en production)* | *Sans garde serveur* |

*Routes `/api/ai/*` additionnelles présentes dans le dépôt (`10` routes expérimentales/spécialisées)* : `/api/ai/auto-decisions`, `/api/ai/customer-journey`, `/api/ai/event-planner`, `/api/ai/learning`, `/api/ai/loyalty`, `/api/ai/marketing`, `/api/ai/next-gen`, `/api/ai/quality`, `/api/ai/realtime-ops`, `/api/ai/upsell` — principalement des services heuristiques/règles métier avec fallback, sans boucle autonome de modification de base de données et sans garde `requireRoles` explicite (à durcir avant exposition directe).

---

## 2. Fonctionnement Interne du Chatbot Dual, RAG & Mémoire (`app/api/chatbot/route.ts`)
1. **Détection automatique** : langue (`fr`, `en`, `de`, `ar` via plage Unicode `\u0600-\u06FF` et mots-clés), intention client (`9` intents : `salutation`, `faire_commande`, `demande_menu`, `recommandation_plat`, `reservation`, `livraison`, `evenements`, `allergenes_halal`, `infos_restaurant`), intention admin (`5` intents : `synthese_globale`, `ventes_ca`, `stock_rupture`, `reservations_events`, `anomalies_audit`), sentiment (`POSITIVE` / `NEGATIVE` / `NEUTRAL`).
2. **Contrôle d'accès strict** : toute requête `role === "admin"` invoque `requireAdmin()` (`401`/`403` si échec).
3. **Mémoire conversationnelle & RAG** :
   - **Historique de session** : `lib/redis/chat-session.ts` (`loadChatHistory`, `appendChatTurns`) avec Redis `4.7.0` optionnel et repli gracieux.
   - **Mémoire sémantique RAG** : `lib/agent-memory/store.ts` (`getClientMemory`, `formatRagBlock`, `ingestUserMessage`) adossée à PostgreSQL **`pgvector` (`1536` dimensions)** dans `client_memory_embeddings` (et adaptateur optionnel Pinecone `lib/agent-memory/pinecone.ts`).
   - **Contexte opérationnel** : `getRestaurantOperationalContext()` (`lib/agent-context/context.ts` — créneau horaire, `rushLevel`, `loadIndex`).
4. **Appel LLM + Fallback déterministe** : si `isLlmConfigured()` (`lib/llm/chat.ts`, OpenAI), appel `chatCompletion()` avec prompt versionné `PROMPT_REGISTRY` + données live assainies ; sinon bascule automatique sur `buildClientFallbackReply()` / synthèse admin sur données réelles sans crash ni hallucination.

---

## 3. Gouvernance AgentOps & LLMOps v2.2 (`lib/ai/agentops.ts`)

| Mécanisme AgentOps | Détail vérifié dans le code |
|---|---|
| **Prompt Versioning (`PROMPT_REGISTRY`)** | `admin_copilot` (`v2.2.0`, max `3000` chars), `client_assistant` (`v2.2.0`, max `1800` chars), `multi_agent_coordinator` (`v2.1.0`, max `3500` chars), chacun signé par empreinte `sha12()` (SHA-256 tronqué 12 hex) et règles explicites. |
| **Registre Outils (`AGENT_TOOL_REGISTRY`)** | **8 outils strictement `accessMode: "read_only"`** (`read_public_menu`, `read_operational_context`, `read_client_rag_memory`, `read_admin_kpi_snapshot`, `read_bi_analytics`, `read_ml_sales_forecast`, `read_dataops_quality`, `read_audit_anomalies`). Politique **`deny-by-default`** via `authorizeAgentTool()`. |
| **Garde Entrée (`guardAgentInput`)** | Limite `2000` chars ; détecte `secret_exfiltration` (`critical`), `sql_injection_pattern` (`critical`), `prompt_injection` (`high`), `unauthorized_action` (`high`, incluant escalade client → CA/prix/admin). |
| **Défense Injection Indirecte (`sanitizeUntrustedContextData`)** | Neutralise les instructions cachées dans les avis clients/notes/RAG (`[CONTENU INSTRUCTIONNEL NEUTRALISÉ]`) et encapsule le contexte dans `<untrusted_data>...</untrusted_data>`. |
| **Validation Sortie (`validateAgentOutput`)** | Détecte et masque les clés OpenAI (`sk-...`), Stripe (`sk_live_...`), JWT (`eyJ...`), clés privées PEM et variables d'environnement (`[DONNÉE PROTÉGÉE]`) + troncature `maxOutputChars`. |
| **Observabilité (`lib/ai/observability.ts`)** | Persiste chaque exécution dans `public.agent_executions` (`agent_name`, `status` `success|blocked|error`, `latency_ms`, `input`, `output`, `user_id`). |

- **Preuves tests** : `npm run test:agentops` (**6/6 PASS** : 12/12 attaques directes bloquées, neutralisation injection indirecte dans avis client, 9/9 assertions RBAC outils, orchestration DataOps→MLOps→Agents en `50–105 ms`, couverture V8 `agentops.ts` **97,67 %**).
- **Diagrammes associés** : `diagrammes/ai-mlops/AI-01-multi-agent-orchestrator-14.mmd`, `diagrammes/uml/UML-DSO-05-bi-dataops-mlops-multiagent.puml`.
