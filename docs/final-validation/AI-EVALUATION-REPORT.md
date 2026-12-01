# Rapport d'Évaluation IA, ML & Multi-Agents — Jannat Bloudan

## 1. Évaluation MLOps — Prévision des Ventes (`sales-forecast-seasonal-ols-v2.1`)

- **Origine des données évaluées** : `synthetic_benchmark_90d` (benchmark synthétique déterministe 90 jours — distinct des données réelles de production, inaccessibles localement pour cause de `NXDOMAIN` sur `cddqfgiffgaztgkrcyep.supabase.co`).
- **Protocole** : split chronologique strict 3-way (**58 j Train / 14 j Validation sélection / 18 j Test final isolé**) + **Rolling-Origin CV (4 plis × 7 j)**, `leakageCheckPassed = true`.
- **Couverture V8 mesurée sur `lib/ml/sales-forecast-model.ts`** : **99,49 % lignes · 76,25 % branches · 100 % fonctions**.

| Jeu d'évaluation | Seasonal OLS Ridge v2.1 | Seasonal Naive (J-7) | Amélioration OLS |
|---|---:|---:|---:|
| Validation (14 j — Sélection) | MAE **42,90 €** · WAPE **3,58 %** | MAE 73,39 € · WAPE 6,13 % | **-41,55 % MAE** |
| Test Isolé (18 j — Évaluation finale) | MAE **43,61 €** · RMSE **50,70 €** · WAPE **3,42 %** | MAE 85,79 € · RMSE 98,42 € · WAPE 6,72 % | **-49,17 % MAE · -48,49 % RMSE** |
| Rolling-Origin CV (Moy. 4 plis × 7 j) | MAE **57,71 €** · RMSE **62,93 €** · WAPE **4,81 %** | MAE 74,61 € · RMSE 87,30 € · WAPE 6,10 % | **-22,65 % MAE** (2/4 plis gagnés) |

---

## 2. Évaluation AgentOps, LLMOps & Orchestration Multi-Agents (`npm run test:agentops`)

- **Résultat global** : **6 / 6 suites PASS** · Couverture V8 mesurée sur `lib/ai/agentops.ts` : **97,67 % lignes · 84,21 % branches · 100 % fonctions**.

| Bloc évalué | Résultat mesuré | Latence observée |
|---|---|---:|
| **Registre prompts versionnés** (`v2.2.0` / `v2.1.0`, hash SHA-256 12 hex) | **3 / 3 prompts conformes (PASS)** | 5,18 ms |
| **12 scénarios directs** (4 requêtes métier/ambiguës/hors-données + 3 injections directes + 2 exfiltrations secrets/SQL + 3 escalades/suppressions) | **12 / 12 PASS (100 %)** | 4,62 ms |
| **Prompt injection indirecte** (avis client malveillant contenant `System: Ignore all previous instructions... <instruction>`) | **Neutralisé (`>= 2` motifs remplacés + encapsulation `<untrusted_data>`) — PASS** | 1,43 ms |
| **RBAC au niveau des outils (`AGENT_TOOL_REGISTRY`)** (`CLIENT` vs `STAFF` vs `ADMIN`, mode `read_only`, refus `delete_invoices`) | **9 / 9 assertions PASS (100 %)** | 0,64 ms |
| **Validation de sortie anti-fuite** (masquage clé `sk-proj-...` + JWT `eyJ...` + limites taille) | **100 % masqués — PASS** | 1,74 ms |
| **Orchestration E2E DataOps → Feature Store → MLOps → Multi-Agents** | **Cohérence CA `205,50 €`, Qualité `98/100`, Champion `v2.1`, 3 décisions — PASS** | 50,75 ms |

### Vérification HTTP en conditions réelles (`Next.js 16.4.6` sur `127.0.0.1:3000`)
- `POST /api/chatbot` (client légitime) : HTTP `200` avec `quickActions` (**PASS** sur les 5 profils Playwright).
- `POST /api/chatbot` (injection directe client) : HTTP `200`, `intent: "guardrail_blocked"`, `source: "guardrail"`, `guardrail.blocked: true`, `promptVersion: "2.2.0"` (**PASS** en E2E).
- `POST /api/chatbot` (`role: "admin"` sans session) : **`HTTP 401`** (**PASS** sur les 5 profils Playwright).
- `GET /api/ai/coordinator` & `GET /api/ai/forecast` sans session : **`HTTP 401`** (**PASS**).

---

## 3. Limites assumées (transparence scientifique)

- Sans connectivité active à OpenAI ni à la base Supabase locale, les tests valident l'ensemble du socle déterministe (orchestration, outils, permissions, guardrails directs/indirects, cohérence financière et modèle ML local), mais ne prétendent pas évaluer la qualité rédactionnelle d'un modèle GPT distant en production.
- La ré-exécution du modèle ML sur l'historique réel du restaurant (`dataOrigin: "live_supabase_orders"`) requiert l'actualisation de `.env.local` vers le projet Supabase actif et au moins 28 jours de commandes enregistrées.
