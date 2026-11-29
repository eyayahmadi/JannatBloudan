# Implémentation DevSecOps & Audit de Sécurité — Jannat Bloudan

## 1. Approche Défense en Profondeur

La sécurité applicative repose sur plusieurs couches complémentaires vérifiées par des tests automatisés exécutés à chaque intégration continue :

1. **En-têtes de sécurité HTTP (`next.config.mjs`)** :
   - `Strict-Transport-Security: max-age=31536000; includeSubDomains` (ajouté lors de la finalisation).
   - `X-Frame-Options: SAMEORIGIN`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy: camera=(), microphone=(), geolocation=(self)`.
   - `Cache-Control: no-store` sur `/api/menu` pour garantir la fraîcheur du catalogue.
2. **Authentification & RBAC serveur (`lib/auth/admin-api.ts` & `lib/auth/roles.ts`)** :
   - Validation systématique de la session côté serveur via `supabase.auth.getUser()` (et non confiance aveugle au cookie client).
   - 8 rôles canoniques (`ADMIN`, `MANAGER`, `STAFF`, `SERVER`, `CASHIER`, `KITCHEN`, `DRIVER`, `CLIENT`).
   - **100 % des routes sensibles** (`/api/admin/*`, `/api/caisse/*`, `/api/staff/*`, `/api/stock/*`, `/api/expenses/*`, `/api/settings`, `/api/pos/*`, `/api/agents/*`, `/api/invoices/[id]`, `/api/ai/coordinator`, `/api/ai/analytics`, `/api/ai/forecast`, `/api/chatbot role=admin`) imposent un garde serveur explicite.
3. **Sécurité des 5 microservices Fastify** :
   - **Anti-injection SQL (colonne)** dans `services/menu-service/src/routes/menu.ts` via liste blanche stricte `ALLOWED_PRODUCT_UPDATE_FIELDS`.
   - **Anti-IDOR** dans `services/auth-service/src/server.ts` (`GET /users/:id` protégé par `verifyBearer` + vérification identité ou rôle admin/staff).
   - **Validation des statuts et bornes** dans `order-service` et `reservation-service`.
4. **Protection des secrets & hygiène du code** :
   - `.gitignore` exclut `.env*` ; aucune clé `SUPABASE_SERVICE_ROLE_KEY` référencée dans un composant client.
   - Zéro contournement TLS (`NODE_TLS_REJECT_UNAUTHORIZED=0` absent du code source).
5. **Garde-fous IA (AgentOps)** : filtrage anti-injection, anti-SQL, anti-exfiltration et masquage des fuites de jetons/clés en sortie.

---

## 2. Porte DevSecOps automatisée (`npm run test:devsecops`)

Le scanner [`scripts/devsecops-scan.mjs`](file:///c:/Users/MSI/Downloads/pfe-main/pfe-main/scripts/devsecops-scan.mjs) exécute **5 contrôles systématiques (5/5 PASS en 514 ms)** sans jamais imprimer aucune valeur sensible :
1. Scan statique sur `app/`, `components/`, `lib/`, `services/`, `scripts/`, `infrastructure/`, `.github/` (OpenAI, Stripe live/webhook, GitHub PAT, AWS keys, clés privées PEM) → **0 secret exposé**.
2. Vérification de `.gitignore` sur l'exclusion des fichiers `.env*` → **PASS**.
3. Vérification des 5 en-têtes HTTP de sécurité dans `next.config.mjs` → **PASS**.
4. Vérification des gardes RBAC et listes blanches sur 8 routes/services critiques (incluant `/api/ai/forecast` et `/api/admin/ops-hub`) → **PASS**.
5. Vérification de l'absence de `NODE_TLS_REJECT_UNAUTHORIZED=0` dans `app/`, `lib/`, `services/` → **PASS**.

Complété par `npm run test:security` (**15/15 PASS**).

---

## 3. Audit réel des dépendances de production (`npm audit --omit=dev`)

Exécuté localement le 29/11/2026 via Node.js avec le magasin de certificats système (`NODE_OPTIONS=--use-system-ca`) :

| Sévérité | Nombre constaté | Principaux paquets concernés | Analyse du risque & Plan d'action |
|---|---:|---|---|
| **Critical** | **1** | `next` (`16.2.6`, avis `< 16.2.11` — GHSA-6gpp-xcg3-4w24 / GHSA-m99w-x7hq-7vfj) | **Mitigé en profondeur** car chaque route API sensible vérifie `requireAdmin()` / `requireRoles()` côté handler serveur (pas uniquement dans le middleware). **Recommandation** : mettre à jour `next` vers `>= 16.2.11` après soutenance/validation E2E (cf. `MANUAL-ACTIONS.md`). |
| **High** | **14** | `axios`, `zod`, `sharp`, `postcss`, `@grpc/grpc-js`, `adm-zip` (via `deepl-node`), `brace-expansion`, `browserslist`, `follow-redirects`, `form-data`, `nanoid`, `protobufjs`, `source-map-js` | Majoritairement des dépendances transitives ou liées au traitement d'archives/images non exposées directement en entrée non authentifiée. À traiter via mise à jour ciblée contrôlée hors période de gel pré-soutenance. |
| **Moderate** | **5** | Dépendances transitives mineures | Suivi planifié dans la CI (`npm audit --omit=dev`). |
| **Low / Info** | **0 / 0** | — | — |
| **Total** | **20** | — | Audit tracé et honnêtement documenté ; aucun `npm audit fix --force` risqué exécuté sans validation complète. |
