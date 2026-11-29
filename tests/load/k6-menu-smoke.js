/**
 * k6 smoke load — menu + gateway (local uniquement).
 * k6 run tests/load/k6-menu-smoke.js
 */
import http from "k6/http"
import { check, sleep } from "k6"

const GATEWAY = __ENV.API_GATEWAY_URL || "http://127.0.0.1:8080"

export const options = {
  scenarios: {
    menu_ramp: {
      executor: "ramping-vus",
      startVUs: 0,
      stages: [
        { duration: "15s", target: 10 },
        { duration: "30s", target: 50 },
        { duration: "15s", target: 0 },
      ],
      gracefulRampDown: "10s",
    },
  },
  thresholds: {
    http_req_failed: ["rate<0.05"],
    http_req_duration: ["p(95)<3000"],
  },
}

export default function () {
  const res = http.get(`${GATEWAY}/api/menu`)
  check(res, {
    "status 200": (r) => r.status === 200,
    "menu-service source": (r) => {
      try {
        const j = r.json()
        return j.source === "menu-service"
      } catch {
        return false
      }
    },
  })
  sleep(0.3)
}

export function handleSummary(data) {
  return { "tests/load/k6-menu-smoke-summary.json": JSON.stringify(data, null, 2) }
}