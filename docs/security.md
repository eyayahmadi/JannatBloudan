# Sécurité — Jannat Bloudan (PFE)

Ce document résume les mesures de sécurité implémentées dans l'application principale (Next.js + Supabase) et dans la stack microservices (Fastify + API Gateway).

---

## 1. Authentification & Validation JWT

* **Fournisseur d'identité** : Supabase Auth (JWT signés, cookies HTTP gérés via `@supabase/ssr`).
* **Validation serveur stricte** : `getCurrentSessionUser()` dans [`lib/auth/admin-api.ts`](../lib/auth/admin-api.ts) utilise **`supabase.auth.getUser()`** (validation cryptographique côté serveur Supabase Auth) plutôt que la lecture passive du cookie `getSession()`.
* **Création du premier admin** : `/api/setup/first-admin` est désactivé par défaut (`ALLOW_SETUP_ADMIN !== "1"` → `404`), protégé par comparaison en temps constant (`timingSafeEqual`) sur un secret d'au moins 16 caractères, et bloqué (`409`) dès qu'un administrateur existe.
* **Inscription publique verrouillée** : le signup public force systématiquement le rôle `CLIENT`. Les rôles internes (`ADMIN`, `SERVER`, `CASHIER`, `KITCHEN`, `BAR`, `SHISHA`, `DELIVERY`) ne peuvent être créés que par un administrateur.

---

## 2. Contrôle d'accès basé sur les rôles (RBAC)

* **Défense en profondeur** :
  1. **UI** : composant `RequireAuth` + layouts protégés (`app/admin/layout.tsx`, espaces staff) avec redirection vers `/login` ou `/403`.
  2. **API serveur** : helpers `requireAdmin()` et `requireRoles([...])` dans [`lib/auth/admin-api.ts`](../lib/auth/admin-api.ts) appliqués systématiquement sur :
     * 100 % des routes `/api/admin/*` (y compris `/api/admin/staff`)
     * 100 % des routes `/api/caisse/*` et `/api/staff/*`
     * `/api/expenses/*`, `/api/stock/adjust`, `/api/stock/alerts`, `/api/settings`, `/api/pos/daily-summary`, `/api/agents/stats`
     * Mutations `PATCH` / `DELETE` sur `/api/invoices/[id]` (`ADMIN` / `CASHIER` uniquement)
  3. **Base de données** : politiques Row Level Security (RLS) Supabase contrôlables via `npm run db:check-rls`.
* **Test de non-régression sécurité automatisé** : `npm run test:security` vérifie statiquement qu'aucune route sensible ne perd sa garde serveur et qu'aucun composant client ne référence `SUPABASE_SERVICE_ROLE_KEY`.

---

## 3. Protection des secrets & en-têtes HTTP

* **Clé `SUPABASE_SERVICE_ROLE_KEY`** : strictement cantonnée au code serveur (`lib/auth/admin-api.ts`, routes API). Jamais exposée au bundle navigateur.
* **En-têtes HTTP de sécurité** configurés dans [`next.config.mjs`](../next.config.mjs) :
  * `X-Frame-Options: SAMEORIGIN` (anti-clickjacking)
  * `X-Content-Type-Options: nosniff`
  * `Referrer-Policy: strict-origin-when-cross-origin`
  * `Permissions-Policy: camera=(), microphone=(), geolocation=(self)`
  * `Cache-Control: no-store` sur `/api/menu` pour garantir des tarifs/disponibilités à jour.

---

## 4. Traçabilité & Intégrité financière

* **Aucune suppression physique** sur les factures, lignes de commande annulées ou mouvements de caisse (statuts `cancelled` / `refunded` + motifs obligatoires).
* **Journal d'audit immuable (`audit_logs`)** alimenté par `insertCaisseAudit()` pour les opérations sensibles (paiements, remboursements, remises, transferts/fusions de tables, sorties de caisse, entrées externes, clôtures).

---

## 5. Sécurité Microservices (Docker / Fastify)

* **Identité** : JWT vérifié dans `auth-service` (secret ou JWKS Supabase).
* **Communication inter-services** : réseau Docker privé interne ; routes `/internal/*` protégées par `INTERNAL_SERVICE_TOKEN` et non exposées publiquement.
* **Secrets** : fichiers `.env.local` et `.env.microservices` exclus du versioning Git.
