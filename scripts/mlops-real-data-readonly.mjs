#!/usr/bin/env node
/**
 * Benchmark MLOps sur historique réel (lecture seule) si >= 28 jours disponibles.
 * Usage: node --env-file=.env.local scripts/mlops-real-data-readonly.mjs
 */
import fs from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"
import {
  aggregateOrdersToDailySeries,
  trainAndForecastSales,
  persistForecastArtifact,
} from "../lib/ml/sales-forecast-model.ts"

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")
const out = path.join(root, "docs/final-validation/MLOPS-REAL-DATA-REPORT-LATEST.md")

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY

const lines = []
const push = (s) => lines.push(s)

push(`# MLOps — données réelles restaurant — ${new Date().toISOString()}`)
push("")
push("Commande : `node --env-file=.env.local scripts/mlops-real-data-readonly.mjs`")
push("")
push("## Origine des 90 jours (benchmark automatisé `npm run test:mlops`)")
push("")
push(
  "- Les **90 jours** du test `MLOps 3` proviennent de **`buildOfflineBenchmarkDailySeries(90)`** : série **synthétique déterministe**, étiquetée `dataOrigin: synthetic_benchmark_90d`.",
)
push("- Ce n'est **pas** un export de la base production ; c'est un banc d'essai reproductible pour valider split 3-way, CV glissante et Champion/Rollback.")
push("")
push("## Exécution sur données réelles (cette campagne)")
push("")

if (!supabaseUrl || !serviceKey) {
  push("**BLOQUÉ** : variables Supabase manquantes.")
  fs.writeFileSync(out, lines.join("\n") + "\n")
  process.exit(1)
}

try {
  const since = new Date()
  since.setUTCDate(since.getUTCDate() - 120)
  const url =
    `${supabaseUrl}/rest/v1/orders?select=created_at,total,status` +
    `&created_at=gte.${since.toISOString()}` +
    `&order=created_at.asc&limit=5000`
  const res = await fetch(url, {
    headers: {
      apikey: serviceKey,
      Authorization: `Bearer ${serviceKey}`,
    },
  })
  if (!res.ok) throw new Error(`orders HTTP ${res.status}`)
  const rows = await res.json()
  const series = aggregateOrdersToDailySeries(rows)
  push(`- Lignes commandes lues (≤5000, 120j fenêtre) : **${rows.length}**`)
  push(`- Jours agrégés (CA journalier, annulations exclues) : **${series.length}**`)
  push("")

  if (series.length < 28) {
    push(
      "**Données insuffisantes** pour un benchmark hors-ligne fiable (< 28 jours de CA). Le rapport PFE doit mentionner cette limite ; le banc synthétique 90j reste la preuve algorithmique.",
    )
  } else {
    const artifact = trainAndForecastSales(series, {
      horizonDays: 14,
      dataOrigin: "supabase_rest_readonly",
      dataOriginNote: `Export REST lecture seule, ${rows.length} commandes, ${series.length} jours.`,
    })
    const saved = persistForecastArtifact(artifact, path.join(root, "data/ml-artifacts"))
    push(`- Split : Train ${artifact.split.trainDays}j / Val ${artifact.split.validationDays}j / Test ${artifact.split.testDays}j`)
    push(`- Champion : **${artifact.selectedChampion}** (v${artifact.modelVersion})`)
    push(`- Test OLS : MAE=${artifact.evaluation.seasonalOls.maeEur}€, RMSE=${artifact.evaluation.seasonalOls.rmseEur}€, WAPE=${artifact.evaluation.seasonalOls.wapePct}%`)
    push(`- Test Naive J-7 : MAE=${artifact.evaluation.naiveBaselineJ7.maeEur}€, WAPE=${artifact.evaluation.naiveBaselineJ7.wapePct}%`)
    push(`- Rolling-Origin CV : ${artifact.rollingOriginCv.foldsCount} plis, win-rate OLS ${artifact.rollingOriginCv.aggregate.olsWinRatePct}%`)
    push(`- Drift : **${artifact.drift.status}** (${artifact.drift.meanShiftPct}% shift)`)
    push(`- Artefact : \`${path.relative(root, saved.latestPath)}\``)
    push("")
    push("**MLflow** : non intégré — persistance locale versionnée (`data/ml-artifacts/`) suffisante pour le périmètre PFE sans surcharge ops.")
  }
} catch (e) {
  push(`**ÉCHEC** : ${e instanceof Error ? e.message : e}`)
  push("")
  push("Voir diagnostic Supabase. Tant que l'API/DB est injoignable, seul le benchmark synthétique est exécutable.")
}

fs.mkdirSync(path.dirname(out), { recursive: true })
fs.writeFileSync(out, lines.join("\n") + "\n")
console.log("Wrote", out)