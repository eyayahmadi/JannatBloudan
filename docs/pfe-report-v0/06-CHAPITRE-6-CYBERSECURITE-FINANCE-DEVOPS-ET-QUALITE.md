# Chapitre 6 — Cybersécurité, Intégrité Financière, DevOps et Assurance Qualité

## 1. Cybersécurité applicative & Supply Chain (OWASP · DevSecOps)

### 1.1 Réduction des vulnérabilités de production (`npm audit --omit=dev`)
Appliquée par mises à jour compatibles **sans `--force`** (`Next.js 16.2.6 → 16.4.6`, `axios → 1.21.1`, `zod 3.25.76 → 4.6.7`) :

| Sévérité | Avant finalisation (`next@16.2.6`) | Après finalisation (`next@16.4.6`) | Réduction |
|---|---:|---:|---:|
| **Critical** | **1** (`next < 16.2.11`) | **0** | **-100 %** |
| **High** | **14** | **0** | **-100 %** |
| **Moderate** | **5** | **4** *(chaîne transitive interne `@google-cloud/translate → google-gax → rimraf → glob → minimatch`)* | **-20 %** |
| **Total** | **20** | **4 (`0 Critical / 0 High`)** | **-80 %** |

*(Côté 5 microservices Fastify, chacun affiche `0 critical`, `1 high` et `3 moderate` transitifs nécessitant un bump majeur — documenté honnêtement sans forcer de rupture avant soutenance.)*

