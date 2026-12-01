# Implémentation AgentOps, LLMOps & Sécurité Multi-Agents — Jannat Bloudan

## 1. Défense en profondeur au-delà des expressions régulières

La gouvernance IA de [`lib/ai/agentops.ts`](file:///c:/Users/MSI/Downloads/pfe-main/pfe-main/lib/ai/agentops.ts) et [`app/api/chatbot/route.ts`](file:///c:/Users/MSI/Downloads/pfe-main/pfe-main/app/api/chatbot/route.ts) applique **quatre niveaux d'autorisation indépendants** — elle ne repose jamais uniquement sur des filtres textuels :

1. **Niveau Base de données** : Row Level Security (RLS) PostgreSQL/Supabase.
2. **Niveau API HTTP** : `requireAdmin()` / `requireRoles(["ADMIN", "STAFF"])` vérifiés côté serveur avant toute exécution d'agent interne (`/api/chatbot role=admin`, `/api/ai/coordinator`, `/api/ai/forecast`, `/api/ai/analytics`, `/api/admin/ops-hub`, `/api/admin/bi`).
3. **Niveau Outils IA (`AGENT_TOOL_REGISTRY` + `authorizeAgentTool`)** : chaque outil accessible aux agents est déclaré explicitement en mode **`read_only` exclusif** (aucun outil d'écriture ou de suppression financière n'existe dans le registre) et vérifié selon une politique *deny-by-default* par rôle canonique :
   - `CLIENT` : autorisé uniquement sur `read_public_menu`, `read_operational_context`, `read_client_rag_memory` ; **refusé** sur `read_admin_kpi_snapshot`, `read_bi_analytics`, `read_ml_sales_forecast`, `read_dataops_quality`, `read_audit_anomalies`.
   - `STAFF` : autorisé sur `read_bi_analytics`, `read_ml_sales_forecast`, `read_dataops_quality` ; **refusé** sur `read_audit_anomalies`.
   - `ADMIN` : autorisé en lecture seule sur tous les outils analytiques/audit ; **refusé** sur tout outil inconnu ou destructif (ex. `delete_invoices`).
4. **Niveau Prompt & Contenu (Direct + Indirect)** :
   - **Registre versionné des prompts (`PROMPT_REGISTRY`)** : `admin_copilot` (`v2.2.0`), `client_assistant` (`v2.2.0`), `multi_agent_coordinator` (`v2.1.0`), chacun signé par une empreinte SHA-256 à 12 caractères.
   - **Garde-fou d'entrée (`guardAgentInput`)** : bloque les prompt injections directes (FR/EN/DAN), motifs SQL destructeurs, exfiltrations de secrets/variables d'environnement et escalades de privilèges.
   - **Défense contre les prompt injections indirectes (`sanitizeUntrustedContextData`)** : neutralise toute instruction cachée embarquée dans des données externes non fiables (avis clients, notes de commande, mémoire RAG `pgvector`) et les encapsule dans des délimiteurs `<untrusted_data>...</untrusted_data>` avant injection dans le contexte LLM.
   - **Validation de sortie (`validateAgentOutput`)** : masque automatiquement toute fuite accidentelle de clé API (`sk-...`, `sk_live_...`), jeton JWT (`eyJ...`) ou clé privée PEM (`[DONNÉE PROTÉGÉE]`).

---

## 2. Connexion DataOps → Feature Store / BI → MLOps → Multi-Agents

L'orchestration transversale est vérifiée de bout en bout dans `AgentOps 6` ([`scripts/test-agentops-eval.mjs`](file:///c:/Users/MSI/Downloads/pfe-main/pfe-main/scripts/test-agentops-eval.mjs)) :
- **DataOps** (`runDataOpsLineagePipeline`) vérifie et réconcilie le CA (`205,50 €` commandes = `205,50 €` paiements, `gatePassed: true`).
- **Feature Store & Qualité 4D** (`computeDataQualityReport` + `buildAiFeatureStore`) score la qualité (`98/100`) et extrait les features normalisées.
- **MLOps** (`trainAndForecastSales` + `evaluateMlOpsModels`) sélectionne le champion `sales-forecast-seasonal-ols-v2.1` et génère les prévisions + **3 décisions consensuelles multi-agents** en **`50,75 ms`**.
- **Observabilité** : chaque exécution (réussite, erreur ou blocage guardrail `status: "blocked"`) est tracée en mode non bloquant dans `agent_executions` avec latence, agent, version du prompt et tokens/coût si LLM actif.
