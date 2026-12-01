# 12 — Informations à Compléter, Contradictions Relevées et Actions Manuelles

Ce document recense de manière transparente **tout ce qui ne peut pas être déduit du code source**, les **contradictions factuelles détectées en lecture seule** et les **validations externes à réaliser par l'étudiante**.

---

## 1. Questionnaire structuré pour l'étudiante (à intégrer dans le mémoire final)

### A. Contexte de l'établissement (Chapitre 1)
1. **Date de création et statut juridique** de *Jannat Bloudan* à Erfurt (GmbH, Einzelunternehmen, UG ?).
2. **Capacité exacte** : nombre total de tables intérieures/terrasse et de couverts simultanés (en cohérence avec `32-jannat-real-tables.sql` et `33-add-t41-n15.sql`).
3. **Effectif & organigramme** : nombre de personnes par rôle (direction, salle, cuisine, bar/chicha, caisse, livreurs).
4. **Cadre de votre immersion** : dates exactes de début et de fin, intitulé de poste / responsabilités managériales confiées, nom du tuteur entreprise et de l'encadrant académique.
5. **Exemples concrets de l'existant (AS-IS)** : 2 à 3 exemples anonymisés d'anciens tableaux Excel ou messages WhatsApp illustrant les difficultés de suivi financier ou opérationnel.

### B. Exploitation réelle & retours terrain (Chapitre 8)
6. **Chronologie de mise en production sur Vercel** : date de la première mise en ligne réelle et période d'utilisation par le personnel/les clients.
7. **Retours utilisateurs qualitatifs** : appréciation du gérant, des serveurs, des cuisiniers (tickets bilingues FR/AR) et des clients (menu QR 4 langues) — *sans inventer de pourcentages non mesurés*.
8. **Volume indicatif d'activité réelle** (si le gérant autorise une mention agrégée anonymisée dans le rapport).

---

## 2. Contradictions & écarts factuels relevés lors de l'audit en lecture seule

*(Documentés honnêtement sans modifier le code source afin de préserver la règle lecture seule.)*

1. **Commentaire hérité TVA (`lib/tax/calculate-tax.ts`, ligne 15)** : le commentaire indique *"Default VAT rate for Tunisia restaurant context (19%)"* alors que le restaurant est à Erfurt, Allemagne (où le taux normal UStG est aussi 19 % et le taux réduit 7 % — calculs justes, commentaire à nettoyer post-soutenance).
2. **Sécurité homogène des routes `/api/ai/*`** : alors que `/api/ai/analytics`, `/api/ai/coordinator`, `/api/ai/forecast`, `/api/chatbot (admin)`, 100 % `/api/admin/*` et 100 % `/api/caisse/*` vérifient explicitement `requireAdmin`/`requireRoles` côté handler serveur, **~19 routes secondaires `/api/ai/*`** (ex. `/api/ai/anomalies`, `/api/ai/stock`, `/api/ai/pricing`, `/api/ai/menu-engineering`) ainsi que `/api/invoices` (racine) et `/api/orders` (racine) reposent sur la protection UI (`<RequireAuth>`) ou RLS Supabase plutôt que sur un garde `requireRoles()` explicite dans le handler. À signaler comme amélioration de durcissement prioritaire post-gel.
3. **Configuration ESLint (`package.json`)** : le script `"lint": "eslint ."` existe, mais le binaire `eslint` n'est pas installé dans `devDependencies` (`npm run lint` échoue localement).
4. **Vulnérabilités résiduelles des microservices vs app principale** : l'app principale Next.js est à **`0 critical / 0 high`** (4 moderate transitifs `google-gax`), tandis que les 5 microservices Fastify affichent chacun `0 critical / 1 high / 3 moderate` transitifs nécessitant un bump majeur hors période de gel.
5. **Dualité architecturale** : le projet dispose à la fois de 167 routes API Next.js (actives en production Vercel) et de 5 microservices Fastify + RabbitMQ (validés en local, non déployés automatiquement). Le rapport doit toujours qualifier l'architecture d'**hybride évolutive**, jamais de *100 % microservices en production*.

---

## 3. Actions manuelles externes nécessaires avant ou après soutenance

1. **Reconnecter la base Supabase active dans `.env.local`** (cause prouvée : `NXDOMAIN` sur `cddqfgiffgaztgkrcyep.supabase.co` et `tenant not found` sur le pooler `aws-1-eu-west-1`) → puis lancer en lecture seule `npm.cmd run db:test-connection`, `npm.cmd run dataops:audit` et constater `dataOrigin: "live_supabase_orders"` sur `/api/ai/forecast`.
2. **Revue Git & Push volontaire vers GitHub** : vérifier `git status` (aucun `.env*` suivi) puis pousser pour exécuter cloud `.github/workflows/ci-cd.yml` (dont la validation `docker compose config`).
3. **Exécution Jenkins / Docker sur hôte dédié** *(uniquement si démontré en soutenance)* : le poste local Windows n'a ni Jenkins ni Docker.
4. **Réalisation des 18 captures d'écran** listées dans [`10-DIAGRAMMES-ET-CAPTURES.md`](file:///c:/Users/MSI/Downloads/pfe-main/pfe-main/docs/pfe-version-zero/10-DIAGRAMMES-ET-CAPTURES.md).
5. **Exploitation fiscale réelle en Allemagne** *(hors PFE)* : intégration d'une **TSE certifiée BSI** (KassenSichV) + export **DSFinV-K** + validation juridique/fiscale (GoBD/DSGVO).
