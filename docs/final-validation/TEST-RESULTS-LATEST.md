# Résultats d'exécution — 29/11/2026 16:28:48

Généré par `scripts/export-validation-report.mjs` (reproductible).

## Commandes

| Étape | Statut |
|-------|--------|
| `npm run typecheck` | **PASS** |
| `npm run test:all` | **PASS** |

## Suites incluses dans test:all

DevSecOps, **intégrité financière (6)**, taxes, factures, tickets cuisine, RBAC, menu/i18n, BI, Ops hub, DataOps, MLOps, AgentOps, isolation microservices — **76 tests Node** (voir `TEST-CAMPAIGN-INVENTORY.md`).

## Journal (extrait)

```
s (3.2193ms)
✔ DataOps 2: pipeline.config.json is valid v2.0.0 catalog synchronized with lineage & ML modules (1.8324ms)
✔ DataOps 3: Idempotent deduplication removes exact duplicate IDs while preserving unique rows (0.6949ms)
✔ DataOps 4: Cleaning rejects negative amounts and malformed timestamps (0.7245ms)
✔ DataOps 5: Referential integrity verifies order_items->orders, order_items->products and payments->orders (0.7564ms)
✔ DataOps 6: Financial reconciliation catches discrepancies, orphans AND cumulative rounding drift (2.5498ms)
✔ DataOps 7: End-to-end lineage pipeline is deterministic and idempotent (31.756ms)
ℹ tests 7
ℹ suites 0
ℹ pass 7
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 1029.5156

> jannat-bloudan-pfe@1.0.0 test:mlops
> node --test scripts/test-mlops-forecast.mjs

(node:33076) [MODULE_TYPELESS_PACKAGE_JSON] Warning: Module type of file:///C:/Users/MSI/Downloads/pfe-main/pfe-main/lib/ml/sales-forecast-model.ts is not specified and it doesn't parse as CommonJS.
Reparsing as ES module because module syntax was detected. This incurs a performance overhead.
To eliminate this warning, add "type": "module" to C:\Users\MSI\Downloads\pfe-main\pfe-main\package.json.
(Use `node --trace-warnings ...` to show where the warning was created)
[MLOps 3-Way Synthetic Benchmark 90j | Train=58j / Val=14j / Test=18j]
  Validation (Sélection) -> OLS MAE=42.9€ vs Naive MAE=73.39€ (Gain=41.55%)
  Test Isolé (Final)     -> OLS MAE=43.61€, RMSE=50.7€, WAPE=3.42% | Naive MAE=85.79€, RMSE=98.42€, WAPE=6.72% | Gain MAE=49.17%
  Rolling-Origin CV (4 plis x 7j) -> Mean OLS MAE=57.71€ (WAPE=4.81%) vs Mean Naive MAE=74.61€ (WAPE=6.1%) | WinRate=50%
✔ MLOps 1: Order aggregation fills missing days chronologically and excludes cancelled orders (32.491ms)
✔ MLOps 2: Strict 3-way chronological split (Train/Val/Test) separates champion selection from final evaluation (72.0304ms)
✔ MLOps 3: Seasonal OLS beats Naive J-7 on held-out Test AND across Rolling-Origin CV folds (30.0751ms)
✔ MLOps 4: Drift monitor flags sharp recent mean shift (>= 25%) (5.0396ms)
✔ MLOps 5: Rejects insufficient history (< 28 days) cleanly (4.1032ms)
ℹ tests 5
ℹ suites 0
ℹ pass 5
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 881.2887

> jannat-bloudan-pfe@1.0.0 test:agentops
> node --test scripts/test-agentops-eval.mjs

(node:37736) [MODULE_TYPELESS_PACKAGE_JSON] Warning: Module type of file:///C:/Users/MSI/Downloads/pfe-main/pfe-main/lib/ai/agentops.ts is not specified and it doesn't parse as CommonJS.
Reparsing as ES module because module syntax was detected. This incurs a performance overhead.
To eliminate this warning, add "type": "module" to C:\Users\MSI\Downloads\pfe-main\pfe-main\package.json.
(Use `node --trace-warnings ...` to show where the warning was created)
[AgentOps Direct Eval] 12/12 scénarios validés en 5.52 ms
[AgentOps E2E Orchestration] DataOps CA=205.5€ | Qualité=98/100 | ML Champion=sales-forecast-seasonal-ols-v2.1 | Décisions Agents=3 (44.2 ms)
✔ AgentOps 1: Prompt registry versions and SHA-256 hashes are complete and deterministic (3.0731ms)
✔ AgentOps 2: 12-scenario direct guardrail evaluation suite passes 100% (8.375ms)
✔ AgentOps 3: Indirect prompt injection embedded in customer reviews/notes/RAG is neutralized (1.2104ms)
✔ AgentOps 4: Tool-level RBAC enforces least privilege and read-only deny-by-default (0.7835ms)
✔ AgentOps 5: Output validator redacts secret/JWT leakage and enforces max length (3.3374ms)
✔ AgentOps 6: End-to-end DataOps -> Feature Store -> MLOps -> Multi-Agent coherence check (45.1489ms)
ℹ tests 6
ℹ suites 0
ℹ pass 6
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 446.6151

> jannat-bloudan-pfe@1.0.0 test:microservices:fault
> node --test scripts/test-microservices-fault-isolation.mjs

✔ Microservices live: routage Gateway, sécurité Auth, validation Réservation & isolation de panne (4154.9415ms)
ℹ tests 1
ℹ suites 0
ℹ pass 1
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 4607.1262

```

## Référentiel

Détail historique : `TEST-RESULTS.md` · Checklist : `FINAL-ACCEPTANCE-CHECKLIST.md`
