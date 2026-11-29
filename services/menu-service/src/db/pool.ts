import pg from "pg"
import { env } from "../config/env.js"

let pool: pg.Pool | null = null

export function getPool(): pg.Pool {
  if (!pool) {
    pool = new pg.Pool({
      connectionString: env.databaseUrl,
      max: 10,
      connectionTimeoutMillis: 8_000,
    })
  }
  return pool
}

export async function checkDb(): Promise<boolean> {
  try {
    const client = await getPool().connect()
    await client.query("SELECT 1")
    client.release()
    return true
  } catch {
    return false
  }
}