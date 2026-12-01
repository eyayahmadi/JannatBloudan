# 21 — Journal Honnête des Contradictions Résolues, Anomalies & Limites Techniques

> Ce document rassemble **sans complaisance** toutes les contradictions résolues entre les analyses antérieures et le code réel, ainsi que les limites techniques et points d'attention constatés en lecture seule (aucune modification applicative effectuée durant cette mission).

---

## 1. Contradictions des Rapports Antérieurs Résolues par le Code

| Sujet | Ce que disaient des rapports antérieurs | **Vérité exacte prouvée dans le code** | Preuve source |
|---|---|---|---|
| **Rôles RBAC (`MANAGER`, `DRIVER`, `STAFF`, etc.)** | Listes variables mentionnant `MANAGER` et `DRIVER` comme rôles principaux | `lib/auth/roles.ts` définit exactement **8 rôles canoniques** (`ADMIN`, `SERVER`, `KITCHEN`, `BAR`, `SHISHA`, `CASHIER`, `DELIVERY`, `CLIENT`) + **2 alias** (`STAFF→SERVER`, `CUSTOMER→CLIENT`). `MANAGER` et `DRIVER` n'existent **que** dans le type séparé `CanonicalUserRole` de `lib/ai/agentops.ts:4` ! | `lib/auth/roles.ts:10-95` vs `lib/ai/agentops.ts:4` |
| **Ports des 5 Microservices** | Annoncés à `4000`, `4001`, `4002`, `4003`, `4004` | Les ports réels dans le code ET `docker-compose.yml` sont **`8080`** (`api-gateway`), **`3001`** (`auth-service`), **`3002`** (`menu-service`), **`3003`** (`order-service`), **`3004`** (`reservation-service`) + RabbitMQ `5672`/`15672`. | `docker-compose.yml`, `services/*/src/` |
| **Comptages SQL** | `114` tables, `27` fonctions, `64` triggers, `70` RLS, `226` index, `28` vues | **Comptages nets dédupliqués vérifiés** sur 96 scripts : **`114`** tables (`134` brutes), **`27`** fonctions (`41` brutes), **`50`** triggers uniques (`64` bruts), **`60`** politiques RLS uniques (`63` brutes sur `35` tables), **`194`** index uniques (`226` bruts), **`18`** vues uniques (`26` brutes), **`212`** FKs uniques, **`4`** enums. | `preuves/sql-schema-inventory.json`, `deep-audit-facts.json` |
| **Nombre d'entrées fonctionnelles (`96` / `110+` / `234`)** | Écarts apparents non expliqués | Granularités distinctes : `18` modules → `28` macro-fonctionnalités (`96` cas d'usage intermédiaires) → `108` pages + `167` routes API (`227` handlers) + `28` endpoints microservices ≈ `234+` unités opérationnelles. | `01-INVENTAIRE-FONCTIONNEL-COMPLET.md` |
| **En-têtes HTTP de sécurité** | Annoncés à `6` en-têtes | **`7` en-têtes** sur `/:path*` (`X-DNS-Prefetch-Control`, `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `HSTS`, `CSP`, `Permissions-Policy`) + `3` en-têtes `no-store` sur `/api/menu`. | `next.config.mjs:27-60` |
| **Commentaire TVA** | Contexte exclusivement allemand | `lib/tax/calculate-tax.ts:15` conserve un ancien commentaire `Default VAT rate for Tunisia restaurant context (19%)` (mathématiquement identique au taux standard allemand `19 %`). | `lib/tax/calculate-tax.ts:15` |
| **Maturité `forecast` dans Coordinator** | Présenté comme MLOps v2.1 complet | `app/api/ai/coordinator/route.ts:366` garde encore l'étiquette `maturity: "poc"` pour `forecast` alors que `lib/ml/sales-forecast-model.ts` implémente un vrai pipeline Seasonal OLS Ridge v2.1 (3-way + Rolling CV 4 plis). | `coordinator/route.ts:366` vs `sales-forecast-model.ts` |

---

## 2. Anomalies & Limites Techniques Réelles Constatées (Transparence Ingénieur)

1. **Effet de bord `normalizeRole("STAFF") → "SERVER"` face à `requireRoles(["ADMIN", "STAFF"])`** :
   - `lib/auth/admin-api.ts:97-98` normalise `"STAFF"` en `"SERVER"` avant de vérifier l'appartenance au tableau `["ADMIN", "STAFF"]`. Ainsi, sur les 9 routes utilisant `requireRoles(["ADMIN", "STAFF"])` (dont `/api/admin/bi`, `/api/admin/ops-hub`, `/api/ai/forecast`), seul `ADMIN` passe réellement le garde (`STAFF` reçoit `403`). *Correction recommandée hors gel : utiliser `["ADMIN", "SERVER"]` ou aligner `roles.ts`.*
2. **20 routes secondaires `/api/ai/*` et 2 routes lecture `GET /api/stations/*` sans garde `requireRoles`** :
   - Contrairement à `/api/admin/*` (`100 %` protégées), `/api/caisse/*` (`100 %` protégées), `/api/ai/coordinator`, `/api/ai/forecast`, `/api/ai/analytics` et `/api/chatbot` (admin), 20 routes `/api/ai/*` secondaires (majoritairement POC/règles) et 2 endpoints GET KDS n'invoquent pas `requireRoles()` côté serveur.
3. **Chaînage SHA-256 par événement vs chaîne globale DB** :
   - `lib/caisse/audit.ts:30` passe la constante `"EVENT"` à `computeAuditChainHash("EVENT", ...)` (sceau d'intégrité par événement) sans relire le hash de l'entrée précédente en base pour former une chaîne liée globale (bien que `verifyAuditChain()` existe et soit testé dans `lib/security/hardening.ts`).
4. **Inaccessibilité DNS locale de Supabase** :
   - `cddqfgiffgaztgkrcyep.supabase.co` retourne `NXDOMAIN` localement et le pooler IPv4 retourne `Tenant or user not found` ; les runs DataOps/MLOps locaux opèrent donc sur `synthetic_benchmark_90d` / `demo-fallback` (étiquetés honnêtement) en attendant la reconnexion à la référence projet Supabase active.
5. **Absence de Data Warehouse / Feature Store persistant / TSE BSI** :
   - L'analytique et le Feature Store tournent en mémoire sur lecture PostgreSQL (pas de Snowflake/Feast).
   - Aucune TSE certifiée BSI (*KassenSichV*) ni archive fiscale *DSFinV-K* officielle n'est intégrée (`tseSignature: null`).
6. **Outils externes absents du poste Windows local** :
   - `docker`, `jenkins`, `k6`, `eslint`, `plantuml`, `dot` et `mmdc` ne sont pas installés sur ce poste Windows ; les stages Docker/Jenkins et le rendu SVG/PNG des diagrammes sont prêts pour exécution sur environnement équipé / CI GitHub Actions.
7. **Risques résiduels mineurs** :
   - `4` avis `moderate` transitifs dans `@google-cloud/translate → google-gax` (`0 Critical / 0 High`).
   - `4` avertissements WebKit Playwright sur `page.reload()` (`96/100 PASS`).
   - Rate-limiter Stripe en mémoire par instance (`lib/security/hardening.ts:49` — à adosser à Redis en multi-instances serverless).
