import { NextResponse } from "next/server"
import { createServiceRoleClient, requireAdmin } from "@/lib/auth/admin-api"
import { hasServerSupabaseEnv } from "@/lib/supabase/config"
import { uploadAdminPublicImage } from "@/lib/server/admin-public-image-upload"
import { validateImageMagicBytes } from "@/lib/security/hardening"

const MIME_OK = new Set(["image/png", "image/jpeg", "image/jpg", "image/webp"])
const MAX_BYTES = 5 * 1024 * 1024

/** @deprecated Utilisez POST `/api/admin/upload-image` avec `scope=products` — route conservée pour compat. */
export async function POST(request: Request) {
  const guard = await requireAdmin()
  if (!guard.ok) return guard.response
  if (!hasServerSupabaseEnv()) {
    return NextResponse.json({ error: "Supabase requis" }, { status: 503 })
  }

  const form = await request.formData().catch(() => null)
  if (!form) {
    return NextResponse.json({ error: "formulaire multipart requis" }, { status: 400 })
  }
  const file = form.get("file")
  if (!(file instanceof File) || file.size <= 0) {
    return NextResponse.json({ error: "image requise" }, { status: 400 })
  }
  if (file.size > MAX_BYTES) {
    return NextResponse.json({ error: "fichier trop volumineux (max 5 Mo)" }, { status: 400 })
  }
  const mime = String(file.type || "").toLowerCase()
  if (!MIME_OK.has(mime)) {
    return NextResponse.json({ error: "Formats acceptés : JPG, PNG, WebP." }, { status: 400 })
  }

  try {
    const supabase = createServiceRoleClient()
    const buf = await file.arrayBuffer()
    const magic = validateImageMagicBytes(buf, mime)
    if (!magic.ok) {
      return NextResponse.json(
        { error: "Signature binaire d'image invalide ou incohérente avec le format déclaré." },
        { status: 400 },
      )
    }
    const uid = String(guard.user.id ?? "admin")

    const out = await uploadAdminPublicImage({
      supabase,
      buf,
      mime,
      uidFragment: uid,
      scope: "products",
    })

    if (!out.ok) {
      return NextResponse.json({ error: out.message }, { status: 500 })
    }
    return NextResponse.json({ ok: true, url: out.url, path: out.path })
  } catch (e) {
    console.error("[admin/products/upload-image]", e)
    return NextResponse.json({ error: "Erreur interne lors du téléversement de l'image." }, { status: 500 })
  }
}
