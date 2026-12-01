/**
 * GET /api/admin/mlops-experiment — export JSON compatible MLflow (dernier entraînement local).
 */
import { NextResponse } from "next/server"
import { requireRoles } from "@/lib/auth/admin-api"
import { readLatestMlflowRunExport } from "@/lib/mlops/load-artifact"

export const runtime = "nodejs"
export const dynamic = "force-dynamic"

export async function GET() {
  const guard = await requireRoles(["ADMIN", "STAFF"])
  if (!guard.ok) return guard.response

  const run = readLatestMlflowRunExport()
  if (!run) {
    return NextResponse.json(
      {
        error: "Aucun artefact local. Exécutez : npm run test:mlops",
        hint: "Génère data/ml-artifacts/sales-forecast-latest.json",
      },
      { status: 404 },
    )
  }

  return NextResponse.json(run, {
    headers: {
      "Cache-Control": "no-store",
      "Content-Disposition": 'attachment; filename="jannat-mlflow-run-export.json"',
    },
  })
}