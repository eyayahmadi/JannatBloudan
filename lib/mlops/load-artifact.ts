import "server-only"

import fs from "node:fs"
import path from "node:path"
import type { SalesForecastArtifact } from "@/lib/ml/sales-forecast-model"
import { salesForecastArtifactToMlflowRun, type MlflowCompatibleRun } from "@/lib/mlops/mlflow-compatible"

export function readLatestSalesForecastArtifact(root = process.cwd()): SalesForecastArtifact | null {
  const file = path.join(root, "data", "ml-artifacts", "sales-forecast-latest.json")
  if (!fs.existsSync(file)) return null
  try {
    return JSON.parse(fs.readFileSync(file, "utf8")) as SalesForecastArtifact
  } catch {
    return null
  }
}

export function readLatestMlflowRunExport(root = process.cwd()): MlflowCompatibleRun | null {
  const artifact = readLatestSalesForecastArtifact(root)
  if (!artifact) return null
  return salesForecastArtifactToMlflowRun(artifact)
}