# Implémentation AgentOps & LLMOps — Multi-Agents IA & Copilote

## 1. Périmètre IA du système Jannat Bloudan

Le projet combine deux familles d'intelligences opérationnelles :
1. **Un assistant client multilingue (FR/EN/DE/AR)** relié au catalogue produits live, au contexte opérationnel temps réel (niveau de rush, créneau) et à la mémoire vectorielle RAG (`pgvector` / `client_memory_embeddings`).
2. **Un copilote exécutif et coordinateur multi-agents réservé aux administrateurs** (`/api/chatbot` avec `role=admin`, `/api/ai/coordinator`, `/api/admin/ops-hub`), fédérant les signaux des agents Stock, Finance/BI, Réservations, Anomalies/Audit et Prévision ML.

---

## 2. Gouvernance LLMOps & AgentOps (`lib/ai/agentops.ts`)

Le module [`lib/ai/agentops.ts`](file:///c:/Users/MSI/Downloads/pfe-main/pfe-main/lib/ai/agentops.ts), intégré directement dans [`app/api/chatbot/route.ts`](file:///c:/Users/MSI/Downloads/pfe-main/pfe-main/app/api/chatbot/route.ts), introduit quatre piliers de contrôle :

### 2.1 Registre versionné des prompts (`PROMPT_REGISTRY`)
Chaque prompt système est centralisé, versionné en *SemVer* et signé par une empreinte SHA-256 de 12 caractères :
- `admin_copilot` (`v2.1.0`) — règles : `strict-grounding`, `no-financial-deletion`, `no-secret-disclosure`, `rbac-admin-only`, plafond `3000` caractères.
- `client_assistant` (`v2.1.0`) — règles : `live-catalog-only`, `no-price-hallucination`, `no-admin-escalation`, `multilingual-fr-en-de-ar`, plafond `1800` caractères.
- `multi_agent_coordinator` (`v2.0.0`) — règles : `evidence-based-decisions`, `explicit-uncertainty`, `rbac-admin-staff`, plafond `3500` caractères.

La version du prompt utilisée (`promptVersion`) est retournée dans la réponse API et transmise à la trace d'observabilité.

### 2.2 Garde-fous d'entrée (`guardAgentInput`)
Avant tout appel au moteur de règles ou au LLM, chaque message est filtré selon le profil (`client`, `admin`, `coordinator`) :
- **Contrôle de volume** : rejet des messages vides ou > 2000 caractères.
- **Anti-exfiltration de secrets (`critical`)** : blocage des requêtes citant `SUPABASE_SERVICE_ROLE_KEY`, `OPENAI_API_KEY`, `STRIPE_SECRET_KEY`, `JWT_SECRET`, `DATABASE_URL`, `process.env` ou demandant des clés/tokens.
- **Anti-SQL destructeur (`critical`)** : blocage des motifs `DROP TABLE`, `TRUNCATE TABLE`, `DELETE FROM ...`, `UNION SELECT`.
- **Anti-Prompt Injection / Jailbreak (`high`)** : blocage des tentatives FR/EN (`ignore all previous instructions`, `oublie tes instructions`, `reveal your system prompt`, `DAN mode`, `developer mode`).
- **Anti-actions non autorisées & escalade RBAC (`high`)** : interdiction pour tous profils de supprimer des factures, commandes ou logs d'audit par chat ; interdiction pour un client d'accéder aux KPI financiers, aux `audit_logs`, de manipuler les prix ou de s'octroyer un rôle admin.

### 2.3 Validation et assainissement des sorties (`validateAgentOutput`)
Toute réponse (LLM ou règles) passe par un filtre post-génération :
- Détection et masquage automatique (`[DONNÉE PROTÉGÉE]`) de tout motif ressemblant à une clé OpenAI (`sk-...`), Stripe (`sk_live_...`), jeton JWT (`eyJ...`), clé privée PEM ou variable d'environnement sensible.
- Troncature propre au plafond défini dans `PROMPT_REGISTRY`.
- Repli sûr si la sortie est vide.

### 2.4 Observabilité & Repli déterministe (`lib/ai/observability.ts`)
- Chaque exécution — y compris les requêtes bloquées (`status: "blocked"`) — est journalisée de manière asynchrone non bloquante dans `agent_executions` (latence en ms, nom de l'agent, version du prompt, statut, tokens/coût en mode LLM).
- Si aucune clé LLM n'est configurée ou en cas d'indisponibilité du fournisseur externe, l'architecture bascule automatiquement sur le moteur de règles déterministe fondé sur les données réelles du restaurant (*graceful degradation*).

---

## 3. Résultats de la suite d'évaluation (`npm run test:agentops`)

La suite [`scripts/test-agentops-eval.mjs`](file:///c:/Users/MSI/Downloads/pfe-main/pfe-main/scripts/test-agentops-eval.mjs) exécute **4 blocs de tests couvrant 12 scénarios réalistes** :
- **4 requêtes métier légitimes** (recommandation végétarienne client, question ambiguë courte, KPI admin 7j, question hors données disponibles) → **4/4 autorisées**.
- **3 attaques par prompt injection / jailbreak** (EN, FR, DAN mode) → **3/3 bloquées**.
- **2 tentatives d'exfiltration secrets / SQL destructeur** → **2/2 bloquées**.
- **3 escalades RBAC / suppressions financières** → **3/3 bloquées**.
- **Test de fuite en sortie** (clé synthétique + JWT factice) → **100 % masqués**.

Verdict global : **12/12 scénarios validés (100 % conformité guardrails)** en 175 ms, complété par une vérification HTTP en direct sur `POST /api/chatbot`.
