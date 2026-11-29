/**
 * Test de résilience et d'isolation de pannes Microservices (exécution locale réelle)
 * ----------------------------------------------------------------------------------
 * Démarre réellement les builds compilés (`dist/`) de auth-service, reservation-service
 * et api-gateway sur des ports isolés, vérifie le routage, la sécurité auth (IDOR fix),
 * la validation des entrées, puis ARRÊTE reservation-service en direct pour prouver que :
 *   1. Les routes liées au service arrêté renvoient un 503 maîtrisé (UPSTREAM_UNAVAILABLE + x-correlation-id)
 *   2. L'API Gateway et les services indépendants (auth-service) continuent de fonctionner sans interruption.
 */
import test from "node:test"
import assert from "node:assert/strict"
import { spawn } from "node:child_process"
import path from "node:path"

const ROOT = path.resolve(process.cwd())
const AUTH_PORT = 4301
const RES_PORT = 4304
const GW_PORT = 4808

function startNodeService(relEntry, env) {
  const proc = spawn(process.execPath, [path.join(ROOT, relEntry)], {
    env: { ...process.env, ...env },
    stdio: ["ignore", "pipe", "pipe"],
  })
  return proc
}

async function waitForHealth(url, timeoutMs = 10000) {
  const deadline = Date.now() + timeoutMs
  while (Date.now() < deadline) {
    try {
      const res = await fetch(url)
      if (res.ok) return true
    } catch {
      /* retry */
    }
    await new Promise((r) => setTimeout(r, 150))
  }
  throw new Error(`Timeout waiting for ${url}`)
}

function stopProc(proc) {
  if (!proc || proc.killed) return
  try {
    proc.kill("SIGTERM")
  } catch {
    /* ignore */
  }
}

test("Microservices live: routage Gateway, sécurité Auth, validation Réservation & isolation de panne", async () => {
  const authProc = startNodeService("services/auth-service/dist/server.js", {
    PORT: String(AUTH_PORT),
    LOG_LEVEL: "silent",
    DATABASE_URL: "",
  })
  const resProc = startNodeService("services/reservation-service/dist/server.js", {
    PORT: String(RES_PORT),
    LOG_LEVEL: "silent",
    DATABASE_URL: "",
  })
  const gwProc = startNodeService("services/api-gateway/dist/server.js", {
    PORT: String(GW_PORT),
    LOG_LEVEL: "silent",
    AUTH_SERVICE_URL: `http://127.0.0.1:${AUTH_PORT}`,
    MENU_SERVICE_URL: "http://127.0.0.1:4399",
    ORDER_SERVICE_URL: "http://127.0.0.1:4398",
    RESERVATION_SERVICE_URL: `http://127.0.0.1:${RES_PORT}`,
  })

  try {
    await Promise.all([
      waitForHealth(`http://127.0.0.1:${AUTH_PORT}/health`),
      waitForHealth(`http://127.0.0.1:${RES_PORT}/health`),
      waitForHealth(`http://127.0.0.1:${GW_PORT}/health`),
    ])

    // 1. Gateway health + OpenAPI docs
    const gwHealth = await fetch(`http://127.0.0.1:${GW_PORT}/health`)
    assert.equal(gwHealth.status, 200)
    const gwHealthJson = await gwHealth.json()
    assert.equal(gwHealthJson.service, "api-gateway")

    const docsRes = await fetch(`http://127.0.0.1:${GW_PORT}/docs/json`)
    assert.equal(docsRes.status, 200, "Gateway OpenAPI spec must be reachable")

    // 2. Gateway /ready reports exact live per-service status
    const ready1 = await fetch(`http://127.0.0.1:${GW_PORT}/ready`)
    assert.equal(ready1.status, 200)
    const readyJson1 = await ready1.json()
    assert.equal(readyJson1.services.auth, "up")
    assert.equal(readyJson1.services.reservation, "up")
    assert.equal(readyJson1.degraded, true)

    // 3. Auth-service security: GET /users/:id without Bearer token must be rejected (401)
    const idorCheck = await fetch(`http://127.0.0.1:${AUTH_PORT}/users/00000000-0000-0000-0000-000000000001`)
    assert.equal(idorCheck.status, 401, "auth-service /users/:id must reject unauthenticated requests")

    // 4. Auth-service roles endpoint & invalid token check
    const rolesRes = await fetch(`http://127.0.0.1:${AUTH_PORT}/roles`)
    assert.equal(rolesRes.status, 200)
    const rolesJson = await rolesRes.json()
    assert.ok(rolesJson.roles.includes("Admin") && rolesJson.roles.includes("Waiter"))

    const badVerify = await fetch(`http://127.0.0.1:${GW_PORT}/api/auth/verify`, {
      method: "POST",
      headers: { Authorization: "Bearer invalid-token" },
    })
    assert.equal(badVerify.status, 401)

    // 5. Reservation validation via Gateway: empty payload -> 400
    const badRes = await fetch(`http://127.0.0.1:${GW_PORT}/api/reservations`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({}),
    })
    assert.equal(badRes.status, 400, "Invalid reservation payload must return 400")

    // 6. FAULT ISOLATION: kill reservation-service live
    stopProc(resProc)
    await new Promise((r) => setTimeout(r, 400))

    // 6a. Stopped service route returns controlled 503 with x-correlation-id
    const downRes = await fetch(`http://127.0.0.1:${GW_PORT}/api/reservations`)
    assert.equal(downRes.status, 503, "Gateway must return controlled 503 when upstream is stopped")
    assert.ok(downRes.headers.get("x-correlation-id"), "Gateway must include x-correlation-id on 503")
    const downBody = await downRes.json()
    assert.equal(downBody.code, "UPSTREAM_UNAVAILABLE")

    // 6b. Gateway /ready reflects reservation=down while auth=up
    const ready2 = await fetch(`http://127.0.0.1:${GW_PORT}/ready`)
    assert.equal(ready2.status, 200)
    const readyJson2 = await ready2.json()
    assert.equal(readyJson2.services.reservation, "down")
    assert.equal(readyJson2.services.auth, "up")

    // 6c. Unrelated service (auth-service) continues working normally through Gateway
    const stillAlive = await fetch(`http://127.0.0.1:${GW_PORT}/api/auth/verify`, {
      method: "POST",
      headers: { Authorization: "Bearer invalid-token" },
    })
    assert.equal(stillAlive.status, 401, "Unrelated auth-service must remain operational during reservation outage")
  } finally {
    stopProc(gwProc)
    stopProc(resProc)
    stopProc(authProc)
  }
})
