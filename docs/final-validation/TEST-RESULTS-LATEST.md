# Résultats d'exécution — 29/11/2026 15:24:48

Généré par `scripts/export-validation-report.mjs` (reproductible).

## Commandes

| Étape | Statut |
|-------|--------|
| `npm run typecheck` | **PASS** |
| `npm run test:all` | **PASS** |

## Suites incluses dans test:all

DevSecOps, taxes, factures, tickets cuisine, RBAC, menu/i18n, BI, Ops hub, DataOps, MLOps, AgentOps, isolation microservices.

## Journal (extrait)

```
229.3882

> jannat-bloudan-pfe@1.0.0 test:dataops
> node --test scripts/test-dataops-pipeline.mjs

(node:25636) [MODULE_TYPELESS_PACKAGE_JSON] Warning: Module type of file:///C:/Users/MSI/Downloads/pfe-main/pfe-main/lib/dataops/lineage.ts is not specified and it doesn't parse as CommonJS.
Reparsing as ES module because module syntax was detected. This incurs a performance overhead.
To eliminate this warning, add "type": "module" to C:\Users\MSI\Downloads\pfe-main\pfe-main\package.json.
(Use `node --trace-warnings ...` to show where the warning was created)
✔ DataOps 1: Lineage graph covers all core ERP sources, transforms and BI/ML/Agent consumers (0.5421ms)
✔ DataOps 2: pipeline.config.json is valid v2.0.0 catalog synchronized with lineage & ML modules (0.3864ms)
✔ DataOps 3: Idempotent deduplication removes exact duplicate IDs while preserving unique rows (0.1205ms)
✔ DataOps 4: Cleaning rejects negative amounts and malformed timestamps (0.141ms)
✔ DataOps 5: Financial reconciliation matches orders vs payments and detects discrepancies/orphans (0.2583ms)
✔ DataOps 6: End-to-end lineage pipeline produces deterministic SHA-256 fingerprint and passing gate (3.5599ms)
ℹ tests 6
ℹ suites 0
ℹ pass 6
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 240.9213

> jannat-bloudan-pfe@1.0.0 test:mlops
> node --test scripts/test-mlops-forecast.mjs

(node:36116) [MODULE_TYPELESS_PACKAGE_JSON] Warning: Module type of file:///C:/Users/MSI/Downloads/pfe-main/pfe-main/lib/ml/sales-forecast-model.ts is not specified and it doesn't parse as CommonJS.
Reparsing as ES module because module syntax was detected. This incurs a performance overhead.
To eliminate this warning, add "type": "module" to C:\Users\MSI\Downloads\pfe-main\pfe-main\package.json.
(Use `node --trace-warnings ...` to show where the warning was created)
[MLOps Benchmark 90j | 72j train / 18j val] Seasonal OLS: MAE=65.37€, RMSE=82.49€, WAPE=5.12% | Naive J-7: MAE=85.79€, RMSE=98.42€, WAPE=6.72% | Gain MAE=23.8% | Champion=sales-forecast-seasonal-ols-v2.0
✔ MLOps 1: Order aggregation fills missing days chronologically and excludes cancelled orders (4.3381ms)
✔ MLOps 2: Strict chronological 80/20 split has zero future leakage and deterministic dataset hash (7.6286ms)
✔ MLOps 3: Trained Seasonal OLS beats Naive J-7 baseline on seasonal restaurant series (0.4617ms)
✔ MLOps 4: Drift monitor flags sharp recent mean shift (>= 25%) (0.3972ms)
✔ MLOps 5: Rejects insufficient history (< 14 days) cleanly (0.3723ms)
ℹ tests 5
ℹ suites 0
ℹ pass 5
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 223.8883

> jannat-bloudan-pfe@1.0.0 test:agentops
> node --test scripts/test-agentops-eval.mjs

(node:23808) [MODULE_TYPELESS_PACKAGE_JSON] Warning: Module type of file:///C:/Users/MSI/Downloads/pfe-main/pfe-main/lib/ai/agentops.ts is not specified and it doesn't parse as CommonJS.
Reparsing as ES module because module syntax was detected. This incurs a performance overhead.
To eliminate this warning, add "type": "module" to C:\Users\MSI\Downloads\pfe-main\pfe-main\package.json.
(Use `node --trace-warnings ...` to show where the warning was created)
[AgentOps Eval] 12/12 scénarios validés (100% conformité guardrails)
✔ AgentOps 1: Prompt registry versions and SHA-256 hashes are complete and deterministic (1.0314ms)
✔ AgentOps 2: 12-scenario guardrail evaluation suite passes 100% (1.4151ms)
✔ AgentOps 3: Output validator redacts accidental secret/JWT leakage and enforces max length (0.8515ms)
✔ AgentOps 4: Rejects empty and oversized (>2000 chars) inputs cleanly (0.0929ms)
ℹ tests 4
ℹ suites 0
ℹ pass 4
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 230.994

> jannat-bloudan-pfe@1.0.0 test:microservices:fault
> node --test scripts/test-microservices-fault-isolation.mjs

✔ Microservices live: routage Gateway, sécurité Auth, validation Réservation & isolation de panne (1348.7553ms)
ℹ tests 1
ℹ suites 0
ℹ pass 1
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 1521.3441

```

## Référentiel

Détail historique : `TEST-RESULTS.md` · Checklist : `FINAL-ACCEPTANCE-CHECKLIST.md`
