# Sécurité, DevOps, qualité logicielle

## 1. DevSecOps

### 1.1 Contrôles automatisés (`test:devsecops`)

1. Absence de secrets hardcodés (répertoires sources suivis)
2. `.gitignore` protège fichiers `.env`
3. Headers sécurité dans `next.config.mjs` (CSP, HSTS, etc.)
4. RBAC sur routes admin sensibles (BI, forecast, ops-hub)
5. Pas de bypass TLS (`NODE_TLS_REJECT_UNAUTHORIZED=0`)

### 1.2 Durcissement applicatif (working tree)

- `lib/security/hardening.ts` — patterns réutilisables
- Upload images : validation magic bytes PNG/JPEG/WebP (`test:financial` cas 4)
- Stripe : rate limit, EUR, idempotency (`api/payments/stripe`)
- Caisse : `lib/caisse/audit.ts` — sanitization metadata + chaîne SHA-256

### 1.3 Supply chain

- SBOM CycloneDX 1.5 : `docs/final-validation/sbom-cyclonedx.json` (génération `security:sbom`)
- Dependabot : `.github/dependabot.yml` (untracked dans working tree)
- Audit npm prod : 0 critical/high (doc novembre 2026)

---

## 2. Authentification & autorisation

- **Supabase Auth** + metadata `role`
- **8 rôles** opérationnels + normalisation legacy
- **Admin APIs** : `requireAdmin()` — 401/403 JSON
- Tests RBAC : `test:security` (15 tests)

---

## 3. CI/CD

### GitHub Actions — `.github/workflows/ci-cd.yml`

Pipeline type : install → typecheck → tests (incl. financial) → build → audit high

### Jenkins — `Jenkinsfile`

Miroir stages ; exécution locale **non prouvée** (binaire absent).

### Docker

`docker-compose.yml` : 5 services + RabbitMQ  
Scripts PowerShell healthcheck `infrastructure/scripts/healthcheck-all.ps1`

---

## 4. Campagne de tests

| Niveau | Volume | Statut documenté |
|--------|-------:|------------------|
| Node `test:all` | 76 | PASS |
| Playwright | 80 | PASS (après fix WebKit) |
| Charge HTTP locale | 0 % erreur | `LOAD-TEST-LATEST.md` |
| Microservices fault | 1 | PASS isolation 503 |

**Non couvert globalement** : couverture Istanbul sur tout le dépôt, ESLint, Jenkins live, k6 non exécuté.

---

## 5. Conformité fiscale allemande (honnêteté)

- **Implémenté** : TVA, rapports, panneau readiness KassenSichV/DSFinV-K pédagogique
- **Non implémenté** : TSE certifiée BSI — voir `docs/integrations/FISKALY-TSE-NOTES.md`
- Verdict mémoire : **GO conditionnel** pour exploitation commerciale fiscale

---

## 6. Incohérences / points à documenter sans corriger

1. `docs/DATABASE_SCHEMA.sql` vs schéma Supabase réel
2. Chiffres tests dans `FINAL-TECHNICAL-REPORT.md` (70 vs 76) — privilégier `TEST-CAMPAIGN-INVENTORY.md` à jour
3. Référence Supabase morte bloque démos données réelles
4. Quota DeepL épuisé possible en dev (logs i18n) — non bloquant tests