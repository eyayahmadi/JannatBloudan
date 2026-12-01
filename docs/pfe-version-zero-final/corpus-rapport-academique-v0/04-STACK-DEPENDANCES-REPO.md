# Stack, dépendances et organisation du dépôt

## 1. Stack principale (package.json)

| Composant | Version déclarée | Rôle |
|-----------|------------------|------|
| Node.js | >= 20.9.0 | Runtime |
| Next.js | ^16.4.6 | Framework web, SSR, API routes |
| React | ^19.2.6 | UI |
| TypeScript | ^5 | Typage strict (`tsc --noEmit`) |
| Supabase JS + SSR | ^2.110 / ^0.12 | Auth, PG, realtime |
| Stripe | ^20.1 | Paiement en ligne |
| Recharts | 2.15.4 | Visualisations BI |
| Zod | ^4.6.7 | Validation schémas |
| pg | ^8.20 | Accès SQL direct (scripts, microservices) |
| Playwright | ^1.59.1 | E2E |

Traduction : `@google-cloud/translate`, `deepl-node`.  
UI : écosystème Radix UI, Tailwind 4, Framer Motion, Leaflet (livraison).

---

## 2. Scripts npm stratégiques (ingénierie)

| Commande | Objectif |
|----------|----------|
| `check:quick` | Typecheck + DevSecOps + finance + menu |
| `check:release` | + test:all + build |
| `test:all` | 76 tests Node agrégés |
| `test:e2e` | Playwright |
| `validation:campaign` | Campagne finale multi-artefacts |
| `supabase:diagnose` | Diagnostic connectivité (lecture seule) |
| `security:sbom` | CycloneDX SBOM |
| `microservices:compose:up` | Stack Docker |

Liste complète : 100+ scripts (migrations menu images, dataops ingest, etc.).

---

## 3. Arborescence fonctionnelle (extrait)

```
app/                 # Pages & API (108 + 167)
components/          # UI par domaine (admin, menu, stations, caisse…)
lib/                 # Domaine & intégrations (227+ fichiers)
services/            # 5 microservices Fastify
scripts/             # SQL, tests, audits, ETL menu
supabase/migrations/ # 3 migrations versionnées + 90+ scripts SQL applicatifs
docs/                # final-validation, pfe-rapport-academique-v0, DATABASE_SCHEMA
e2e/                 # Tests critiques sécurité & workflows
data/ml-artifacts/   # Artefacts JSON modèles (versionnés localement)
```

---

## 4. Dépendances sécurité (état documenté)

Campagne locale : `npm audit --omit=dev` → **0 critical, 0 high**, 4 moderate (`google-gax` chaîne translate).  
Preuve : `docs/final-validation/NPM-AUDIT-PROD-LATEST.txt`, `PRODUCTION-READINESS.md`.

---

## 5. Fichiers sensibles (non versionnés)

`.env.local`, `.env.microservices`, clés Supabase service role, Stripe, OpenAI — mention `.gitignore` validée par `test:devsecops`.