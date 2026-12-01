# 16 — DevOps, DevSecOps, AgentOps & LLMOps

> Documentation technique complète des pipelines CI/CD, de la conteneurisation, des contrôles de sécurité OWASP/Supply Chain, de l'observabilité et des preuves réelles d'exécution (distinguant clairement ce qui a été exécuté localement vs ce qui est prêt pour un runner Docker/Jenkins).

---

## 1. Pipelines CI/CD : Jenkinsfile (8 Stages) & GitHub Actions (3 Jobs)

| Stage `Jenkinsfile` | Équivalent `.github/workflows/ci-cd.yml` | Commandes exactes | Exécution locale vérifiée |
|---|---|---|---|
| **1. Checkout & Env** | `actions/checkout@v4` + Node `22` | `node -v && npm -v` | **Exécuté (PASS)** |
| **2. Reproducible Install** | `npm ci` | `npm ci --prefer-offline --no-audit` | **Exécuté (PASS)** |
| **3. Static Analysis** | `npm run typecheck` | `tsc --noEmit` | **Exécuté (0 erreur)** |
| **4. DevSecOps & SBOM** | `test:devsecops` + `test:financial` + `test:security` + `security:sbom` + `npm audit --omit=dev --audit-level=high` | 26 tests + SBOM CycloneDX 1.5 (`435` comp.) + Audit `0 Crit / 0 High` | **Exécuté (PASS)** |
| **5. Métier/BI/Data/ML/AgentOps** | `test:tax`..`test:agentops` | 9 suites (49 tests) | **Exécuté (PASS)** |
| **6. Production Build** | `npm run build` | `next build` (`202/202` routes en `11,2 s`) | **Exécuté (PASS)** |
| **7. Microservices & Fault** | Build 5 Fastify + `test:microservices:fault` | `tsc` × 5 + kill live `reservation-service` (`503` isolé) | **Exécuté (PASS 2,43 s)** |
| **8. Docker Compose Validation** | `docker-compose-validation` job | `docker compose config` (dev & prod) | **Non exécuté localement** *(binaire `docker` absent du poste Windows ; fichiers validés manuellement et prêts pour GitHub Actions)* |

*(Note transparence : `jenkins`, `docker`, `k6` et `eslint` ne sont pas installés sur le poste Windows local ; `eslint` n'est pas configuré comme stage bloquant dans `Jenkinsfile`/`ci-cd.yml`.)*

---

## 2. Conteneurisation & Déploiement Microservices (`docker-compose.yml` + `render.yaml`)
- Réseau bridge isolé `jannat_net`, `restart: unless-stopped`, **healthchecks HTTP `wget`** toutes les `15 s` sur les 5 microservices (`8080`, `3001`..`3004`) et `rabbitmq-diagnostics -q ping` toutes les `10 s` sur RabbitMQ `3.13-management-alpine` (`5672`/`15672`) avec volume persistant `rabbitmq_data`.
- `next.config.mjs:10` active conditionnellement `output: "standalone"` uniquement lorsque `DOCKER_BUILD === "1"` afin de préserver la compatibilité Turbopack sur Vercel.

---

## 3. Contrôles DevSecOps & Supply Chain (Avant / Après Clôture)

| Contrôle DevSecOps | Avant clôture (`next@16.2.6`) | Après clôture (`next@16.4.6`) | Preuve |
|---|---:|---:|---|
| **`npm audit --omit=dev` Critical** | `1` (`next < 16.2.11`) | **`0` (-100 %)** | Upgrade ciblé `next@16.4.6`, `axios@1.21.1`, `zod@4.6.7` sans `--force` |
| **`npm audit --omit=dev` High** | `14` | **`0` (-100 %)** | Idem |
| **`npm audit --omit=dev` Moderate** | `5` | **`4`** *(risque résiduel accepté : chaîne transitive `@google-cloud/translate → google-gax`)* | Documenté dans `docs/final-validation/` |
| **En-têtes HTTP (`next.config.mjs`)** | `4` en-têtes | **`7` en-têtes** (+ `HSTS`, `CSP`, `Permissions-Policy`) | `next.config.mjs:40-56` |
| **Supply Chain SBOM & Dependabot** | Aucun | **CycloneDX 1.5 (`435` composants)** + `.github/dependabot.yml` | `docs/final-validation/sbom-cyclonedx.json` |
| **Hardening API & Uploads** | MIME seul, Stripe sans RL/idempotence | `validateImageMagicBytes`, `checkSlidingWindowRateLimit`, Stripe EUR + `Idempotency-Key`, `sanitizeAuditMetadata` + SHA-256 | `lib/security/hardening.ts` (V8 **96,59 %**) |

---

## 4. AgentOps, LLMOps & Observabilité
- **Versionnement prompts** : `PROMPT_REGISTRY` (`v2.2.0` / `v2.1.0`) avec empreinte `sha12`.
- **Registre d'outils** : `AGENT_TOOL_REGISTRY` (`8` outils strictement `read_only`, `deny-by-default`).
- **Guardrails** : blocage direct (`guardAgentInput`), neutralisation indirecte (`sanitizeUntrustedContextData`), nettoyage sortie (`validateAgentOutput`).
- **Observabilité** : table `public.agent_executions` (latence ms, statut `success|blocked|error`, `user_id`), console `/admin/ops-hub` (santé services, qualité 4D, drift MLOps, matrice fiscale DE) et journal `public.audit_logs` (`correlation_id` + `integrity_sha256`).
- **Diagrammes associés** : `diagrammes/devops-security/OPS-01-cicd-jenkins-github-gates.mmd`, `SEC-01-rbac-rls-trust-boundaries.mmd`, `diagrammes/architecture/ARCH-13-devops-devsecops.mmd`.
