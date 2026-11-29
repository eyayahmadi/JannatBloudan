/** Bus léger pour synchroniser les hooks après événements Supabase Realtime et entre onglets. */

export type RealtimeScope = "orders" | "tables" | "stations" | "menu" | "alerts" | "all"

export const REALTIME_REFRESH = "jb:realtime:refresh"
export const REALTIME_STATUS = "jb:realtime:status"
const BROADCAST_CHANNEL_NAME = "jb:realtime:cross-tab"
const STORAGE_PING_KEY = "jb:realtime:ping"

export type RealtimeConnectionStatus = "connecting" | "live" | "polling"

let currentStatus: RealtimeConnectionStatus = "connecting"
const TAB_ID = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`
let crossTabChannel: BroadcastChannel | null = null
let crossTabInitialized = false

function emitLocalRefresh(scope: RealtimeScope) {
  if (typeof window === "undefined") return
  window.dispatchEvent(new CustomEvent(REALTIME_REFRESH, { detail: { scope } }))
}

function ensureCrossTabBridge() {
  if (typeof window === "undefined" || crossTabInitialized) return
  crossTabInitialized = true

  try {
    if (typeof BroadcastChannel !== "undefined") {
      crossTabChannel = new BroadcastChannel(BROADCAST_CHANNEL_NAME)
      crossTabChannel.onmessage = (event: MessageEvent<{ scope?: RealtimeScope; tabId?: string }>) => {
        const data = event.data
        if (!data || data.tabId === TAB_ID) return
        emitLocalRefresh(data.scope ?? "all")
      }
    }
  } catch {
    crossTabChannel = null
  }

  window.addEventListener("storage", (e: StorageEvent) => {
    if (e.key !== STORAGE_PING_KEY || !e.newValue) return
    try {
      const parsed = JSON.parse(e.newValue) as { scope?: RealtimeScope; tabId?: string }
      if (parsed.tabId === TAB_ID) return
      emitLocalRefresh(parsed.scope ?? "all")
    } catch {
      /* ignore malformed storage payload */
    }
  })
}

export function setRealtimeStatus(status: RealtimeConnectionStatus) {
  if (typeof window === "undefined") return
  currentStatus = status
  window.dispatchEvent(new CustomEvent(REALTIME_STATUS, { detail: { status } }))
}

export function getRealtimeStatus(): RealtimeConnectionStatus {
  return currentStatus
}

export function onRealtimeStatus(
  handler: (status: RealtimeConnectionStatus) => void,
): () => void {
  if (typeof window === "undefined") return () => {}
  const listener = (e: Event) => {
    const status = (e as CustomEvent<{ status?: RealtimeConnectionStatus }>).detail?.status
    if (status) handler(status)
  }
  window.addEventListener(REALTIME_STATUS, listener)
  return () => window.removeEventListener(REALTIME_STATUS, listener)
}

export function dispatchRealtimeRefresh(scope: RealtimeScope = "all") {
  if (typeof window === "undefined") return
  ensureCrossTabBridge()
  emitLocalRefresh(scope)

  const payload = { scope, tabId: TAB_ID, ts: Date.now() }
  try {
    crossTabChannel?.postMessage(payload)
  } catch {
    /* ignore */
  }
  try {
    window.localStorage.setItem(STORAGE_PING_KEY, JSON.stringify(payload))
  } catch {
    /* ignore quota / privacy mode */
  }
}

export function onRealtimeRefresh(
  handler: (scope: RealtimeScope) => void,
): () => void {
  if (typeof window === "undefined") return () => {}
  ensureCrossTabBridge()
  const listener = (e: Event) => {
    const scope = (e as CustomEvent<{ scope?: RealtimeScope }>).detail?.scope ?? "all"
    handler(scope)
  }
  window.addEventListener(REALTIME_REFRESH, listener)
  return () => window.removeEventListener(REALTIME_REFRESH, listener)
}

export function scopeMatches(wanted: RealtimeScope | RealtimeScope[], incoming: RealtimeScope) {
  if (incoming === "all") return true
  const list = Array.isArray(wanted) ? wanted : [wanted]
  return list.includes(incoming) || list.includes("all")
}
