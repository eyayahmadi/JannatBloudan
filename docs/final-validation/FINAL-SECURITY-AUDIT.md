# Audit Final de Cybersécurité (OWASP Top 10 · API Top 10 · ASVS) — Jannat Bloudan

**Référentiels utilisés** : OWASP Top 10 (2021), OWASP API Security Top 10 (2023) et contrôles pertinents OWASP ASVS (niveau applicatif web/API) — *sans revendication de certification formelle ni d'architecture Zero Trust complète sur la seule base du RBAC*.

---

## 1. Matrice de contrôle OWASP & État vérifié

| Domaine OWASP / ASVS | Mécanisme vérifié dans le dépôt | Statut | Preuve / Fichier |
|---|---|---|---|
| **A01 / API1 — Contrôle d'accès, RBAC & BOLA/IDOR** | Validation session serveur `supabase.auth.getUser()`, 8 rôles canoniques (`requireAdmin`, `requireRoles`), 100 % routes `/api/admin`, `/api/caisse`, `/api/staff`, `/api/stock`, `/api/expenses`, `/api/settings`, `/api/pos`, `/api/agents`, `/api/invoices/[id]`, `/api/ai/forecast`, `/api/ai/coordinator`, `/api/chatbot role=admin`. Microservice `auth-service` : `GET /users/:id` protégé par `verifyBearer` + vérification identité/rôle. | **PASS** | `test:security` (15/15), Playwright E2E HTTP 401 (100 % sur 5 profils) |
| **A02 — Cryptographie, Secrets & Transport** | `HSTS` (`max-age=31536000; includeSubDomains`), `SUPABASE_SERVICE_ROLE_KEY` absente des bundles clients, `.gitignore` protège `.env*`, 0 secret détecté, 0 `NODE_TLS_REJECT_UNAUTHORIZED=0`, empreintes SHA-256 sur `audit_logs` et `PROMPT_REGISTRY`. | **PASS** | `test:devsecops` (5/5), `lib/caisse/audit.ts` |
| **A03 — Injections (SQL, XSS, Prompt Injection)** | Requêtes paramétrées Supabase/pg, liste blanche SQL stricte `ALLOWED_PRODUCT_UPDATE_FIELDS` (`menu-service`), `Content-Security-Policy` (`object-src 'none'`, `frame-ancestors 'self'`, `base-uri 'self'`), garde-fous AgentOps anti-injection directe et indirecte (`sanitizeUntrustedContextData`) + RBAC outils `read_only`. | **PASS** | `test:agentops` (6/6), `next.config.mjs`, `services/menu-service/src/routes/menu.ts` |
| **A04 / API4 — Consommation de ressources & Paiements** | Rate limiter fenêtre glissante borné (`checkSlidingWindowRateLimit`, 15 req/min/IP) + bornes montant (`0,50 €–5 000 €`) + devise `EUR` stricte + `Idempotency-Key` sur `POST /api/payments/stripe`. | **PASS** | `app/api/payments/stripe/route.ts`, `test:financial` (6/6) |
| **A05 — Configuration de sécurité & En-têtes HTTP** | 6 en-têtes défensifs vérifiés (`HSTS`, `CSP`, `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`) + suppression des fuites `String(e)` sur les erreurs 500 paiements/uploads. | **PASS** | `next.config.mjs`, `test:devsecops` (5/5) |
| **A06 — Composants vulnérables & Supply Chain** | Mise à jour `Next.js 16.4.6`, `axios 1.21.1`, `zod 4.6.7` (**`0 critical / 0 high`**), SBOM **CycloneDX 1.5** (`435` composants), `.github/dependabot.yml` (root + 5 microservices + Actions). | **PASS** | `npm audit --omit=dev`, `sbom-cyclonedx.json`, `.github/dependabot.yml` |
| **A08 — Intégrité uploads & données** | Validation binaire **magic bytes** (PNG/JPEG/WebP) empêchant le spoofing MIME (SVG/HTML) sur `/api/admin/upload-image` et `/api/admin/products/upload-image`. | **PASS** | `lib/security/hardening.ts`, `test:financial` (OWASP Upload 4) |
| **A09 — Audit Trail & Journalisation** | `insertCaisseAudit` assainit les clés sensibles (`password`, `token`, `iban`, `cvv`, `client_secret`) et ajoute `correlation_id` + `integrity_sha256` dans `audit_logs.metadata`. | **PASS** | `lib/caisse/audit.ts`, `test:financial` (Audit Trail 6) |
| **Inter-services & contournement Gateway** | Chaque microservice (`auth-service`, `menu-service`, `order-service`, `reservation-service`) applique ses propres contrôles JWT/validation au-delà de `api-gateway`. En déploiement multi-hôtes, l'isolation réseau privé (VPC/Docker network interne) ou mTLS reste requise côté infrastructure. | **PASS (local) / Action infra** | `test:microservices:fault`, `docker-compose.prod.yml` |
| **RLS PostgreSQL/Supabase live** | Politiques RLS définies dans les migrations du dépôt, mais non ré-auditées en direct sur la base distante (`NXDOMAIN` sur `cddqfgiffgaztgkrcyep.supabase.co`). | **BLOCKED (externe)** | `MANUAL-ACTIONS.md` (§1) |

---

## 2. Limites assumées et recommandations de déploiement
- Le rate limiter en mémoire (`lib/security/hardening.ts`) protège efficacement une instance locale ou conteneurisée unique ; en déploiement serverless multi-régions (Vercel Edge/Functions), un store partagé (Upstash Redis / Vercel WAF) doit le compléter.
- La directive `script-src 'unsafe-inline'` dans la CSP reste nécessaire pour l'hydratation Next.js App Router sans nonce dynamique par requête ; une évolution vers des nonces CSP dynamiques via middleware est documentée comme amélioration future (P3).
- Aucun test offensif n'a été mené contre l'environnement de production.
