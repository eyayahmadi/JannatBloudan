# Comparatif de Sécurité Avant / Après — Jannat Bloudan

## 1. Audit des dépendances de production (`npm audit --omit=dev`)

| Indicateur | Avant clôture (`next@16.2.6`) | Après clôture (`next@16.4.6`) | Écart |
|---|---:|---:|---:|
| Vulnérabilités **Critical** | **1** (`next < 16.2.11`) | **0** | **-100 %** |
| Vulnérabilités **High** | **14** (`axios`, `zod`, `sharp`, `postcss`, `deepl-node`, `adm-zip`, `@grpc/grpc-js`, `brace-expansion`, `browserslist`, `follow-redirects`, `form-data`, `nanoid`, `protobufjs`, `source-map-js`) | **0** | **-100 %** |
| Vulnérabilités **Moderate** | **5** | **4** (`google-gax → rimraf → glob → minimatch`) | **-20 %** |
| **Total avis production** | **20** | **4** | **-80 % (`0 Critical / 0 High`)** |

---

## 2. Comparatif des contrôles applicatifs, API, IA et Supply Chain

| Contrôle | Avant clôture | Après clôture | Fichiers concernés |
|---|---|---|---|
| **En-têtes HTTP** | 4 en-têtes (sans HSTS ni CSP) | **6 en-têtes** : ajout **HSTS** + **Content-Security-Policy** (`object-src 'none'`, `frame-ancestors 'self'`) | `next.config.mjs`, `scripts/devsecops-scan.mjs` |
| **Paiements Stripe (`/api/payments/stripe`)** | Montant/devise libres, sans rate-limit ni idempotency key, fuite `error.message` | **Devise `EUR` stricte**, bornes `0,50 €–5 000 €`, **rate-limit 15 req/min/IP**, **`Idempotency-Key`**, erreur 500 générique | `app/api/payments/stripe/route.ts`, `lib/security/hardening.ts` |
| **Uploads images Admin** | Contrôle MIME déclaratif seul + fuite `String(e)` en 500 | **Validation magic bytes binaires (PNG/JPEG/WebP)** bloquant SVG/HTML falsifiés + erreur 500 assainie | `app/api/admin/upload-image/route.ts`, `app/api/admin/products/upload-image/route.ts` |
| **Audit Trail (`audit_logs`)** | Insertion brute des métadonnées | **Assainissement récursif des secrets/IBAN/CVV** + **`correlation_id`** + **empreinte `integrity_sha256`** | `lib/caisse/audit.ts`, `lib/security/hardening.ts` |
| **Endpoint Prévision `/api/ai/forecast`** | Sans RBAC, données `Math.random()` | **RBAC `requireRoles(["ADMIN", "STAFF"])`**, HTTP `401` prouvé sans session | `app/api/ai/forecast/route.ts` |
| **Sécurité Multi-Agents & Chatbot** | Filtres basiques, pas d'isolation RAG ni registre outils | **Registre outils `read_only` (`AGENT_TOOL_REGISTRY`)** + **anti-injection directe & indirecte** + **masquage sorties** | `lib/ai/agentops.ts`, `app/api/chatbot/route.ts` |
| **Supply Chain Security** | Aucun SBOM, aucun Dependabot | **SBOM CycloneDX 1.5 (`435` composants : 395 prod, 40 dev)** + **`.github/dependabot.yml`** | `scripts/generate-sbom.mjs`, `docs/final-validation/sbom-cyclonedx.json`, `.github/dependabot.yml` |
| **Tests automatisés sécurité & finance** | 15 tests RBAC | **26 tests dédiés** (`test:devsecops` 5 + `test:financial` 6 + `test:security` 15) + 12 scénarios AgentOps + 100 % E2E RBAC 401 | `scripts/test-financial-integrity.mjs` |
