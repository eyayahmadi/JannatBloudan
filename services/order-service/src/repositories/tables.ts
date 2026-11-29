import type { Pool } from "pg"

export async function resolveRestaurantTableFromRef(
  pool: Pool,
  rawRef: string,
): Promise<{ id: number; table_number: number } | null> {
  const ref = rawRef.trim()
  if (!ref) return null

  if (/^\d+$/.test(ref)) {
    const n = Number(ref)
    const byId = await pool.query<{ id: number; table_number: number }>(
      `SELECT id, table_number FROM restaurant_tables WHERE id = $1 LIMIT 1`,
      [n],
    )
    if (byId.rows[0]) return byId.rows[0]
    const byNum = await pool.query<{ id: number; table_number: number }>(
      `SELECT id, table_number FROM restaurant_tables WHERE table_number = $1 LIMIT 1`,
      [n],
    )
    if (byNum.rows[0]) return byNum.rows[0]
    return { id: n, table_number: n }
  }

  const byCode = await pool.query<{ id: number; table_number: number }>(
    `SELECT id, table_number FROM restaurant_tables WHERE table_code = $1 LIMIT 1`,
    [ref],
  )
  if (byCode.rows[0]) return byCode.rows[0]

  const byIlike = await pool.query<{ id: number; table_number: number }>(
    `SELECT id, table_number FROM restaurant_tables WHERE table_code ILIKE $1 LIMIT 1`,
    [ref],
  )
  return byIlike.rows[0] ?? null
}

export async function ensureTableSession(pool: Pool, tableId: number): Promise<string> {
  const rpc = await pool.query<{ ensure_table_session: string }>(
    `SELECT ensure_table_session($1::integer) AS ensure_table_session`,
    [tableId],
  )
  if (rpc.rows[0]?.ensure_table_session) return String(rpc.rows[0].ensure_table_session)

  const existing = await pool.query<{ id: string }>(
    `SELECT id FROM table_sessions WHERE table_id = $1 AND closed_at IS NULL ORDER BY opened_at LIMIT 1`,
    [tableId],
  )
  if (existing.rows[0]?.id) return existing.rows[0].id

  const created = await pool.query<{ id: string }>(
    `INSERT INTO table_sessions (table_id) VALUES ($1) RETURNING id`,
    [tableId],
  )
  if (!created.rows[0]?.id) throw new Error("session create failed")
  return created.rows[0].id
}