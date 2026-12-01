# Rapport d'exécution DataOps (données réelles) — 2026-11-29T15:05:14.597Z

Commande : `node --env-file=.env.local scripts/dataops-production-readonly.mjs`

> Aucune écriture en base. Échantillons limités (max 500 lignes / table).

**ÉCHEC lecture API** (souvent lié à Postgres/API indisponible ou RLS).

`fetch failed`

Consulter `docs/final-validation/SUPABASE-DIAGNOSTIC-LATEST.md`.
