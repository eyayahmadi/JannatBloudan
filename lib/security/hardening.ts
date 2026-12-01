import crypto from "node:crypto"

/**
 * Vérification réelle des magic bytes binaires d'images uploadées (défense OWASP File Upload).
 * Empêche le contournement via falsification de l'en-tête MIME Content-Type.
 */
export function validateImageMagicBytes(
  buf: ArrayBuffer | Uint8Array,
  declaredMime: string,
): { ok: boolean; detected: "png" | "jpeg" | "webp" | "unknown" } {
  const bytes = buf instanceof Uint8Array ? buf : new Uint8Array(buf)
  if (bytes.length < 12) return { ok: false, detected: "unknown" }

  const mime = declaredMime.toLowerCase().trim()

  // PNG: 89 50 4E 47 0D 0A 1A 0A
  const isPng =
    bytes[0] === 0x89 &&
    bytes[1] === 0x50 &&
    bytes[2] === 0x4e &&
    bytes[3] === 0x47 &&
    bytes[4] === 0x0d &&
    bytes[5] === 0x0a &&
    bytes[6] === 0x1a &&
    bytes[7] === 0x0a

  // JPEG: FF D8 FF
  const isJpeg = bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff

  // WebP: RIFF .... WEBP
  const isWebp =
    bytes[0] === 0x52 &&
    bytes[1] === 0x49 &&
    bytes[2] === 0x46 &&
    bytes[3] === 0x46 &&
    bytes[8] === 0x57 &&
    bytes[9] === 0x45 &&
    bytes[10] === 0x42 &&
    bytes[11] === 0x50

  if (isPng) return { ok: mime === "image/png", detected: "png" }
  if (isJpeg) return { ok: mime === "image/jpeg" || mime === "image/jpg", detected: "jpeg" }
  if (isWebp) return { ok: mime === "image/webp", detected: "webp" }
  return { ok: false, detected: "unknown" }
}

/**
 * Rate limiter en fenêtre glissante en mémoire avec borne de taille (anti-DoS / anti-card-testing).
 * Note : sur un déploiement multi-instances serverless, compléter par un store Redis/Upstash partagé.
 */
const RATE_BUCKETS = new Map<string, number[]>()
const MAX_RATE_BUCKETS = 10_000

export function checkSlidingWindowRateLimit(
  bucketKey: string,
  maxRequests: number,
  windowMs: number,
  nowMs = Date.now(),
): { allowed: boolean; remaining: number; resetInMs: number } {
  if (RATE_BUCKETS.size >= MAX_RATE_BUCKETS && !RATE_BUCKETS.has(bucketKey)) {
    // Éviction FIFO bornée pour éviter toute saturation mémoire
    const oldestKey = RATE_BUCKETS.keys().next().value
    if (oldestKey) RATE_BUCKETS.delete(oldestKey)
  }

  const cutoff = nowMs - windowMs
  const existing = (RATE_BUCKETS.get(bucketKey) ?? []).filter((ts) => ts > cutoff)

  if (existing.length >= maxRequests) {
    RATE_BUCKETS.set(bucketKey, existing)
    const oldest = existing[0] ?? nowMs
    return {
      allowed: false,
      remaining: 0,
      resetInMs: Math.max(100, oldest + windowMs - nowMs),
    }
  }

  existing.push(nowMs)
  RATE_BUCKETS.set(bucketKey, existing)
  return {
    allowed: true,
    remaining: Math.max(0, maxRequests - existing.length),
    resetInMs: windowMs,
  }
}

export function resetRateLimitBucketsForTests(): void {
  RATE_BUCKETS.clear()
}

const SENSITIVE_KEY_PATTERN =
  /password|secret|token|authorization|cookie|cvv|card_?number|iban|client_?secret|api_?key|service_?role/i

/**
 * Assainissement récursif des métadonnées avant écriture dans audit_logs :
 * empêche toute duplication accidentelle de secrets ou données bancaires sensibles.
 */
export function sanitizeAuditMetadata(
  value: Record<string, unknown> | null | undefined,
  depth = 0,
): Record<string, unknown> | null {
  if (!value || typeof value !== "object" || depth > 5) return null
  const out: Record<string, unknown> = {}
  for (const [k, v] of Object.entries(value)) {
    if (SENSITIVE_KEY_PATTERN.test(k)) {
      out[k] = "[REDACTED]"
      continue
    }
    if (v && typeof v === "object" && !Array.isArray(v)) {
      out[k] = sanitizeAuditMetadata(v as Record<string, unknown>, depth + 1)
    } else {
      out[k] = v
    }
  }
  return out
}

export interface AuditChainEntry {
  timestamp: string
  actorId: string | null
  action: string
  entityType: string
  entityId: string
  correlationId: string
  previousHash: string
  hash?: string
}

/**
 * Chaînage d'empreintes SHA-256 pour vérification d'intégrité de journaux append-only.
 * Limite documentée : détecte toute altération a posteriori de la séquence, mais ne
 * remplace pas un stockage WORM/HSM ni une TSE certifiée BSI pour la conformité fiscale allemande.
 */
export function computeAuditChainHash(
  previousHash: string,
  entry: Omit<AuditChainEntry, "previousHash" | "hash">,
): string {
  const canonical = JSON.stringify([
    previousHash || "GENESIS",
    entry.timestamp,
    entry.actorId ?? "system",
    entry.action,
    entry.entityType,
    entry.entityId,
    entry.correlationId,
  ])
  return crypto.createHash("sha256").update(canonical).digest("hex")
}

export function verifyAuditChain(entries: AuditChainEntry[]): {
  valid: boolean
  checkedCount: number
  brokenAtIndex: number | null
} {
  let expectedPrev = "GENESIS"
  for (let i = 0; i < entries.length; i++) {
    const e = entries[i]
    if (e.previousHash !== expectedPrev) {
      return { valid: false, checkedCount: i, brokenAtIndex: i }
    }
    const recomputed = computeAuditChainHash(expectedPrev, {
      timestamp: e.timestamp,
      actorId: e.actorId,
      action: e.action,
      entityType: e.entityType,
      entityId: e.entityId,
      correlationId: e.correlationId,
    })
    if (e.hash !== recomputed) {
      return { valid: false, checkedCount: i, brokenAtIndex: i }
    }
    expectedPrev = recomputed
  }
  return { valid: true, checkedCount: entries.length, brokenAtIndex: null }
}
