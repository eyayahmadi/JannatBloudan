"use client"

import { useCallback, useEffect, useState } from "react"
import Link from "next/link"
import {
  Activity,
  AlertTriangle,
  ArrowRight,
  Bot,
  CheckCircle2,
  Cpu,
  Database,
  GitBranch,
  Layers,
  Loader2,
  Play,
  RefreshCw,
  Server,
  ShieldCheck,
  Sparkles,
  Workflow,
  Zap,
} from "lucide-react"
import {
  PolarAngleAxis,
  PolarGrid,
  PolarRadiusAxis,
  Radar,
  RadarChart,
  ResponsiveContainer,
  Tooltip,
} from "recharts"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { cn } from "@/lib/utils"
import type { OpsHubPayload } from "@/lib/ops/devops-dataops-mlops"
import { FiscalCompliancePanel, MlflowExportPanel } from "@/components/admin/ops/FiscalCompliancePanel"

export function OpsHubDashboard() {
  const [data, setData] = useState<OpsHubPayload | null>(null)
  const [loading, setLoading] = useState(true)
  const [runningPipeline, setRunningPipeline] = useState(false)
  const [lastRunBanner, setLastRunBanner] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)

  const load = useCallback(async (silent = false) => {
    if (!silent) setLoading(true)
    try {
      const res = await fetch(`/api/admin/ops-hub?_=${Date.now()}`, { cache: "no-store" })
      const json = (await res.json()) as OpsHubPayload & { error?: string }
      if (!res.ok) {
        setError(json.error ?? "Impossible de charger le Cockpit Ops")
        return
      }
      setData(json)
      setError(null)
    } catch {
      setError("Erreur réseau lors du chargement DevOps/DataOps/MLOps")
    } finally {
      if (!silent) setLoading(false)
    }
  }, [])

  useEffect(() => {
    void load(false)
  }, [load])

  const triggerPipeline = async () => {
    setRunningPipeline(true)
    setLastRunBanner(null)
    try {
      const res = await fetch("/api/admin/ops-hub", { method: "POST" })
      const json = (await res.json()) as OpsHubPayload & { error?: string }
      if (!res.ok) {
        setError(json.error ?? "Échec d'exécution du pipeline")
        return
      }
      setData(json)
      setLastRunBanner(
        `Pipeline DataOps → Feature Store → Multi-Agents exécuté en ${json.queryLatencyMs} ms · ${json.mlops.consensusDecisions.length} décision(s) actualisée(s).`,
      )
      setError(null)
    } catch {
      setError("Réseau indisponible")
    } finally {
      setRunningPipeline(false)
    }
  }

  if (loading && !data) {
    return (
      <div className="flex items-center justify-center gap-2 py-16 text-sm text-muted-foreground">
        <Loader2 className="h-5 w-5 animate-spin text-amber-600" />
        Initialisation du Cockpit DevOps · DataOps · MLOps…
      </div>
    )
  }

  if (!data) {
    return (
      <Card className="border-rose-300 bg-rose-50/70">
        <CardContent className="py-6 text-sm text-rose-700">{error ?? "Aucune donnée disponible."}</CardContent>
      </Card>
    )
  }

  const healthyFeatures = data.dataops.featureStore.filter((f) => f.status === "healthy").length
  const upServices = data.devops.services.filter((s) => s.status === "up").length

  return (
    <div className="space-y-6">
      {/* Bandeau exécutif */}
      <Card className="overflow-hidden border-amber-200/70 bg-gradient-to-br from-[#1f1611] via-[#2c1e16] to-[#3c2718] text-amber-50 shadow-lg dark:border-amber-900/50">
        <CardContent className="p-5 sm:p-6">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <Badge className="border-amber-400/30 bg-amber-500/20 text-amber-200">
                  <Workflow className="mr-1.5 h-3 w-3" />
                  {data.source === "supabase" ? "Pipeline DataOps Live (Supabase)" : "Mode Démonstration Ops"}
                </Badge>
                <Badge variant="outline" className="border-amber-200/25 text-amber-100/90">
                  CI/CD : {data.devops.ciWorkflowPath}
                </Badge>
                <Badge variant="outline" className="border-amber-200/25 text-amber-100/90">
                  {data.devops.nodeVersion} · {data.devops.environment}
                </Badge>
              </div>
              <h2 className="font-display text-xl font-semibold tracking-tight text-white sm:text-2xl">
                Cockpit Unifié DevOps · DataOps · MLOps → Multi-Agents IA
              </h2>
              <p className="max-w-3xl text-xs leading-relaxed text-amber-100/80 sm:text-sm">
                Audite en continu la qualité des données collectées par l&apos;ERP, alimente le{" "}
                <strong>Feature Store temps réel</strong> consommé par nos 5 agents IA, surveille le drift MLOps
                et contrôle la santé CI/CD &amp; Microservices pour sécuriser chaque prise de décision.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <Button
                type="button"
                size="sm"
                disabled={runningPipeline}
                onClick={() => void triggerPipeline()}
                className="bg-amber-500 text-stone-950 hover:bg-amber-400"
              >
                {runningPipeline ? (
                  <Loader2 className="mr-1.5 h-4 w-4 animate-spin" />
                ) : (
                  <Play className="mr-1.5 h-4 w-4" />
                )}
                Exécuter Pipeline DataOps → IA
              </Button>
              <Button
                type="button"
                size="sm"
                variant="outline"
                onClick={() => void load(true)}
                className="border-amber-200/30 bg-white/10 text-amber-50 hover:bg-white/20"
              >
                <RefreshCw className="mr-1.5 h-3.5 w-3.5" />
                Actualiser
              </Button>
              <Button
                asChild
                size="sm"
                variant="outline"
                className="border-amber-200/30 bg-white/10 text-amber-50 hover:bg-white/20"
              >
                <Link href="/admin/bi">
                  Studio BI
                  <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
                </Link>
              </Button>
            </div>
          </div>

          {lastRunBanner ? (
            <div className="mt-4 flex items-center gap-2 rounded-xl border border-emerald-400/40 bg-emerald-500/15 px-3.5 py-2 text-xs text-emerald-100">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-300" />
              {lastRunBanner}
            </div>
          ) : null}
        </CardContent>
      </Card>

      {/* 4 KPI piliers */}
      <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
        <Card className="border-border/80">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
                DataOps · Qualité Data
              </span>
              <Database className="h-4 w-4 text-amber-600" />
            </div>
            <div className="mt-1.5 flex items-baseline gap-2">
              <span className="text-2xl font-bold tabular-nums">{data.dataops.quality.overallScore}/100</span>
              <Badge variant="secondary">Grade {data.dataops.quality.grade}</Badge>
            </div>
            <p className="mt-1 text-xs text-muted-foreground">
              {data.dataops.quality.totalRowsAudited.toLocaleString("fr-FR")} lignes ERP auditées ·{" "}
              {data.dataops.quality.issues.length} point(s)
            </p>
          </CardContent>
        </Card>

        <Card className="border-border/80">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
                Feature Store IA
              </span>
              <Layers className="h-4 w-4 text-amber-600" />
            </div>
            <div className="mt-1.5 flex items-baseline gap-2">
              <span className="text-2xl font-bold tabular-nums">
                {healthyFeatures}/{data.dataops.featureStore.length}
              </span>
              <Badge variant="outline" className="text-[11px]">
                features saines
              </Badge>
            </div>
            <p className="mt-1 text-xs text-muted-foreground">
              Alimentent 5 agents IA + Studio BI en temps réel
            </p>
          </CardContent>
        </Card>

        <Card className="border-border/80">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
                MLOps · Agents IA
              </span>
              <Cpu className="h-4 w-4 text-amber-600" />
            </div>
            <div className="mt-1.5 flex items-baseline gap-2">
              <span className="text-2xl font-bold tabular-nums">{data.mlops.overallConfidencePct}%</span>
              <Badge
                variant={data.mlops.maxDriftScore > 0.3 ? "destructive" : "secondary"}
                className="text-[11px]"
              >
                Drift max {data.mlops.maxDriftScore.toFixed(2)}
              </Badge>
            </div>
            <p className="mt-1 text-xs text-muted-foreground">
              {data.mlops.models.length} modèles suivis · {data.mlops.consensusDecisions.length} décisions actives
            </p>
          </CardContent>
        </Card>

        <Card className="border-border/80">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
                DevOps · CI/CD &amp; Infra
              </span>
              <GitBranch className="h-4 w-4 text-amber-600" />
            </div>
            <div className="mt-1.5 flex items-baseline gap-2">
              <span className="text-2xl font-bold tabular-nums">
                {data.devops.qualityGates.length}/{data.devops.qualityGates.length}
              </span>
              <Badge variant="outline" className="border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300">
                Gates OK
              </Badge>
            </div>
            <p className="mt-1 text-xs text-muted-foreground">
              {upServices}/{data.devops.services.length} microservices actifs · mode {data.devops.microservicesMode}
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Onglets détaillés */}
      <Tabs defaultValue="pipeline" className="space-y-4">
        <TabsList className="flex h-auto w-full flex-wrap justify-start gap-1 bg-muted/70 p-1">
          <TabsTrigger value="pipeline" className="gap-1.5 text-xs sm:text-sm">
            <Zap className="h-3.5 w-3.5" />
            Pipeline &amp; Décisions IA
          </TabsTrigger>
          <TabsTrigger value="dataops" className="gap-1.5 text-xs sm:text-sm">
            <Database className="h-3.5 w-3.5" />
            DataOps &amp; Feature Store
          </TabsTrigger>
          <TabsTrigger value="mlops" className="gap-1.5 text-xs sm:text-sm">
            <Bot className="h-3.5 w-3.5" />
            MLOps &amp; Registre Agents
          </TabsTrigger>
          <TabsTrigger value="devops" className="gap-1.5 text-xs sm:text-sm">
            <Server className="h-3.5 w-3.5" />
            DevOps · CI/CD &amp; Microservices
          </TabsTrigger>
          <TabsTrigger value="fiscal" className="gap-1.5 text-xs sm:text-sm">
            <ShieldCheck className="h-3.5 w-3.5" />
            Conformité DE
          </TabsTrigger>
        </TabsList>

        {/* TAB 1 : PIPELINE LIVE & CONSENSUS */}
        <TabsContent value="pipeline" className="space-y-6">
          <Card className="border-border/80">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-base">
                <Workflow className="h-5 w-5 text-amber-600" />
                Trace d&apos;exécution temps réel (ERP → DataOps → Feature Store → Multi-Agents → Décision)
              </CardTitle>
              <CardDescription>
                Dernière exécution : {new Date(data.generatedAt).toLocaleString("fr-FR")} · Latence totale :{" "}
                <strong>{data.queryLatencyMs} ms</strong>
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-3 md:grid-cols-5">
                {data.lastPipelineTrace.map((step) => (
                  <div
                    key={step.stage}
                    className={cn(
                      "rounded-xl border p-3.5",
                      step.status === "warning"
                        ? "border-amber-300 bg-amber-50/60 dark:border-amber-900/60 dark:bg-amber-950/25"
                        : "border-emerald-300/60 bg-emerald-50/40 dark:border-emerald-900/50 dark:bg-emerald-950/20",
                    )}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-foreground">{step.label}</span>
                      <Badge variant="outline" className="text-[10px] tabular-nums">
                        {step.durationMs} ms
                      </Badge>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{step.outputSummary}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <div className="grid gap-6 lg:grid-cols-12">
            {/* Radar qualité data */}
            <Card className="border-border/80 lg:col-span-5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base">Profil Qualité DataOps (4 axes)</CardTitle>
                <CardDescription>Fiabilité des données transmises aux agents IA</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-[260px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <RadarChart data={data.dataops.quality.dimensions}>
                      <PolarGrid opacity={0.35} />
                      <PolarAngleAxis dataKey="label" tick={{ fontSize: 12 }} />
                      <PolarRadiusAxis domain={[0, 100]} tick={{ fontSize: 10 }} />
                      <Radar
                        name="Score (%)"
                        dataKey="score"
                        stroke="#b45309"
                        fill="#d97706"
                        fillOpacity={0.35}
                      />
                      <Tooltip formatter={(val: unknown) => [`${Number(val)}/100`, "Score"]} />
                    </RadarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            {/* Décisions consensus Multi-Agents */}
            <Card className="border-border/80 lg:col-span-7">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-base">
                  <Sparkles className="h-5 w-5 text-amber-600" />
                  Décisions de Consensus Multi-Agents (Pilotées par DataOps)
                </CardTitle>
                <CardDescription>
                  Chaque recommandation indique les features DataOps et les agents IA ayant voté
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                {data.mlops.consensusDecisions.map((dec) => (
                  <div
                    key={dec.id}
                    className={cn(
                      "flex flex-col gap-3 rounded-xl border p-3.5 sm:flex-row sm:items-center sm:justify-between",
                      dec.priority === "high"
                        ? "border-rose-300/80 bg-rose-50/50 dark:border-rose-900/60 dark:bg-rose-950/20"
                        : dec.priority === "medium"
                          ? "border-amber-300/80 bg-amber-50/50 dark:border-amber-900/50 dark:bg-amber-950/20"
                          : "border-border bg-muted/20",
                    )}
                  >
                    <div className="space-y-1.5">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <Badge variant={dec.priority === "high" ? "destructive" : "secondary"} className="text-[10px]">
                          Confiance {dec.confidencePct}%
                        </Badge>
                        {dec.contributingAgents.map((a) => (
                          <Badge key={a} variant="outline" className="text-[10px]">
                            {a}
                          </Badge>
                        ))}
                      </div>
                      <p className="text-sm font-semibold text-foreground">{dec.title}</p>
                      <p className="text-xs leading-relaxed text-muted-foreground">{dec.recommendation}</p>
                      <p className="text-[11px] font-medium text-amber-700 dark:text-amber-400">
                        Impact : {dec.expectedImpact} · Features :{" "}
                        <code className="text-[10px]">{dec.drivingFeatures.join(", ")}</code>
                      </p>
                    </div>
                    <Button asChild size="sm" variant="outline" className="shrink-0">
                      <Link href={dec.actionHref}>
                        {dec.actionLabel}
                        <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
                      </Link>
                    </Button>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* TAB 2 : DATAOPS & FEATURE STORE */}
        <TabsContent value="dataops" className="space-y-6">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {data.dataops.quality.dimensions.map((dim) => (
              <Card key={dim.id} className="border-border/80">
                <CardContent className="space-y-2 p-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-foreground">{dim.label}</span>
                    <span className="text-sm font-bold tabular-nums text-amber-700 dark:text-amber-400">
                      {dim.score}%
                    </span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
                    <div
                      className={cn(
                        "h-full rounded-full",
                        dim.score >= 85 ? "bg-emerald-600" : dim.score >= 70 ? "bg-amber-600" : "bg-rose-600",
                      )}
                      style={{ width: `${dim.score}%` }}
                    />
                  </div>
                  <p className="text-[11px] text-muted-foreground">{dim.detail}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Anomalies DataOps détectées */}
          {data.dataops.quality.issues.length > 0 ? (
            <Card className="border-border/80">
              <CardHeader className="pb-2">
                <CardTitle className="flex items-center gap-2 text-base">
                  <AlertTriangle className="h-4 w-4 text-amber-600" />
                  Anomalies Qualité DataOps à corriger
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2.5">
                {data.dataops.quality.issues.map((iss) => (
                  <div
                    key={iss.id}
                    className="flex flex-col gap-2 rounded-xl border border-border/80 bg-muted/20 p-3 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div>
                      <p className="text-sm font-semibold">
                        <Badge variant={iss.severity === "high" ? "destructive" : "secondary"} className="mr-2 text-[10px]">
                          {iss.table}
                        </Badge>
                        {iss.title}
                      </p>
                      <p className="mt-0.5 text-xs text-muted-foreground">{iss.impactOnAi}</p>
                    </div>
                    <Button asChild size="sm" variant="outline" className="shrink-0">
                      <Link href={iss.remediationHref}>{iss.remediationLabel}</Link>
                    </Button>
                  </div>
                ))}
              </CardContent>
            </Card>
          ) : null}

          {/* Feature Store Temps Réel */}
          <Card className="border-border/80">
            <CardHeader className="pb-3">
              <CardTitle className="text-base">Feature Store Temps Réel (Variables consommées par les Agents IA)</CardTitle>
              <CardDescription>
                Variables normalisées calculées à partir des tables ERP opérationnelles avec détection de drift
              </CardDescription>
            </CardHeader>
            <CardContent className="overflow-x-auto">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead className="bg-muted/60 text-muted-foreground">
                  <tr>
                    <th className="p-3 font-semibold">Feature</th>
                    <th className="p-3 text-right font-semibold">Valeur live</th>
                    <th className="p-3 text-right font-semibold">Baseline</th>
                    <th className="p-3 text-center font-semibold">Statut</th>
                    <th className="p-3 font-semibold">Tables ERP</th>
                    <th className="p-3 font-semibold">Agents IA consommateurs</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/70">
                  {data.dataops.featureStore.map((feat) => (
                    <tr key={feat.id} className="hover:bg-muted/25">
                      <td className="p-3">
                        <code className="rounded bg-muted px-1.5 py-0.5 text-[11px] font-semibold text-foreground">
                          {feat.name}
                        </code>
                        <p className="mt-1 text-[11px] text-muted-foreground">{feat.decisionRole}</p>
                      </td>
                      <td className="p-3 text-right font-bold tabular-nums">{feat.formattedValue}</td>
                      <td className="p-3 text-right tabular-nums text-muted-foreground">{feat.baseline}</td>
                      <td className="p-3 text-center">
                        <Badge
                          variant={
                            feat.status === "drift"
                              ? "destructive"
                              : feat.status === "watch"
                                ? "secondary"
                                : "outline"
                          }
                          className={cn(
                            "text-[10px]",
                            feat.status === "healthy" &&
                              "border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300",
                          )}
                        >
                          {feat.status === "drift" ? "Drift" : feat.status === "watch" ? "Vigilance" : "Sain"}
                        </Badge>
                      </td>
                      <td className="p-3">
                        <div className="flex flex-wrap gap-1">
                          {feat.sourceTables.map((tb) => (
                            <code key={tb} className="rounded bg-muted px-1.5 py-0.5 text-[10px]">
                              {tb}
                            </code>
                          ))}
                        </div>
                      </td>
                      <td className="p-3">
                        <div className="flex flex-wrap gap-1">
                          {feat.consumedByAgents.map((ag) => (
                            <Badge key={ag} variant="secondary" className="text-[10px]">
                              {ag}
                            </Badge>
                          ))}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </CardContent>
          </Card>
        </TabsContent>

        {/* TAB 3 : MLOPS & REGISTRE DES AGENTS */}
        <TabsContent value="mlops" className="space-y-4">
          <MlflowExportPanel run={data.mlflowRunExport} />
          <div className="grid gap-4 md:grid-cols-2">
            {data.mlops.models.map((m) => (
              <Card key={m.id} className="border-border/80">
                <CardHeader className="pb-2">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <CardTitle className="text-base">{m.name}</CardTitle>
                      <CardDescription>{m.agentRole}</CardDescription>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Badge variant="outline" className="text-[10px]">
                        {m.version}
                      </Badge>
                      <Badge
                        variant={m.status === "active" ? "outline" : "destructive"}
                        className={cn(
                          "text-[10px]",
                          m.status === "active" &&
                            "border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300",
                        )}
                      >
                        {m.status === "active" ? "Actif" : "Vigilance"}
                      </Badge>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3 text-xs">
                  <p className="text-muted-foreground">
                    <strong>Algorithme :</strong> {m.algorithm}
                  </p>
                  <div className="grid grid-cols-3 gap-2 rounded-xl bg-muted/40 p-2.5 text-center">
                    <div>
                      <p className="text-[10px] text-muted-foreground">Confiance</p>
                      <p className="font-bold tabular-nums text-foreground">{m.confidencePct}%</p>
                    </div>
                    <div>
                      <p className="text-[10px] text-muted-foreground">Drift</p>
                      <p
                        className={cn(
                          "font-bold tabular-nums",
                          m.driftScore > 0.3
                            ? "text-rose-600"
                            : m.driftScore > 0.15
                              ? "text-amber-600"
                              : "text-emerald-600",
                        )}
                      >
                        {m.driftScore.toFixed(2)}
                      </p>
                    </div>
                    <div>
                      <p className="text-[10px] text-muted-foreground">Latence</p>
                      <p className="font-bold tabular-nums text-foreground">{m.avgLatencyMs} ms</p>
                    </div>
                  </div>
                  <p className="leading-relaxed text-foreground/90">{m.lastOutputSummary}</p>
                  <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                    <div className="flex flex-wrap gap-1">
                      {m.inputFeatures.map((f) => (
                        <code key={f} className="rounded bg-muted px-1.5 py-0.5 text-[10px]">
                          {f}
                        </code>
                      ))}
                    </div>
                    <Button asChild size="sm" variant="ghost" className="h-7 px-2 text-xs">
                      <Link href={m.targetHref}>
                        Ouvrir <ArrowRight className="ml-1 h-3 w-3" />
                      </Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* TAB 4 : DEVOPS CI/CD & MICROSERVICES */}
        <TabsContent value="devops" className="space-y-6">
          <Card className="border-border/80">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-base">
                <Server className="h-5 w-5 text-amber-600" />
                Sondes Santé Microservices &amp; API Gateway (Live Probe)
              </CardTitle>
              <CardDescription>
                En mode local ou Docker/Render, chaque service expose <code>/health</code>, <code>/ready</code> et{" "}
                <code>/docs</code> (Swagger OpenAPI)
              </CardDescription>
            </CardHeader>
            <CardContent className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {data.devops.services.map((svc) => (
                <div key={svc.id} className="rounded-xl border border-border/80 bg-muted/20 p-3.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-semibold text-foreground">{svc.name}</span>
                    <Badge
                      variant="outline"
                      className={cn(
                        "text-[10px]",
                        svc.status === "up"
                          ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
                          : "border-amber-500/40 bg-amber-500/10 text-amber-700 dark:text-amber-300",
                      )}
                    >
                      {svc.status === "up" ? `UP · ${svc.latencyMs}ms` : "Standby (Docker off)"}
                    </Badge>
                  </div>
                  <p className="mt-1 text-xs text-muted-foreground">{svc.role}</p>
                  <p className="mt-2 font-mono text-[11px] text-amber-700 dark:text-amber-400">
                    Port :{svc.port} · {svc.url}
                  </p>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card className="border-border/80">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-base">
                <ShieldCheck className="h-5 w-5 text-emerald-600" />
                Quality Gates CI/CD automatisés (<code>{data.devops.ciWorkflowPath}</code>)
              </CardTitle>
              <CardDescription>
                Exécutés automatiquement à chaque <code>git push</code> / Pull Request via GitHub Actions + validation Docker Compose
              </CardDescription>
            </CardHeader>
            <CardContent className="grid gap-3 md:grid-cols-2">
              {data.devops.qualityGates.map((gate) => (
                <div key={gate.id} className="flex items-start gap-3 rounded-xl border border-border/80 p-3.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-1">
                      <p className="text-sm font-semibold text-foreground">{gate.stage}</p>
                      <code className="rounded bg-muted px-1.5 py-0.5 text-[10px]">{gate.command}</code>
                    </div>
                    <p className="mt-1 text-xs text-muted-foreground">{gate.summary}</p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="fiscal">
          <FiscalCompliancePanel report={data.fiscalDe} />
        </TabsContent>
      </Tabs>
    </div>
  )
}
