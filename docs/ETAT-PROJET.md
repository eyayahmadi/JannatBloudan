# État du projet — lecture rapide (Yahmadi)

**Dernière vérification locale** : campagne automatisée (typecheck + `test:all` + build).

## Note d'évaluation (ingénieur BI / PFE)

| Critère | Appréciation |
|---------|----------------|
| Périmètre métier | **Excellent** — ERP restaurant réel, QR, caisse, stations, BI, IA |
| Rigueur technique | **Très bon** — 76 tests Node, durcissement sécurité, DataOps/MLOps/AgentOps |
| Démo sans Supabase | **Limitée** — reconnecter `.env.local` pour menu live |
| Prêt soutenance (code) | **Oui** — gel technique documenté dans `docs/final-validation/PRODUCTION-READINESS.md` |

## Ce qui fonctionne sans configuration supplémentaire

```powershell
cd pfe-main
$env:NODE_OPTIONS="--use-system-ca"
npm run check:quick      # ~30 s : TS + sécurité + finance + menu
npm run check:release    # typecheck + test:all + build (long)
# ou court :
npm run typecheck
npm run test:all
npm run build
```

Microservices (optionnel) : Docker + `.env.microservices` → `npm run microservices:compose:up`.

## Seul blocage externe important

**Supabase** : si `npm run supabase:diagnose` échoue, mettre à jour la ref projet active (voir `docs/final-validation/MANUAL-ACTIONS.md` §1). Aucune migration destructive.

## Où trouver les preuves pour le mémoire

| Besoin | Fichier |
|--------|---------|
| Verdict global | `docs/final-validation/PRODUCTION-READINESS.md` |
| Liste des tests | `docs/final-validation/TEST-CAMPAIGN-INVENTORY.md` |
| Sécurité | `docs/final-validation/FINAL-SECURITY-AUDIT.md` |
| Captures | `docs/final-validation/CAPTURES-CHECKLIST.md` |

## Prochaine étape recommandée

1. Corriger Supabase → rejouer `dataops:report:production` et `mlops:report:real`.
2. Captures admin (BI, Ops Hub, caisse).
3. Rédaction du rapport — **ne plus étendre le code** sauf correction de bug.