import { createRemoteJWKSet, jwtVerify } from "jose"

const supabaseUrl = process.env.SUPABASE_URL?.replace(/\/$/, "")
const jwtSecret = process.env.SUPABASE_JWT_SECRET

let jwks: ReturnType<typeof createRemoteJWKSet> | null = null

function getJwks() {
  if (!supabaseUrl) return null
  if (!jwks) jwks = createRemoteJWKSet(new URL(`${supabaseUrl}/auth/v1/.well-known/jwks.json`))
  return jwks
}

export type AuthUser = {
  sub: string
  email?: string
  role?: string
}

export async function verifyBearer(token: string | undefined): Promise<AuthUser | null> {
  if (!token?.startsWith("Bearer ")) return null
  const raw = token.slice(7).trim()
  if (!raw) return null
  try {
    if (jwtSecret) {
      const { payload } = await jwtVerify(raw, new TextEncoder().encode(jwtSecret))
      const role =
        (payload.role as string) ||
        (payload.user_metadata as { role?: string } | undefined)?.role ||
        "CLIENT"
      return { sub: String(payload.sub), email: payload.email as string | undefined, role }
    }
    const keys = getJwks()
    if (!keys) return null
    const { payload } = await jwtVerify(raw, keys)
    const role = (payload.user_metadata as { role?: string } | undefined)?.role ?? "CLIENT"
    return { sub: String(payload.sub), email: payload.email as string | undefined, role }
  } catch {
    return null
  }
}