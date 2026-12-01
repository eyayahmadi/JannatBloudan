#!/usr/bin/env node
import test from "node:test"
import assert from "node:assert/strict"
import fs from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"
import { buildOfflineBenchmarkDailySeries, trainAndForecastSales, persistForecastArtifact } from "../lib/ml/sales-forecast-model.ts"
import { salesForecastArtifactToMlflowRun } from "../lib/mlops/mlflow-compatible.ts"

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")

test("MLflow export: maps seasonal OLS artifact to mlflow-run-export-v1", () => {
  const series = buildOfflineBenchmarkDailySeries(90, "2026-11-28")
  const artifact = trainAndForecastSales(series, { horizonDays: 14, dataOrigin: "synthetic_benchmark_90d" })
  persistForecastArtifact(artifact, path.join(root, "data/ml-artifacts"))
  const run = salesForecastArtifactToMlflowRun(artifact)
  assert.equal(run.schema, "mlflow-run-export-v1")
  assert.ok(run.metrics.test_mae_eur_ols > 0)
  assert.equal(run.models[0].stage, "Production")
  const out = path.join(root, "docs/final-validation/mlflow-run-export-latest.json")
  fs.writeFileSync(out, JSON.stringify(run, null, 2))
})