### 1.2 Contrôles OWASP Top 10 / API Top 10 & Supply Chain vérifiés
- **En-têtes HTTP (`next.config.mjs`)** : `Strict-Transport-Security`, `Content-Security-Policy` (`object-src 'none'`, `frame-ancestors 'self'`, `base-uri 'self'`), `X-Frame-Options: SAMEORIGIN`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy`.
- **Authentification & RBAC/IDOR** : validation session serveur `supabase.auth.getUser()`, 8 rôles canoniques, 100 % des routes sensibles protégées (`test:security` **15/15 PASS**, E2E HTTP `401` sur 5 profils), anti-IDOR `verifyBearer` dans `auth-service`, allowlist SQL dans `menu-service`.
- **Sécurité des uploads (`lib/security/hardening.ts`)** : vérification binaire des **magic bytes** (PNG `89 50 4E 47`, JPEG `FF D8 FF`, WebP `RIFF....WEBP`) bloquant les fichiers SVG/HTML falsifiés, taille plafonnée à 5 Mo, erreurs 500 assainies.
- **Protection Stripe & anti-abus** : `POST /api/payments/stripe` limité à `EUR`, borné `[0,50 € ; 5 000 €]`, protégé par un rate limiter en fenêtre glissante (`15 req/min/IP`) et supportant `Idempotency-Key`.
- **Audit Trail SHA-256 (`lib/caisse/audit.ts`)** : assainissement récursif des métadonnées (masquage `password`, `token`, `iban`, `cvv`, `client_secret`) + ajout `correlation_id` et `integrity_sha256` dans `audit_logs.metadata`.
- **Software Supply Chain** : **SBOM CycloneDX 1.5** généré dans [`docs/final-validation/sbom-cyclonedx.json`](file:///c:/Users/MSI/Downloads/pfe-main/pfe-main/docs/final-validation/sbom-cyclonedx.json) (**435 composants** : 395 prod, 40 dev) + [`.github/dependabot.yml`](file:///c:/Users/MSI/Downloads/pfe-main/pfe-main/.github/dependabot.yml) (root + 5 microservices + GitHub Actions).

---

## 2. Intégrité financière & Contexte réglementaire allemand

### 2.1 Règles financières vérifiées par tests
- **Exactitude monétaire en centimes entiers (`lib/tax/calculate-tax.ts`)** : couverture V8 **100 % lignes**, garantissant $\text{HT} + \text{TVA} = \text{TTC}$ au centime exact pour les taux allemands **19 %** (sur place) et **7 %** (à emporter).
- **Idempotence & paiements fractionnés (`lib/caisse/process-payment.ts`)** : rejet `409` des factures annulées/remboursées, retour idempotent sur facture déjà `paid`, contrôle de somme multi-moyens (`cash`, `card`, `online`, `wallet`, `hospitality`), plafonnement des remises (jamais de total négatif).

### 2.2 Positionnement réglementaire honnête (Erfurt, Allemagne)
Matérialisé dans [`lib/compliance/de-fiscal-readiness.ts`](file:///c:/Users/MSI/Downloads/pfe-main/pfe-main/lib/compliance/de-fiscal-readiness.ts) et [`FINANCIAL-INTEGRITY-REPORT.md`](file:///c:/Users/MSI/Downloads/pfe-main/pfe-main/docs/final-validation/FINANCIAL-INTEGRITY-REPORT.md) :
- **Couvert techniquement** : calcul TVA 19 %/7 % (UStG), socle de traçabilité `audit_logs` + SHA-256, réconciliation DataOps, minimisation PII (RGPD/DSGVO).
- **Exigences externes hors périmètre PFE (non simulées)** : l'exploitation fiscale légale d'une caisse électronique en Allemagne (**KassenSichV**, § 146a AO) requiert obligatoirement l'intégration d'une **TSE certifiée BSI** (ex. Fiskaly Cloud TSE / Swissbit), l'export normalisé **DSFinV-K**, l'archivage **GoBD 10 ans** et la validation par un *Steuerberater* / DPO. Le projet ne crée **aucune fausse TSE** et expose explicitement `tseSignature: null` dans son aperçu conceptuel `dsfinvk-preview-v0`.

---

## 3. DevOps, CI/CD, Observabilité et Reprise après Incident (DRP)

- **Pipelines unifiés** : [`Jenkinsfile`](file:///c:/Users/MSI/Downloads/pfe-main/pfe-main/Jenkinsfile) (8 stages) et [`.github/workflows/ci-cd.yml`](file:///c:/Users/MSI/Downloads/pfe-main/pfe-main/.github/workflows/ci-cd.yml) (3 jobs) couvrant Checkout, `npm ci`, `typecheck`, `test:devsecops`, `test:financial`, `test:security`, `security:sbom`, tests métier/BI/DataOps/MLOps/AgentOps, `next build`, build 5 microservices + `test:microservices:fault` et validation `docker compose config`.
- **Transparence d'exécution locale** : sur le poste Windows d'évaluation, les stages applicatifs 1 à 7 ont été **exécutés et validés localement** ; `jenkins`, `docker`, `k6` et `eslint` n'étant pas installés sur ce poste, leur exécution native n'est **pas revendiquée** et fait l'objet de procédures prêtes pour un hôte CI/Docker.
- **Observabilité** : en-têtes `x-correlation-id`, endpoints `/health`, `/ready`, `/api/menu/health`, tables `audit_logs` et `agent_executions`, console `/admin/ops-hub` et sonde `infrastructure/scripts/healthcheck-all.ps1`.
- **Backup & Disaster Recovery** ([`DISASTER-RECOVERY.md`](file:///c:/Users/MSI/Downloads/pfe-main/pfe-main/docs/final-validation/DISASTER-RECOVERY.md)) : objectifs adaptés à une PME restauration (**RPO ≤ 24 h / ≤ 5 min PITR**, **RTO ≤ 30 min** DB, **≤ 5 min** app/microservices, rollback ML instantané `< 1 s`). Distinction explicite entre stratégie documentée et test de restauration staging à exécuter après reconnexion Supabase.

---

## 4. Campagne de tests, Couverture V8, E2E multi-navigateurs & Charge locale

| Dimension de validation | Périmètre & Outil | Résultat réel mesuré |
|---|---|---|
| **Compilation & Typage** | `tsc --noEmit` + `next build` (`Next.js 16.4.6`) + 5 microservices `tsc` | **0 erreur TS · 202 / 202 routes (11,2 s) · 5/5 microservices** |
| **Suite automatisée (`test:all`)** | 12 suites Node Test Runner (DevSecOps 5, Finance 6, Tax 3, Invoice 5, Ticket 7, RBAC 15, Menu/i18n 7, BI 5, Ops 4, DataOps 7, MLOps 5, AgentOps 6, Fault-Isolation 1) | **76 / 76 PASS (100 %)** |
| **Couverture de code V8 réelle** *(distincte du taux de réussite)* | `node --experimental-test-coverage` sur les **9 modules cœur instrumentés** (`tax`, `ml`, `agentops`, `ops`, `bi`, `lineage`, `hardening`, `customer-display`, `devsecops-scan`) | **97,56 % lignes · 68,15 % branches · 100,00 % fonctions** |
| **Playwright E2E (5 profils navigateurs)** | `api-security.spec.ts` + `pfe-critical-workflows.spec.ts` sur `Chromium`, `Mobile Chrome`, `WebKit 26.4` (`mobile-safari`, `mobile-small`, `tablet`) | **96 / 100 PASS** : **20/20 Chromium**, **20/20 Mobile Chrome**, **56/60 WebKit** (4 notifications WebKit d'annulation de `fetch` de fond lors des `page.reload()` ; 100 % des tests RTL, mobile 375px/390px, RBAC 401 et guardrail live réussis) |
| **Charge locale contrôlée (`127.0.0.1:3000`)** | `scripts/load-test.mjs` sur `Next.js 16.4.6` (10 / 50 / 100 VU sur `/`, `/menu`, `/table/1/menu`, `/login`) | **10 461 requêtes · 0 % erreur** (p95 `/menu` = **54,8 ms** à 10 VU, **328,2 ms** à 100 VU ; API Gateway mesurée jusqu'à **1 218 req/s**, p95 **116,6 ms**, 0 % erreur) |

### Synthèse Qualité ISO/IEC 25010 & Accessibilité WCAG 2.2 *(référentiels d'analyse sans certification)*
Les 8 caractéristiques d'ISO/IEC 25010 (Adéquation fonctionnelle, Performance, Compatibilité, Utilisabilité, Fiabilité, Sécurité, Maintenabilité, Portabilité) sont soutenues par des preuves chiffrées reproductibles ; côté UX/accessibilité, l'usage des primitives **Radix UI** (navigation clavier, rôles ARIA, gestion du focus modales), le support natif **FR/EN/DE/AR + RTL** et l'absence de débordement horizontal sur `375 px` / `390 px` assurent une solide base ergonomique multi-terminaux.
