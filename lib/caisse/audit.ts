import crypto from "node:crypto"
import type { SupabaseClient } from "@supabase/supabase-js"
import { computeAuditChainHash, sanitizeAuditMetadata } from "@/lib/security/hardening"

/**
 * Journal applicatif (service role) — complète les triggers DB si auth.uid() est NULL.
 * Assainit automatiquement les métadonnées (aucun secret/carte stocké) et calcule une
 * empreinte SHA-256 + identifiant de corrélation stockés dans metadata.
 */
export async function insertCaisseAudit(
  supabase: SupabaseClient,
  params: {
    userId: string | null
    userEmail?: string | null
    action: string
    entityType: string
    entityId: string
    oldValues?: Record<string, unknown> | null
    newValues?: Record<string, unknown> | null
    metadata?: Record<string, unknown> | null
    correlationId?: string | null
  },
) {
  const timestamp = new Date().toISOString()
  const correlationId = params.correlationId || crypto.randomUUID()
  const cleanOld = sanitizeAuditMetadata(params.oldValues)
  const cleanNew = sanitizeAuditMetadata(params.newValues)
  const cleanMeta = sanitizeAuditMetadata(params.metadata) ?? {}

  const integrityHash = computeAuditChainHash("EVENT", {
    timestamp,
    actorId: params.userId,
    action: params.action,
    entityType: params.entityType,
    entityId: params.entityId,
    correlationId,
  })

  const row = {
    user_id: params.userId,
    user_email: params.userEmail ?? null,
    action: params.action,
    entity_type: params.entityType,
    entity_id: params.entityId,
    old_values: cleanOld,
    new_values: cleanNew,
    metadata: {
      ...cleanMeta,
      correlation_id: correlationId,
      integrity_sha256: integrityHash,
      recorded_at: timestamp,
    },
  }

  const { error } = await supabase.from("audit_logs").insert(row)
  if (!error) return

  const fkBroken = error.code === "23503"
  if (fkBroken && params.userId != null && params.userId !== "") {
    const { error: err2 } = await supabase.from("audit_logs").insert({
      ...row,
      user_id: null,
    })
    if (err2) console.warn("[caisse/audit]", err2.message)
    return
  }

  console.warn("[caisse/audit]", error.message)
}
