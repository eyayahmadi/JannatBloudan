# Implémentation DevSecOps & Audit Comparatif Avant/Après — Jannat Bloudan

## 1. Approche Défense en Profondeur

La sécurité applicative repose sur plusieurs couches complémentaires vérifiées par des tests automatisés à chaque intégration continue (sans jamais considérer le RBAC comme un substitut aux correctifs de sécurité du framework) :

1. **Framework & Dépendances à jour** : `Next.js 16.4.6` (correctif critique appliqué), `axios 1.21.1`, `zod 4.6.7`, dépendances transitives corrigées sans `--force`.
2. **En-têtes de sécurité HTTP ([`next.config.mjs`](file:///c:/Users/MSI/Downloads/pfe-main/pfe-main/next.config.mjs))** : `Strict-Transport-Security` (`max-age=31536000; includeSubDomains`), `X-Frame-Options: SAMEORIGIN`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy`.
3. **Authentification & RBAC serveur ([`lib/auth/admin-api.ts`](file:///c:/Users/MSI/Downloads/pfe-main/pfe-main/lib/auth/admin-api.ts))** : validation JWT côté serveur via `supabase.auth.getUser()`, 8 rôles canoniques, 100 % des routes sensibles protégées (`/api/admin/*`, `/api/caisse/*`, `/api/staff/*`, `/api/stock/*`, `/api/expenses/*`, `/api/settings`, `/api/pos/*`, `/api/agents/*`, `/api/invoices/[id]`, `/api/ai/coordinator`, `/api/ai/analytics`, `/api/ai/forecast`, `/api/chatbot role=admin`).
4. **Sécurité des 5 microservices Fastify** : liste blanche stricte SQL `ALLOWED_PRODUCT_UPDATE_FIELDS` (`menu-service`), anti-IDOR `verifyBearer` sur `GET /users/:id` (`auth-service`), listes blanches statuts & bornes (`order-service`, `reservation-service`).
5. **Autorisations au niveau des outils IA & Défense AgentOps** : registre `AGENT_TOOL_REGISTRY` en mode `read_only` exclusif, filtrage anti-injection directe et indirecte, masquage de secrets/JWT en sortie.

---

## 2. Audit comparatif des dépendances de production (`npm audit --omit=dev`)

Exécuté localement le 29/11/2026 avec le magasin de certificats système (`NODE_OPTIONS=--use-system-ca`), sans recours aveugle à `npm audit fix --force` :

| Sévérité | Avant correctifs (`next@16.2.6`) | Après correctifs (`next@16.4.6`, `axios@1.21.1`, `zod@4.6.7`) | Évolution |
|---|---:|---:|---:|
| **Critical** | **1** (`next < 16.2.11`) | **0** | **-100 % (Éliminée)** |
| **High** | **14** (`axios`, `zod`, `sharp`, `postcss`, `deepl-node`, `adm-zip`, `@grpc/grpc-js`, `brace-expansion`, `browserslist`, `follow-redirects`, `form-data`, `nanoid`, `protobufjs`, `source-map-js`) | **0** | **-100 % (Éliminées)** |
| **Moderate** | **5** | **4** (`minimatch`, `glob`, `rimraf`, `google-gax`) | **-20 %** |
| **Low / Info** | **0 / 0** | **0 / 0** | Stable |
| **Total** | **20** | **4** | **-80 % d'avis (0 Critical / 0 High)** |

### Justification des 4 risques résiduels (`moderate` uniquement)
Les 4 avis modérés restants forment une **unique chaîne transitive interne** issue de `@google-cloud/translate` :
`google-gax (5.0.5–5.0.8)` → `rimraf (4.2.0–6.1.3)` → `glob (9.0.0–14.0.1)` → `minimatch (7.0.0–11.0.0)` (GHSA-3g3m-2fjr-6pw4, GHSA-g3hv-75wg-m249).
- **Exposition réelle** : aucune entrée utilisateur n'est transmise à `glob`, `minimatch` ou `rimraf` côté serveur ; `@google-cloud/translate` n'utilise `google-gax` que pour des appels HTTP/gRPC internes.
- **Décision d'ingénierie** : ne pas forcer de surcharge majeure sur `@google-cloud/translate` en fin de phase de gel ; le risque résiduel est jugé **faible et maîtrisé**, avec suivi continu via le job `npm audit --omit=dev` de la CI.

---

## 3. Contrôles statiques & dynamiques validés après mise à jour `Next.js 16.4.6`

| Contrôle | Commande | Résultat mesuré |
|---|---|---|
| Scan statique DevSecOps (secrets, `.gitignore`, 5 headers, RBAC critique, absence de bypass TLS) | `npm.cmd run test:devsecops` | **5 / 5 PASS** (couverture V8 : 96,80 % lignes) |
| Couverture RBAC & isolation `SUPABASE_SERVICE_ROLE_KEY` | `npm.cmd run test:security` | **15 / 15 PASS** |
| Vérification TypeScript strict post-upgrade `Next.js 16.4.6` | `npm.cmd run typecheck` | **0 erreur (PASS)** |
| Build production `Next.js 16.4.6` (Turbopack) | `npm.cmd run build` | **202 / 202 routes PASS** |
| Tests E2E Sécurité API (401 sans session sur `/api/admin/*`, `/api/ai/forecast`, `/api/ai/coordinator`, `/api/chatbot role=admin`, etc.) | Playwright (`api-security.spec.ts` + `pfe-critical-workflows.spec.ts`) | **100 % PASS** sur les 5 profils navigateurs |
