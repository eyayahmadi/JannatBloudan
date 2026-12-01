/**
 * Export « expérience » compatible MLflow (fichier JSON) — sans serveur MLflow distant.
 * Permet import ultérieur dans MLflow Tracking ou preuve académique de traçabilité.
 */
import type { SalesForecastArtifact } from "@/lib/ml/sales-forecast-model"

export type MlflowCompatibleRun = {
  schema: "mlflow-run-export-v1"
  experiment_name: string
  run_name: string
  run_id: string
  status: "FINISHED"
  start_time_iso: string
  artifact_uri: string
  tags: Record<string, string>
  params: Record<string, string | number>
  metrics: Record<string, number>
  models: Array<{
    name: string
    version: string
    stage: "Production" | "Staging" | "Archived"
  }>
}

export function salesForecastArtifactToMlflowRun(artifact: SalesForecastArtifact): MlflowCompatibleRun {
  const shortHash = artifact.datasetHash.slice(0, 12)
  return {
    schema: "mlflow-run-export-v1",
    experiment_name: "jannat_sales_forecast",
    run_name: `seasonal-ols-${artifact.modelVersion}-${shortHash}`,
    run_id: `jannat-${shortHash}-${artifact.trainedAt.slice(0, 10)}`,
    status: "FINISHED",
    start_time_iso: artifact.trainedAt,
    artifact_uri: `file:./data/ml-artifacts/sales-forecast-latest.json`,
    tags: {
      data_origin: artifact.dataOrigin,
      champion: artifact.selectedChampion,
      leakage_check: String(artifact.split.leakageCheckPassed),
      project: "jannat-bloudan-pfe",
    },
    params: {
      model_version: artifact.modelVersion,
      ridge_lambda: artifact.parameters.ridgeLambda,
      train_days: artifact.split.trainDays,
      validation_days: artifact.split.validationDays,
      test_days: artifact.split.testDays,
      rolling_folds: artifact.rollingOriginCv.foldsCount,
    },
    metrics: {
      test_mae_eur_ols: artifact.evaluation.seasonalOls.maeEur,
      test_mae_eur_naive: artifact.evaluation.naiveBaselineJ7.maeEur,
      test_wape_pct_ols: artifact.evaluation.seasonalOls.wapePct,
      test_rmse_eur_ols: artifact.evaluation.seasonalOls.rmseEur,
      mae_improvement_pct: artifact.evaluation.maeImprovementVsBaselinePct,
      drift_mean_shift_pct: artifact.drift.meanShiftPct,
      cv_mean_ols_mae: artifact.rollingOriginCv.aggregate.meanOlsMaeEur,
      cv_ols_win_rate_pct: artifact.rollingOriginCv.aggregate.olsWinRatePct,
    },
    models: [
      {
        name: artifact.selectedChampion,
        version: artifact.modelVersion,
        stage: "Production",
      },
      {
        name: artifact.rollbackModelVersion,
        version: "1.0.0",
        stage: "Archived",
      },
    ],
  }
}