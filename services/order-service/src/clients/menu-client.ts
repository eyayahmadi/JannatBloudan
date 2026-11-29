const base = () => (process.env.MENU_SERVICE_URL ?? "http://127.0.0.1:3002").replace(/\/$/, "")

export type ValidatedLine = {
  productId: string
  name: string
  name_ar: string | null
  price: number
  available: boolean
  image_url: string | null
  station: string | null
}

export async function validateOrderItems(
  items: Array<{ productId?: string; slug?: string; quantity: number }>,
): Promise<ValidatedLine[]> {
  const headers: Record<string, string> = { "content-type": "application/json" }
  const token = process.env.INTERNAL_SERVICE_TOKEN
  if (token) headers["x-internal-token"] = token
  const res = await fetch(`${base()}/internal/validate-items`, {
    method: "POST",
    headers,
    body: JSON.stringify({ items }),
    signal: AbortSignal.timeout(8000),
  })
  if (!res.ok) {
    const err = (await res.json().catch(() => ({}))) as { error?: string }
    throw new Error(err.error ?? `Menu service error ${res.status}`)
  }
  const data = (await res.json()) as { items: ValidatedLine[] }
  return data.items
}