"use client"

import { useCallback, useEffect, useState } from "react"
import { onRealtimeRefresh, scopeMatches } from "@/lib/realtime/bus"
import { useI18n } from "@/lib/i18n/context"
import {
  buildDeliveryCategories,
  mapApiToDeliveryMenuItem,
  type DeliveryMenuItem,
} from "@/lib/menu/delivery-menu-item"

export function useDeliveryMenu(pollMs = 15_000) {
  const { locale } = useI18n()
  const [items, setItems] = useState<DeliveryMenuItem[]>([])
  const [categories, setCategories] = useState(buildDeliveryCategories([]))
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const load = useCallback(async () => {
    try {
      const qs = new URLSearchParams({
        include_unavailable: "1",
        locale,
        _: String(Date.now()),
      })
      const res = await fetch(`/api/menu?${qs.toString()}`, {
        cache: "no-store",
        headers: {
          "Cache-Control": "no-cache",
          Pragma: "no-cache",
        },
      })
      const json = await res.json()
      if (!res.ok) {
        setError(typeof json.error === "string" ? json.error : "Erreur menu")
        return
      }
      setCategories(buildDeliveryCategories(json.categories ?? []))
      setItems((json.items ?? []).map((p: Record<string, unknown>) => mapApiToDeliveryMenuItem(p)))
      setError(null)
    } catch {
      setError("Réseau indisponible")
    } finally {
      setLoading(false)
    }
  }, [locale])

  useEffect(() => {
    void load()
    const id = window.setInterval(() => void load(), pollMs)
    const unsub = onRealtimeRefresh((scope) => {
      if (scopeMatches("menu", scope)) void load()
    })
    const onVisibility = () => {
      if (document.visibilityState === "visible") void load()
    }
    document.addEventListener("visibilitychange", onVisibility)
    return () => {
      window.clearInterval(id)
      unsub()
      document.removeEventListener("visibilitychange", onVisibility)
    }
  }, [load, pollMs])

  return { items, categories, loading, error, reload: load }
}
