# Diagnostic Supabase — 2026-11-29T15:05:11.470Z

Généré par `node --env-file=.env.local scripts/supabase-diagnose.mjs` (reproductible).

## Variables (masquées)

| Variable | État |
|----------|------|
| NEXT_PUBLIC_SUPABASE_URL | https://cddqfgiffgaztgkrcyep.supabase.co |
| ref projet | cddqfgiffgaztgkrcyep |
| DATABASE_URL | défini post…gres (109 chars) |
| SUPABASE_DB_PASSWORD | défini |
| SUPABASE_POOLER_HOST | aws-1-eu-west-1.pooler.supabase.com |

## Résolution DNS

- **direct db.cddqfgiffgaztgkrcyep.supabase.co** (`db.cddqfgiffgaztgkrcyep.supabase.co`) : **ÉCHEC** — `ECONNREFUSED`
- **session pooler** (`aws-1-eu-west-1.pooler.supabase.com`) : **ÉCHEC** — `ECONNREFUSED`

## API REST Supabase (lecture seule)

- `/auth/v1/health` : **erreur réseau** — fetch failed
- REST products : **erreur** — fetch failed

## Postgres (candidats de connexion, lecture seule)

4 mode(s) configuré(s).

**Toutes les connexions Postgres ont échoué :**
- DATABASE_URL: (ENOTFOUND) tenant/user postgres.cddqfgiffgaztgkrcyep not found
- session-pooler (aws-1-eu-west-1.pooler.supabase.com:5432): (ENOTFOUND) tenant/user postgres.cddqfgiffgaztgkrcyep not found
- transaction-pooler (aws-1-eu-west-1.pooler.supabase.com:6543): (ENOTFOUND) tenant/user postgres.cddqfgiffgaztgkrcyep not found
- direct (db.cddqfgiffgaztgkrcyep.supabase.co:5432): getaddrinfo ENOTFOUND db.cddqfgiffgaztgkrcyep.supabase.co

### Interprétation ENOTFOUND / tenant not found

1. `db.<ref>.supabase.co` = **NXDOMAIN** : projet **pause/supprimé**, ref obsolète, ou réseau **IPv4-only** (connexion directe non utilisable).
2. Pooler résolu mais `tenant/user postgres.<ref> not found` : ref incorrecte, projet en pause, ou **hôte pooler d'une autre région** que le projet.
3. Actions humaines (sans migration destructive) : Dashboard → vérifier statut projet → **Settings → Database → Connect** → copier URI **Session pooler (IPv4, port 5432)** ou **Transaction (6543)** → mettre à jour `DATABASE_URL` et `SUPABASE_POOLER_HOST` si nécessaire → optionnel **Restart project** puis attendre 2–3 min.

