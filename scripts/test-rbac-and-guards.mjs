/**
 * Tests unitaires RBAC + garde-fous de sécurité API (sans serveur requis).
 * Run: node --test scripts/test-rbac-and-guards.mjs
 */
import { describe, it } from "node:test"
import assert from "node:assert/strict"
import fs from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT = path.resolve(__dirname, "..")

function walkFiles(dir, predicate, acc = []) {
  if (!fs.existsSync(dir)) return acc
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (["node_modules", ".next", ".git", "dist", "frontend", "backend"].includes(entry.name)) {
      continue
    }
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) {
      walkFiles(full, predicate, acc)
    } else if (predicate(full, entry.name)) {
      acc.push(full)
    }
  }
  return acc
}

describe("RBAC — cohérence des rôles (lib/auth/roles.ts)", () => {
  const rolesSource = fs.readFileSync(path.join(ROOT, "lib/auth/roles.ts"), "utf8")

  it("déclare les 8 rôles canoniques et les alias rétrocompatibles", () => {
    for (const role of [
      "ADMIN",
      "SERVER",
      "KITCHEN",
      "BAR",
      "SHISHA",
      "CASHIER",
      "DELIVERY",
      "CLIENT",
    ]) {
      assert.match(rolesSource, new RegExp(`"${role}"`), `Rôle manquant: ${role}`)
    }
  })

  it("mappe chaque rôle interne vers son dashboard dédié", () => {
    const expected = [
      ['"ADMIN"', '"/admin"'],
      ['"SERVER"', '"/server/tables"'],
      ['"KITCHEN"', '"/kitchen/orders"'],
      ['"BAR"', '"/bar/orders"'],
      ['"SHISHA"', '"/shisha/orders"'],
      ['"CASHIER"', '"/caisse"'],
      ['"DELIVERY"', '"/delivery/dashboard"'],
    ]
    for (const [role, target] of expected) {
      assert.ok(rolesSource.includes(role), `Case manquant pour ${role}`)
      assert.ok(rolesSource.includes(target), `Dashboard manquant ${target}`)
    }
  })

  it("exclut CLIENT des INTERNAL_ROLES", () => {
    const match = rolesSource.match(/INTERNAL_ROLES[\s\S]*?\[([\s\S]*?)\]/)
    assert.ok(match, "INTERNAL_ROLES introuvable")
    assert.ok(!match[1].includes('"CLIENT"'), "CLIENT ne doit jamais être dans INTERNAL_ROLES")
  })
})

describe("Sécurité serveur — validation JWT & protection des secrets", () => {
  it("lib/auth/admin-api.ts valide la session via auth.getUser() côté serveur", () => {
    const src = fs.readFileSync(path.join(ROOT, "lib/auth/admin-api.ts"), "utf8")
    assert.match(src, /supabase\.auth\.getUser\(\)/, "auth.getUser() requis côté serveur")
    assert.doesNotMatch(src, /supabase\.auth\.getSession\(\)/, "Éviter auth.getSession() pour l'auth serveur")
  })

  it("SUPABASE_SERVICE_ROLE_KEY n'est jamais référencée dans un composant client", () => {
    const tsxFiles = walkFiles(ROOT, (_full, name) => /\.(ts|tsx)$/.test(name))
    const violations = []
    for (const file of tsxFiles) {
      const content = fs.readFileSync(file, "utf8")
      const isClient = /^\s*["']use client["']/.test(content)
      if (isClient && content.includes("SUPABASE_SERVICE_ROLE_KEY")) {
        violations.push(path.relative(ROOT, file))
      }
    }
    assert.deepEqual(violations, [], `Service role exposée côté client: ${violations.join(", ")}`)
  })

  it("lib/config/portal-demo.ts désactive les données démo par défaut en production", () => {
    const src = fs.readFileSync(path.join(ROOT, "lib/config/portal-demo.ts"), "utf8")
    assert.match(src, /process\.env\.NODE_ENV\s*===\s*["']development["']/)
  })
})

describe("Sécurité API — couverture des gardes RBAC serveur", () => {
  const PROTECTED_DIRS = [
    "app/api/admin",
    "app/api/caisse",
    "app/api/staff",
    "app/api/stock",
    "app/api/expenses",
    "app/api/settings",
    "app/api/pos",
    "app/api/agents",
  ]

  const GUARD_PATTERN =
    /(requireAdmin|requireRoles|requireStaff|requireCaisse|requireCashier|getCurrentSessionUser|auth\.getUser|resolveCaisseActor|requirePos)/

  for (const relDir of PROTECTED_DIRS) {
    it(`100 % des routes sous ${relDir} vérifient l'authentification / les rôles`, () => {
      const routes = walkFiles(path.join(ROOT, relDir), (_full, name) => name === "route.ts")
      assert.ok(routes.length > 0, `Aucune route trouvée dans ${relDir}`)

      const unguarded = []
      for (const routeFile of routes) {
        const content = fs.readFileSync(routeFile, "utf8")
        if (!GUARD_PATTERN.test(content)) {
          unguarded.push(path.relative(ROOT, routeFile))
        }
      }
      assert.deepEqual(
        unguarded,
        [],
        `Routes sans garde serveur dans ${relDir}: ${unguarded.join(", ")}`,
      )
    })
  }

  it("app/api/invoices/[id]/route.ts protège PATCH et DELETE par requireRoles", () => {
    const src = fs.readFileSync(path.join(ROOT, "app/api/invoices/[id]/route.ts"), "utf8")
    const patchSection = src.slice(src.indexOf("export async function PATCH"))
    const deleteSection = src.slice(src.indexOf("export async function DELETE"))
    assert.match(patchSection, /requireRoles\(/, "PATCH /api/invoices/[id] doit exiger un rôle")
    assert.match(deleteSection, /requireRoles\(/, "DELETE /api/invoices/[id] doit exiger un rôle")
  })
})
