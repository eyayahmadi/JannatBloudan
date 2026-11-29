import test from "node:test"
import assert from "node:assert/strict"
import fs from "node:fs"
import path from "node:path"
import {
  buildAiFeatureStore,
  buildPipelineTrace,
  computeDataQualityReport,
  demoRawErpMetrics,
  DEVOPS_QUALITY_GATES,
  evaluateMlOpsModels,
} from "../lib/ops/devops-dataops-mlops.ts"

const ROOT = path.resolve(process.cwd())

test("DataOps quality engine computes 4 dimensions, score, grade and remediation issues", () => {
  const raw = demoRawErpMetrics()
  const report = computeDataQualityReport(raw)
  assert.ok(report.overallScore >= 0 && report.overallScore <= 100)
  assert.ok(["A", "B", "C", "D"].includes(report.grade))
  assert.equal(report.dimensions.length, 4)
  assert.ok(report.issues.some((i) => i.id === "dq-zero-stock"))
  assert.ok(report.totalRowsAudited > 0)
})

test("DataOps Feature Store extracts normalized features mapped to consuming AI Agents", () => {
  const features = buildAiFeatureStore(demoRawErpMetrics())
  assert.ok(features.length >= 7, "At least 7 AI features extracted")
  for (const f of features) {
    assert.ok(f.sourceTables.length > 0, `${f.name} must cite ERP source tables`)
    assert.ok(f.consumedByAgents.length > 0, `${f.name} must map to consuming AI agents`)
  }
})

test("MLOps registry evaluates model confidence, drift score, and consensus decisions", () => {
  const raw = demoRawErpMetrics()
  const quality = computeDataQualityReport(raw)
  const features = buildAiFeatureStore(raw)
  const mlops = evaluateMlOpsModels(quality, features)

  assert.equal(mlops.models.length, 5)
  assert.ok(mlops.overallConfidencePct >= 50 && mlops.overallConfidencePct <= 100)
  assert.ok(mlops.maxDriftScore >= 0 && mlops.maxDriftScore <= 1)
  assert.ok(mlops.consensusDecisions.length >= 2)

  const trace = buildPipelineTrace(quality, features, mlops.models, mlops.consensusDecisions, 48)
  assert.equal(trace.length, 5)
})

test("DevOps CI/CD workflow and RBAC protection on /api/admin/ops-hub exist", () => {
  assert.ok(DEVOPS_QUALITY_GATES.length >= 6)
  const ci = fs.readFileSync(path.join(ROOT, ".github/workflows/ci-cd.yml"), "utf8")
  assert.match(ci, /frontend-quality-and-build/)
  assert.match(ci, /microservices-build-and-resilience/)
  assert.match(ci, /docker-compose-validation/)

  const api = fs.readFileSync(path.join(ROOT, "app/api/admin/ops-hub/route.ts"), "utf8")
  assert.match(api, /requireRoles\(\["ADMIN",\s*"STAFF"\]\)/)
})
