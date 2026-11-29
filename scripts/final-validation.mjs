#!/usr/bin/env node
/**
 * Rapport de validation finale (sans donn{ées prod).
 * npm run final:validate
 */
import { execSync } from "node:child_process"
import fs from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")
const report = {
  generatedAt: new Date().toISOString(),
  steps: [],
}

function run(name, cmd) {
  try {
    execSync(cmd, { cwd: root, stdio: "pipe", encoding: "utf8" })
    report.steps.push({ name, status: "pass" })
  } catch (e) {
    const err = e
    report.steps.push({
      name,
      status: "fail",
      output: (err.stdout || err.stderr || err.message || "").slice(0, 4000),
    })
  }
}

run("typecheck", "npm run typecheck")
run("build", "npm run build")

const services = ["auth-service", "menu-service", "order-service", "reservation-service", "api-gateway"]
for (const s of services) {
  const dist = path.join(root, "services", s, "dist", "server.js")
  report.steps.push({
    name: `microservice:${s}:dist`,
    status: fs.existsSync(dist) ? "pass" : "skip",
  })
}

const out = path.join(root, "docs", "final-validation-report.json")
fs.writeFileSync(out, JSON.stringify(report, null, 2))
console.log(JSON.stringify(report, null, 2))
const failed = report.steps.filter((s) => s.status === "fail")
process.exit(failed.length ? 1 : 0)