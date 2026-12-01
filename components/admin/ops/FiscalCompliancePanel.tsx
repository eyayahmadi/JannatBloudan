"use client"

import { AlertTriangle, CheckCircle2, Download, Scale, ShieldAlert } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import type { DeFiscalReadinessReport, FiscalCheckStatus } from "@/lib/compliance/de-fiscal-readiness"
import { cn } from "@/lib/utils"

function statusBadge(status: FiscalCheckStatus) {
  switch (status) {
    case "ready":
      return (
        <Badge variant="secondary" className="gap-1 bg-emerald-500/15 text-emerald-800 dark:text-emerald-200">
          <CheckCircle2 className="h-3 w-3" />
          Prêt
        </Badge>
      )
    case "partial":
      return (
        <Badge variant="outline" className="gap-1 border-amber-500/50 text-amber-800 dark:text-amber-200">
          <AlertTriangle className="h-3 w-3" />
          Partiel
        </Badge>
      )
    case "external_required":
      return (
        <Badge variant="destructive" className="gap-1">
          <ShieldAlert className="h-3 w-3" />
          Prestataire externe
        </Badge>
      )
    default:
      return <Badge variant="outline">N/A</Badge>
  }
}

export function FiscalCompliancePanel({ report }: { report: DeFiscalReadinessReport }) {
  return (
    <div className="space-y-4">
      <Card className="border-amber-200/60 bg-gradient-to-br from-amber-50/50 to-transparent dark:from-amber-950/20">
        <CardHeader className="pb-2">
          <CardTitle className="flex items-center gap-2 text-base">
            <Scale className="h-5 w-5 text-amber-700" />
            Préparation conformité caisse — Allemagne
          </CardTitle>
          <CardDescription>
            Score indicatif <strong>{report.readinessScorePct}%</strong> (grade {report.grade}) —{" "}
            <strong>pas de TSE simulée</strong> ; intégration BSI via {report.integrationPartnerHint}.
          </CardDescription>
        </CardHeader>
        <CardContent className="text-xs text-muted-foreground">
          Guide dépôt : <code className="rounded bg-muted px-1">docs/integrations/FISKALY-TSE-NOTES.md</code>
        </CardContent>
      </Card>

      <div className="grid gap-3 md:grid-cols-2">
        {report.items.map((item) => (
          <Card key={item.id} className="border-border/70">
            <CardHeader className="space-y-1 p-4 pb-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                  {item.regulation}
                </span>
                {statusBadge(item.status)}
              </div>
              <CardTitle className="text-sm font-semibold leading-snug">{item.label}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 p-4 pt-0 text-xs text-muted-foreground">
              <p>{item.evidence}</p>
              {item.nextStep ? (
                <p className="rounded-md bg-muted/60 p-2 text-foreground/90">
                  <strong>Suite :</strong> {item.nextStep}
                </p>
              ) : null}
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-sm">Aperçu structure DSFinV-K (pédagogique)</CardTitle>
          <CardDescription className={cn("text-amber-800 dark:text-amber-200")}>
            {report.dsfinvkPreview.disclaimer}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <pre className="max-h-48 overflow-auto rounded-lg bg-muted/50 p-3 text-[11px] leading-relaxed">
            {JSON.stringify(report.dsfinvkPreview.sampleLines, null, 2)}
          </pre>
        </CardContent>
      </Card>
    </div>
  )
}

export function MlflowExportPanel({
  run,
}: {
  run: import("@/lib/mlops/mlflow-compatible").MlflowCompatibleRun | null
}) {
  if (!run) {
    return (
      <Card>
        <CardContent className="py-8 text-center text-sm text-muted-foreground">
          Aucun run local. Exécutez <code className="rounded bg-muted px-1">npm run test:mlops</code> pour générer
          l&apos;artefact puis actualisez.
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Registre MLOps — export compatible MLflow</CardTitle>
        <CardDescription>
          {run.experiment_name} · {run.run_name} · champion{" "}
          <strong>{run.tags.champion}</strong> · origine {run.tags.data_origin}
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-3">
        <MotionSafeMetrics metrics={run.metrics} />
        <Button variant="secondary" size="sm" asChild>
          <a href="/api/admin/mlops-experiment" download>
            <Download className="mr-1.5 h-4 w-4" />
            Télécharger JSON MLflow
          </a>
        </Button>
      </CardContent>
    </Card>
  )
}

function MotionSafeMetrics({ metrics }: { metrics: Record<string, number> }) {
  const entries = Object.entries(metrics).slice(0, 6)
  return (
    <div className="grid grid-cols-2 gap-2 text-xs sm:grid-cols-3">
      {entries.map(([k, v]) => (
        <div key={k} className="rounded-md border border-border/60 bg-muted/30 px-2 py-1.5">
          <div className="truncate text-muted-foreground">{k}</div>
          <div className="font-mono font-semibold tabular-nums">{v}</div>
        </div>
      ))}
    </div>
  )
}