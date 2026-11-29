/**
 * Script k6 standard (prêt pour exécution : k6 run scripts/load-test-k6.js)
 * Cible par défaut : environnement local isolé (JAMAIS la production sans accord).
 */
import http from "k6/http"
import { check, sleep } from "k6"

export const options = {
  stages: [
    { duration: "15s", target: 10 },
    { duration: "20s", target: 50 },
    { duration: "20s", target: 100 },
    { duration: "10s", target: 0 },
  ],
  thresholds: {
    http_req_failed: ["rate<0.02"],
    http_req_duration: ["p(95)<600"],
  },
}

const BASE = __ENV.BASE_URL || "http://127.0.0.1:3000"
const GW = __ENV.API_GATEWAY_URL || "http://127.0.0.1:8080"

export default function () {
  const r1 = http.get(`${BASE}/menu`)
  check(r1, { "menu page 200": (r) => r.status === 200 })

  const r2 = http.get(`${BASE}/table/1/menu`)
  check(r2, { "qr menu 200": (r) => r.status === 200 })

  if (__ENV.INCLUDE_GATEWAY === "1") {
    const r3 = http.get(`${GW}/health`)
    check(r3, { "gateway health 200": (r) => r.status === 200 })
  }

  sleep(0.2)
}
