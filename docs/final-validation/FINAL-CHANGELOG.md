# Journal Final des Modifications (Changelog de Clôture) — Jannat Bloudan

**Date du gel local** : 29 novembre 2026 — Aucune opération destructive, aucun `git push`, aucun déploiement production.

---

## 1. Correctifs de sécurité & Supply Chain

| Fichier | Nature de la modification | Impact vérifié |
|---|---|---|
| [`package.json`](file:///c:/Users/MSI/Downloads/pfe-main/pfe-main/package.json) & `package-lock.json` | Mise à jour `next@16.4.6`, `axios@1.21.1`, `zod@4.6.7`, correctifs transitifs sans `--force` ; ajout scripts `test:financial`, `test:dataops`, `test:mlops`, `test:agentops`, `test:devsecops`, `dataops:audit`, `security:sbom` | `npm audit --omit=dev` : **20 → 4** (**0 critical, 0 high**) |
| [`next.config.mjs`](file:///c:/Users/MSI/Downloads/pfe-main/pfe-main/next.config.mjs) | Ajout `Strict-Transport-Security` et `Content-Security-Policy` | 6 en-têtes défensifs vérifiés par `test:devsecops` |
| [`lib/security/hardening.ts`](file:///c:/Users/MSI/Downloads/pfe-main/pfe-main/lib/security/hardening.ts) | **Nouveau module** : `validateImageMagicBytes`, `checkSlidingWindowRateLimit`, `sanitizeAuditMetadata`, `computeAuditChainHash`, `verifyAuditChain` | Couverture V8 **96,59 % lignes · 100 % fonctions** |
| [`app/api/payments/stripe/route.ts`](file:///c:/Users/MSI/Downloads/pfe-main/pfe-main/app/api/payments/stripe/route.ts) | Devise `EUR` stricte, bornes `0,50 €–5 000 €`, rate-limit 15 req/min/IP, `Idempotency-Key`, erreur 500 assainie | Protection anti-abus, anti-double paiement et anti-fuite d'erreur |
| [`app/api/admin/upload-image/route.ts`](file:///c:/Users/MSI/Downloads/pfe-main/pfe-main/app/api/admin/upload-image/route.ts) & [`app/api/admin/products/upload-image/route.ts`](file:///c:/Users/MSI/Downloads/pfe-main/pfe-main/app/api/admin/products/upload-image/route.ts) | Validation des magic bytes binaires (PNG/JPEG/WebP) + suppression de la fuite `String(e)` en 500 | Bloque les fichiers SVG/HTML falsifiés |
| [`lib/caisse/audit.ts`](file:///c:/Users/MSI/Downloads/pfe-main/pfe-main/lib/caisse/audit.ts) | Sanitization automatique des clés sensibles + ajout `correlation_id` et `integrity_sha256` dans `metadata` | Traçabilité sans duplication de secrets |
| [`scripts/generate-sbom.mjs`](file:///c:/Users/MSI/Downloads/pfe-main/pfe-main/scripts/generate-sbom.mjs) & [`docs/final-validation/sbom-cyclonedx.json`](file:///c:/Users/MSI/Downloads/pfe-main/pfe-main/docs/final-validation/sbom-cyclonedx.json) | Générateur & artefact SBOM **CycloneDX 1.5** | **435 composants** inventoriés (395 prod, 40 dev) |
| [`.github/dependabot.yml`](file:///c:/Users/MSI/Downloads/pfe-main/pfe-main/.github/dependabot.yml) | Surveillance automatisée des dépendances (root + 5 microservices + GitHub Actions) | Supply chain sécurisée en continu |

---

## 2. DataOps, MLOps, AgentOps, DevOps & UX WebKit

| Fichier | Nature de la modification | Impact vérifié |
|---|---|---|
| [`lib/dataops/lineage.ts`](file:///c:/Users/MSI/Downloads/pfe-main/pfe-main/lib/dataops/lineage.ts) & [`scripts/run-dataops-audit.mjs`](file:///c:/Users/MSI/Downloads/pfe-main/pfe-main/scripts/run-dataops-audit.mjs) | Graphe de lignage v2.1 (14 nœuds, 13 arcs), intégrité référentielle, réconciliation financière `±0,02 €` + plafond de dérive cumulée, rapport `docs/reports/dataops-execution-report.json` | `test:dataops` **7/7 PASS**, V8 **96,60 % lignes** |
| [`scripts/diagnose-supabase.mjs`](file:///c:/Users/MSI/Downloads/pfe-main/pfe-main/scripts/diagnose-supabase.mjs) | Diagnostic lecture seule DNS / Pooler IPv4 / HTTPS (sans secrets) | Preuve `NXDOMAIN` + Supavisor `tenant not found` |
| [`lib/ml/sales-forecast-model.ts`](file:///c:/Users/MSI/Downloads/pfe-main/pfe-main/lib/ml/sales-forecast-model.ts) & [`app/api/ai/forecast/route.ts`](file:///c:/Users/MSI/Downloads/pfe-main/pfe-main/app/api/ai/forecast/route.ts) | Remplacement de `Math.random()` par Seasonal OLS Ridge v2.1, split strict 3-way (58/14/18 j), Rolling-Origin CV (4 plis × 7 j), persistance `data/ml-artifacts/`, drift monitor et RBAC `ADMIN`/`STAFF` | `test:mlops` **5/5 PASS**, Test MAE **-49,17 %**, V8 **99,49 % lignes** |
| [`lib/ai/agentops.ts`](file:///c:/Users/MSI/Downloads/pfe-main/pfe-main/lib/ai/agentops.ts), [`app/api/chatbot/route.ts`](file:///c:/Users/MSI/Downloads/pfe-main/pfe-main/app/api/chatbot/route.ts) & [`lib/ai/observability.ts`](file:///c:/Users/MSI/Downloads/pfe-main/pfe-main/lib/ai/observability.ts) | Registre prompts v2.2.0, `AGENT_TOOL_REGISTRY` (`read_only`), défense anti-injection directe & indirecte (`sanitizeUntrustedContextData`), validation de sortie anti-fuite | `test:agentops` **6/6 PASS**, V8 **97,67 % lignes** |
| [`Jenkinsfile`](file:///c:/Users/MSI/Downloads/pfe-main/pfe-main/Jenkinsfile) & [`.github/workflows/ci-cd.yml`](file:///c:/Users/MSI/Downloads/pfe-main/pfe-main/.github/workflows/ci-cd.yml) | Pipeline unifié 8 stages intégrant DevSecOps, Finance, SBOM, DataOps, MLOps, AgentOps, 5 microservices et Docker Compose | Alignement complet vérifié |
| [`app/admin/ai/forecast/page.tsx`](file:///c:/Users/MSI/Downloads/pfe-main/pfe-main/app/admin/ai/forecast/page.tsx) | Réalignement complet de l'interface Admin Prévisions sur le contrat MLOps v2.1 (évite le crash sur l'ancien schéma synthétique ; affiche `dataOrigin`, SHA-256, Champion/Rollback, Test isolé MAE/WAPE, tableau Rolling-Origin CV 4 plis, Drift, sélecteur 7/14/30 j) | Build 202/202 PASS · 0 erreur TS |
| [`components/site/PromoBanner.tsx`](file:///c:/Users/MSI/Downloads/pfe-main/pfe-main/components/site/PromoBanner.tsx) & [`components/site/DeliveryPromoStrip.tsx`](file:///c:/Users/MSI/Downloads/pfe-main/pfe-main/components/site/DeliveryPromoStrip.tsx) | Ajout `AbortController` dans `useEffect` | Hygiène réseau Safari/WebKit lors des navigations |
| [`e2e/pfe-critical-workflows.spec.ts`](file:///c:/Users/MSI/Downloads/pfe-main/pfe-main/e2e/pfe-critical-workflows.spec.ts) & [`scripts/test-financial-integrity.mjs`](file:///c:/Users/MSI/Downloads/pfe-main/pfe-main/scripts/test-financial-integrity.mjs) | Extension E2E (WebKit, RTL stable, cookies admin) + 6 tests finance/OWASP/SHA-256 | **76/76** Node · **80/80** Playwright (4 moteurs) |
| [`.github/workflows/ci-cd.yml`](file:///c:/Users/MSI/Downloads/pfe-main/pfe-main/.github/workflows/ci-cd.yml) | Quality gate : `npm audit --audit-level=high` **sans** masquage `|| true` | Échec CI si régression Critical/High |
| [`TEST-CAMPAIGN-INVENTORY.md`](file:///c:/Users/MSI/Downloads/pfe-main/pfe-main/docs/final-validation/TEST-CAMPAIGN-INVENTORY.md) | Inventaire honnête tests vs E2E vs couverture | Distinction 67 / 76 / 80 documentée |

---

## 3. Statut de gel du dépôt
Le développement est **gelé localement** sur cette version stable, documentée et vérifiée. Aucune extension supplémentaire ne doit être introduite avant la soutenance PFE.
