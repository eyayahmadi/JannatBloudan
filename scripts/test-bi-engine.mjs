import test from "node:test"
import assert from "node:assert/strict"
import fs from "node:fs"
import path from "node:path"
import {
  BI_CHARTS,
  BI_DIMENSIONS,
  BI_METRICS,
  BI_PRESETS,
  buildDemoBiPayload,
  classifyMenuEngineering,
  generateBiDecisions,
  pctDelta,
  recommendChartType,
} from "../lib/bi/bi-engine.ts"

const ROOT = path.resolve(process.cwd())

test("BI catalog exposes all key metrics, dimensions, charts, and presets", () => {
  assert.ok(BI_METRICS.length >= 5, "At least 5 BI metrics")
  assert.ok(BI_DIMENSIONS.length >= 8, "At least 8 BI dimensions")
  assert.ok(BI_CHARTS.length >= 10, "At least 10 chart types")
  assert.ok(BI_PRESETS.length >= 6, "At least 6 one-click presets")
})

test("recommendChartType selects optimal visualization for each (dimension × metric) pair", () => {
  assert.equal(recommendChartType("day", "revenue").recommended, "composed")
  assert.equal(recommendChartType("day", "avgBasket").recommended, "line")
  assert.equal(recommendChartType("hour", "orders").recommended, "area")
  assert.equal(recommendChartType("weekday", "revenue").recommended, "bar")
  assert.equal(recommendChartType("product", "revenue").recommended, "scatter")
  assert.equal(recommendChartType("product", "quantity").recommended, "horizontalBar")
  assert.equal(recommendChartType("category", "revenue").recommended, "horizontalBar")
  assert.equal(recommendChartType("channel", "revenue").recommended, "donut")
  assert.equal(recommendChartType("paymentMethod", "revenue").recommended, "donut")
  assert.equal(recommendChartType("station", "quantity").recommended, "bar")
})

test("classifyMenuEngineering partitions products into Stars, Plowhorses, Puzzles, and Dogs", () => {
  const sample = [
    { key: "1", label: "Star Dish", revenue: 1000, orders: 50, avgBasket: 20, quantity: 60, estimatedMargin: 650, sharePct: 50 },
    { key: "2", label: "Plowhorse", revenue: 200, orders: 40, avgBasket: 5, quantity: 50, estimatedMargin: 120, sharePct: 10 },
    { key: "3", label: "Puzzle", revenue: 700, orders: 10, avgBasket: 70, quantity: 10, estimatedMargin: 480, sharePct: 35 },
    { key: "4", label: "Dog", revenue: 100, orders: 5, avgBasket: 20, quantity: 5, estimatedMargin: 50, sharePct: 5 },
  ]
  const classified = classifyMenuEngineering(sample)
  assert.equal(classified[0].quadrant, "star")
  assert.equal(classified[1].quadrant, "plowhorse")
  assert.equal(classified[2].quadrant, "puzzle")
  assert.equal(classified[3].quadrant, "dog")
})

test("buildDemoBiPayload and generateBiDecisions produce coherent ERP collection & decisions", () => {
  const payload = buildDemoBiPayload("7d", { channel: "all", station: "all" }, 12)
  assert.equal(payload.ok, true)
  assert.ok(payload.collectionSources.length === 8, "8 ERP collection sources tracked")
  assert.ok(payload.totalRecordsCollected > 0, "Total records collected > 0")
  assert.ok(payload.heatmap.length === 42, "7 weekdays × 6 time slots = 42 heatmap cells")
  assert.ok(payload.decisions.length >= 3, "At least 3 real-time decisions generated")
  assert.match(payload.executiveNarrative, /ERP a collecté/)

  const customDecisions = generateBiDecisions({
    kpis: { ...payload.kpis, outOfStockCount: 2, cancellationRatePct: 8.5, cancelledOrders: 12 },
    byProduct: payload.dimensions.product,
    byCategory: payload.dimensions.category,
    byChannel: payload.dimensions.channel,
    byHour: payload.dimensions.hour,
    byStation: payload.dimensions.station,
  })
  assert.ok(customDecisions.some((d) => d.id === "dec-stock-alert" && d.priority === "high"))
  assert.ok(customDecisions.some((d) => d.id === "dec-cancellations" && d.priority === "high"))
  assert.equal(pctDelta(120, 100), 20)
  assert.equal(pctDelta(80, 100), -20)
})

test("BI API routes enforce RBAC authentication", () => {
  const biRoute = fs.readFileSync(path.join(ROOT, "app/api/admin/bi/route.ts"), "utf8")
  assert.match(biRoute, /requireRoles\(\["ADMIN",\s*"STAFF"\]\)/)
  const analyticsRoute = fs.readFileSync(path.join(ROOT, "app/api/ai/analytics/route.ts"), "utf8")
  assert.match(analyticsRoute, /requireRoles\(\["ADMIN",\s*"STAFF"\]\)/)
})
