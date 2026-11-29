# Audit Technique Initial — Système d'Information Jannat Bloudan

**Projet** : Système d'information intégré ERP / POS / QR / BI / IA Multi-Agents — Restaurant **Jannat Bloudan** (Erfurt, Allemagne)  
**Spécialité** : Ingénierie Informatique — Business Intelligence (BI)  
**Périmètre audité** : Dépôt local (`pfe-main/`), sans déploiement distant, sans migration destructive et sans modification des données réelles de production.

---

## 1. Inventaire de l'architecture et des technologies constatées

| Couche | Technologies & Versions vérifiées | Rôle dans le système |
|---|---|---|
| **Application Web & API** | Next.js `16.2.6` (App Router, Turbopack), React 19, TypeScript strict (`tsc --noEmit`), Tailwind CSS, Radix UI | Portail public multilingue (FR/EN/DE/AR + RTL), Menu QR Tables, POS/Caisse, KDS (Cuisine/Bar/Chicha), Administration ERP, BI Studio, Ops Hub |
| **Microservices découplés** | 5 services Fastify / TypeScript (`api-gateway`, `auth-service`, `menu-service`, `order-service`, `reservation-service`), OpenAPI/Swagger, RabbitMQ | Découplage métier, résilience par isolation de panne (`503 UPSTREAM_UNAVAILABLE`), conteneurisation Docker & Render |
| **Base de données & Vectoriel** | PostgreSQL / Supabase (RLS + RBAC 8 rôles), `pgvector` (`client_memory_embeddings`, 1536 dims) | Persistance transactionnelle ERP, journal d'audit immuable (`audit_logs`), observabilité IA (`agent_executions`), mémoire RAG |
| **Business Intelligence & DataOps** | `lib/bi/bi-engine.ts`, `lib/ops/devops-dataops-mlops.ts`, `lib/dataops/lineage.ts`, `infrastructure/dataops/pipeline.config.json` | Collecte multi-tables ERP, qualité 4D, lignage, réconciliation financière, matrice BCG Menu Engineering, visualisations dynamiques |
| **ML & Systèmes Multi-Agents IA** | `lib/ml/sales-forecast-model.ts`, `lib/ai/agentops.ts`, `lib/ai/observability.ts`, `/api/ai/*`, `/api/chatbot` | Prévision des ventes (Seasonal OLS Ridge vs Naive J-7), détection d'anomalies Z-score, coordinateur multi-agents, copilote exécutif & chatbot client |
| **DevOps, Tests & Qualité** | GitHub Actions (`.github/workflows/ci-cd.yml`), `Jenkinsfile`, Docker Compose (`dev`, `prod`, `monitoring`), Node Test Runner, Playwright, k6 / `load-test.mjs` | Intégration continue, tests unitaires, sécurité RBAC, tests E2E navigateur, tests de charge HTTP |

---

## 2. Classification honnête par domaine avant finalisation

Conformément à la méthodologie d'audit, chaque domaine a été classifié selon son état réel avant l'exécution de la phase de finalisation :

| Domaine | État initial constaté | Écarts identifiés lors de l'audit | Action engagée durant la finalisation |
|---|---|---|---|
| **ERP / POS / QR / i18n (4 langues)** | **Opérationnel et vérifié** | Synchronisation menu multi-interfaces et traductions FR/EN/DE/AR déjà corrigées et testées (`7/7 PASS`) | Préservé intact et re-validé en non-régression |
| **Architecture Microservices (5 services)** | **Opérationnel et vérifié** | Correctifs SQL allowlist, IDOR auth-service et fault-isolation déjà en place (`tsc` 0 erreur, `1/1 PASS`) | Préservé intact et re-validé en live |
| **Business Intelligence (BI Studio)** | **Opérationnel et vérifié** | Moteur 5 KPI × 8 dimensions × 10 graphiques, BCG et NLG déjà fonctionnels (`5/5 PASS`) | Relié au lignage DataOps formel |
| **DevOps & CI/CD** | **Opérationnel (local) / non exécuté sur GitHub distant** | `Jenkinsfile` + `.github/workflows/ci-cd.yml` + `npm run test:all` ; duplication mineure `ci.yml` / `ci-cd.yml` | Pipeline unifié documenté ; activation GitHub après push manuel |
| **DataOps & Lignage** | **Partiellement implémenté** | `pipeline.config.json` v1.0.0 limité à 5 sources et qualité 4D présente dans Ops Hub, mais absence de graphe de lignage formel (PII/SLA/RBAC) et de réconciliation financière commandes/paiements testée | Implémentation de `lib/dataops/lineage.ts`, mise à jour `pipeline.config.json` v2.0.0 et suite `test:dataops` (`6/6 PASS`) |
| **MLOps (Prévision des ventes)** | **Partiellement implémenté (données synthétiques aléatoires)** | `/api/ai/forecast/route.ts` générait des ventes via `Math.random()` sans split chronologique, sans baseline ni protection RBAC | Remplacement complet par `lib/ml/sales-forecast-model.ts` (split 80/20 strict, Seasonal OLS vs Naive J-7, MAE/RMSE/WAPE, rollback champion, drift, RBAC) + `test:mlops` (`5/5 PASS`) |
| **LLMOps / AgentOps** | **Partiellement implémenté** | Observabilité `agent_executions` et RBAC admin existaient, mais absence de registre versionné des prompts, de garde-fous anti-injection et de validation anti-fuite en sortie | Création de `lib/ai/agentops.ts`, intégration dans `/api/chatbot`, suite d'évaluation 12 scénarios `test:agentops` (`4/4 PASS`) |
| **DevSecOps** | **Implémenté mais non consolidé** | En-têtes HTTP présents (sans HSTS), 15 tests RBAC présents, mais pas de scan statique automatisé des secrets ni d'audit des dépendances documenté | Ajout HSTS (`next.config.mjs`), création `scripts/devsecops-scan.mjs` (`5/5 PASS`), exécution réelle de `npm audit --omit=dev` |
| **Connectivité Supabase locale** | **Nécessite intervention / contexte réseau local** | L'hôte Supabase configuré dans `.env.local` renvoie `ENOTFOUND` depuis la résolution DNS de ce poste Windows local | Documenté en toute transparence dans `MANUAL-ACTIONS.md` ; fallbacks locaux honnêtes explicitement étiquetés |

---

## 3. Contraintes de préservation vérifiées

- Aucune migration destructive exécutée ; aucun ancien script de seed relancé.
- Aucune donnée réelle du restaurant modifiée ou supprimée.
- Aucun `git push` automatique ni déploiement Vercel déclenché.
- Compatibilité totale maintenue avec les 202 routes Next.js et les 5 microservices Fastify.
