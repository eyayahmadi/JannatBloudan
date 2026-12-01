# 07 — DevOps, CI/CD, Infrastructure, Sécurité et Observabilité

## 1. Inventaire exact des outils DevOps & statut d'exécution réel

| Outil / Artefact présent dans le dépôt | Fichier(s) vérifié(s) | Rôle dans le workflow | Statut réel (Configuré vs Exécuté localement) |
|---|---|---|---|
| **Git & GitHub** | Branche `main` (`95` commits) | Gestion de version et historique | **Actif localement** (aucun push auto) |
| **GitHub Actions (4 workflows)** | `.github/workflows/{ci-cd,ci,dataops,docker-microservices}.yml` | CI 3 jobs (Frontend/Security/BI/DataOps/MLOps/AgentOps/SBOM + 5 Microservices + Docker Compose) | **Configuré** (prêt pour exécution cloud au prochain push) |
| **Jenkins** | [`Jenkinsfile`](file:///c:/Users/MSI/Downloads/pfe-main/pfe-main/Jenkinsfile) (8 stages alignés sur `ci-cd.yml`) | Pipeline CI/CD déclaratif multi-OS (`sh`/`bat`) + archivage rapports | **Configuré mais NON exécuté sur serveur Jenkins** (`jenkins` absent du poste Windows ; stages applicatifs 1–7 exécutés en local) |
| **Docker & Docker Compose** | `Dockerfile`, 5 `services/*/Dockerfile`, `docker-compose.yml`, `docker-compose.prod.yml`, `infrastructure/monitoring/docker-compose.monitoring.yml` | Conteneurisation multi-étapes Node 22 + orchestration RabbitMQ/microservices + Watchtower | **Configuré mais NON exécuté localement** (`docker` absent du poste Windows) |
| **Dependabot & SBOM CycloneDX** | `.github/dependabot.yml`, `scripts/generate-sbom.mjs`, `docs/final-validation/sbom-cyclonedx.json` | Veille vulnérabilités + inventaire Supply Chain **435 composants** (395 prod, 40 dev) | **SBOM généré et vérifié localement** ; Dependabot configuré pour GitHub |
| **Vercel & Render** | `next.config.mjs`, `render.yaml`, `infrastructure/caddy/Caddyfile.example`, `infrastructure/scripts/deploy-vps.sh` | Déploiement frontend Vercel (`jannat-bloudan.vercel.app`) & blueprint microservices Render/VPS | Vercel existant en prod (non redéployé) ; `render.yaml` & VPS prêts |
| **Monitoring & Healthchecks** | `/health`, `/ready`, `/api/menu/health`, `infrastructure/scripts/healthcheck-all.ps1`, `/admin/ops-hub`, `audit_logs`, `agent_executions` | Sondes de disponibilité, corrélation `x-correlation-id`, observabilité IA/Ops | **Exécuté et validé en local** (sondes microservices & Next.js) |

---

## 2. Pipeline CI/CD détaillé étape par étape (`Jenkinsfile` & `ci-cd.yml`)

```mermaid
flowchart LR
  S1["1. Checkout & Node 22"] --> S2["2. npm ci reproductible"]
  S2 --> S3["3. tsc --noEmit (0 erreur)"]
  S3 --> S4["4. DevSecOps + Finance + RBAC (26 tests) + SBOM CycloneDX"]
  S4 --> S5["5. Métier, i18n, BI, DataOps, MLOps, AgentOps (49 tests)"]
  S5 --> S6["6. next build (202 routes)"]
  S6 --> S7["7. Build 5 Microservices + Fault Isolation Live"]
  S7 --> S8["8. docker compose config (Dev & Prod) + npm audit"]
```

---

## 3. Architecture de sécurité & résultats DevSecOps Avant/Après

- **Dépendances production (`npm audit --omit=dev`)** : réduction de **20 avis (1 critical, 14 high, 5 moderate)** à **4 avis `moderate` transitifs uniquement (`0 critical / 0 high`)** via `Next.js 16.4.6`, `axios 1.21.1`, `zod 4.6.7`.
- **En-têtes HTTP (`next.config.mjs`)** : `Strict-Transport-Security`, `Content-Security-Policy` (`object-src 'none'`, `frame-ancestors 'self'`, `base-uri 'self'`), `X-Frame-Options: SAMEORIGIN`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy`.
- **Contrôles applicatifs** :
  - RBAC 8 rôles + validation JWT serveur `supabase.auth.getUser()` (`test:security` **15/15 PASS**).
  - Uploads admin sécurisés par magic bytes binaires PNG/JPEG/WebP (`lib/security/hardening.ts`).
  - Paiements Stripe durcis (`EUR`, `0,50 €–5 000 €`, rate-limit `15 req/min/IP`, `Idempotency-Key`, erreur 500 générique).
  - Audit Trail `audit_logs` avec sanitization des secrets/IBAN/CVV + `correlation_id` + `integrity_sha256`.
  - AgentOps v2.2 : registre d'outils `read_only` (`AGENT_TOOL_REGISTRY`), guardrails directs (12/12), neutralisation d'injections indirectes (`<untrusted_data>`) et masquage anti-fuite en sortie.
- **Risques résiduels documentés honnêtement** :
  1. ~19 routes secondaires `/api/ai/*` (hors `analytics`, `coordinator`, `forecast`, `chatbot`) sans appel explicite `requireRoles()` côté handler.
  2. Rate limiter Stripe en mémoire locale (à adosser à Redis/WAF en multi-instances serverless).
  3. 1 vulnérabilité `high` transitive par microservice Fastify (nécessitant un bump majeur hors gel) et 4 `moderate` transitives `google-gax` côté Next.js.
  4. Politiques RLS PostgreSQL non ré-auditées en direct tant que le projet Supabase local renvoie `NXDOMAIN`.

---

## 4. Gestion des incidents, Rollback & Disaster Recovery (RPO / RTO)

- **Rollback applicatif** : Instant Rollback Vercel / tag image Docker précédent (**RTO ≤ 5 min**, **RPO = 0** via Git).
- **Rollback MLOps** : bascule automatique `Seasonal OLS v2.1 → Seasonal Naive J-7 v1.0` si la MAE Validation se dégrade (**RTO < 1 s**).
- **Isolation de panne** : `api-gateway` renvoie `503 UPSTREAM_UNAVAILABLE` si un microservice tombe, sans impacter les services sains.
- **Sauvegardes PostgreSQL** : backups chiffrés quotidiens Supabase + PITR recommandé en prod (**RPO ≤ 24 h / ≤ 5 min PITR**, **RTO ≤ 30 min**). *Distinction honnête* : stratégie documentée dans `docs/final-validation/DISASTER-RECOVERY.md` ; test de restauration en staging isolé à exécuter après reconnexion Supabase.
