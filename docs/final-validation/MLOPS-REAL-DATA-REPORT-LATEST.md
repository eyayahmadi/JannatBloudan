# MLOps — données réelles restaurant — 2026-11-29T15:05:15.286Z

Commande : `node --env-file=.env.local scripts/mlops-real-data-readonly.mjs`

## Origine des 90 jours (benchmark automatisé `npm run test:mlops`)

- Les **90 jours** du test `MLOps 3` proviennent de **`buildOfflineBenchmarkDailySeries(90)`** : série **synthétique déterministe**, étiquetée `dataOrigin: synthetic_benchmark_90d`.
- Ce n'est **pas** un export de la base production ; c'est un banc d'essai reproductible pour valider split 3-way, CV glissante et Champion/Rollback.

## Exécution sur données réelles (cette campagne)

**ÉCHEC** : fetch failed

Voir diagnostic Supabase. Tant que l'API/DB est injoignable, seul le benchmark synthétique est exécutable.
