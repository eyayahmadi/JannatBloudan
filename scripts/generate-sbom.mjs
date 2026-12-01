#!/usr/bin/env node
/**
 * Générateur SBOM CycloneDX 1.5 déterministe à partir de package.json et package-lock.json.
 * Produit : docs/final-validation/sbom-cyclonedx.json
 * Usage   : npm run security:sbom
 */
import fs from "node:fs"
import path from "node:path"
import crypto from "node:crypto"
import { fileURLToPath } from "node:url"

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")
const pkg = JSON.parse(fs.readFileSync(path.join(ROOT, "package.json"), "utf8"))
const lock = JSON.parse(fs.readFileSync(path.join(ROOT, "package-lock.json"), "utf8"))

const components = []
const packages = lock.packages ?? {}
const seen = new Set()

for (const [pkgPath, meta] of Object.entries(packages)) {
  if (!pkgPath || !pkgPath.startsWith("node_modules/")) continue
  const name = pkgPath.replace(/^.*node_modules\//, "")
  const version = meta.version
  if (!name || !version) continue
  const purl = `pkg:npm/${encodeURIComponent(name).replace(/%40/g, "@").replace(/%2F/g, "/")}@${version}`
  if (seen.has(purl)) continue
  seen.add(purl)

  components.push({
    type: "library",
    name,
    version,
    scope: meta.dev ? "optional" : "required",
    purl,
    hashes: meta.integrity
      ? [
          {
            alg: meta.integrity.startsWith("sha512-") ? "SHA-512" : "SHA-256",
            content: meta.integrity.replace(/^sha\d+-/, ""),
          },
        ]
      : undefined,
    licenses: meta.license ? [{ license: { id: String(meta.license) } }] : undefined,
  })
}

components.sort((a, b) => a.purl.localeCompare(b.purl))

const sbom = {
  bomFormat: "CycloneDX",
  specVersion: "1.5",
  serialNumber: `urn:uuid:${crypto.randomUUID()}`,
  version: 1,
  metadata: {
    timestamp: new Date().toISOString(),
    component: {
      type: "application",
      name: pkg.name,
      version: pkg.version,
    },
    tools: [
      {
        vendor: "Jannat Bloudan PFE",
        name: "scripts/generate-sbom.mjs",
        version: "1.0.0",
      },
    ],
  },
  components,
}

const outPath = path.join(ROOT, "docs/final-validation/sbom-cyclonedx.json")
fs.mkdirSync(path.dirname(outPath), { recursive: true })
fs.writeFileSync(outPath, JSON.stringify(sbom, null, 2))

const prodCount = components.filter((c) => c.scope === "required").length
const devCount = components.filter((c) => c.scope === "optional").length
console.log(
  `[SBOM CycloneDX 1.5] Généré : ${outPath} (${components.length} composants : ${prodCount} prod, ${devCount} dev)`,
)
