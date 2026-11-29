import type { FastifyPluginAsync } from "fastify"
import { env } from "../config/env.js"
import { getPool } from "../db/pool.js"
import { assertInternal } from "../middleware/internal.js"
import {
  fetchCategories,
  fetchLiveCatalog,
  fetchProducts,
  getProductById,
  getProductBySlug,
  type CategoryRow,
} from "../repositories/catalog.js"
import { fetchMenuExtras } from "../repositories/menu-extras.js"

const UUID_RE =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i

export const menuRoutes: FastifyPluginAsync = async (app) => {
  app.get("/menu", async (req) => {
    const includeUnav = (req.query as { include_unavailable?: string }).include_unavailable
    const includeInactive = includeUnav === "1" || includeUnav === "true"
    const pool = getPool()
    const { categories, products } = await fetchLiveCatalog(pool)
    const items = includeInactive ? await fetchProducts(pool, true) : products
    return {
      source: "menu-service",
      categories,
      items,
      products: items,
      meta: {
        menu_source: "live-catalog",
        service: "menu-service",
        version: env.version,
      },
    }
  })

  app.get("/admin/catalog", async () => {
    const pool = getPool()
    const categories = await fetchCategories(pool, true)
    const products = await fetchProducts(pool, true)
    let extras = {}
    try {
      extras = await fetchMenuExtras(pool)
    } catch (err) {
      app.log.warn({ err }, "menu extras tables partial")
    }
    return { categories, products, ...extras, source: "menu-service" }
  })

  app.get("/categories", async (req) => {
    const all = (req.query as { all?: string }).all === "1"
    const rows = await fetchCategories(getPool(), all)
    return { categories: rows }
  })

  app.get<{
    Params: { id: string }
  }>("/categories/:id/products", async (req) => {
    const products = await fetchProducts(getPool(), false)
    const filtered = products.filter((p) => {
      const cat = p.categories as { id?: string } | null
      return cat?.id === req.params.id
    })
    return { products: filtered }
  })

  app.get("/products", async (req) => {
    const all = (req.query as { all?: string }).all === "1"
    const products = await fetchProducts(getPool(), all)
    return { products }
  })

  app.get<{
    Params: { id: string }
  }>("/products/:id", async (req, reply) => {
    const product = await getProductById(getPool(), req.params.id)
    if (!product) return reply.code(404).send({ error: "Product not found" })
    return { product }
  })

  app.post<{
    Body: { items: Array<{ productId?: string; slug?: string; quantity: number }> }
  }>("/internal/validate-items", async (req, reply) => {
    if (!assertInternal(req, reply)) return
    const items = req.body?.items ?? []
    if (!items.length) return reply.code(400).send({ error: "items required" })
    const pool = getPool()
    type Validated = {
      productId: string
      name: string
      name_ar: string | null
      price: number
      available: boolean
      image_url: string | null
      station: string | null
    }
    const validated: Validated[] = []
    for (const line of items) {
      let product = null as Awaited<ReturnType<typeof getProductById>>
      if (line.productId && UUID_RE.test(line.productId)) {
        product = await getProductById(pool, line.productId)
      }
      if (!product && line.slug?.trim()) {
        product = await getProductBySlug(pool, line.slug.trim())
      }
      if (!product) {
        return reply.code(400).send({ error: `Unknown product ${line.productId ?? line.slug}` })
      }
      const price = Number(product.price) || 0
      const available = product.is_available !== false && product.is_archived !== true
      if (!available) {
        return reply.code(400).send({ error: `Product unavailable ${product.id}` })
      }
      validated.push({
        productId: String(product.id),
        name: String(product.name ?? ""),
        name_ar: product.name_ar != null ? String(product.name_ar) : null,
        price,
        available: true,
        image_url: product.image_url != null ? String(product.image_url) : null,
        station: product.station != null ? String(product.station) : null,
      })
    }
    return { ok: true, items: validated }
  })

  app.post<{ Body: Partial<CategoryRow> }>("/categories", async (req, reply) => {
    const { name, slug, section = "food" } = req.body ?? {}
    if (!name?.trim() || !slug?.trim()) {
      return reply.code(400).send({ error: "name and slug required" })
    }
    const { rows } = await getPool().query(
      `INSERT INTO categories (name, slug, section, is_active)
       VALUES ($1, $2, $3, true)
       RETURNING *`,
      [name.trim(), slug.trim(), section],
    )
    return reply.code(201).send({ category: rows[0] })
  })

  app.patch<{ Params: { id: string }; Body: Record<string, unknown> }>("/categories/:id", async (req, reply) => {
    const allowed = ["name", "slug", "section", "display_order", "is_active", "icon_emoji", "name_ar", "description", "nav_group", "card_gradient"] as const
    const body = req.body ?? {}
    const sets: string[] = []
    const vals: unknown[] = []
    let i = 1
    for (const key of allowed) {
      if (body[key] !== undefined) {
        sets.push(`${key} = $${i++}`)
        vals.push(body[key])
      }
    }
    if (!sets.length) return reply.code(400).send({ error: "No fields to update" })
    vals.push(req.params.id)
    const { rows } = await getPool().query(
      `UPDATE categories SET ${sets.join(", ")}, updated_at = now() WHERE id = $${i}::uuid RETURNING *`,
      vals,
    )
    if (!rows[0]) return reply.code(404).send({ error: "Not found" })
    return { category: rows[0] }
  })

  app.delete<{ Params: { id: string } }>("/categories/:id", async (req, reply) => {
    const { rows } = await getPool().query(
      `UPDATE categories SET deleted_at = now(), is_active = false WHERE id = $1::uuid AND deleted_at IS NULL RETURNING id`,
      [req.params.id],
    )
    if (!rows[0]) return reply.code(404).send({ error: "Not found" })
    return reply.code(204).send()
  })

  app.post<{ Body: Record<string, unknown> }>("/products", async (req, reply) => {
    const b = req.body ?? {}
    const name = String(b.name ?? "").trim()
    const category_id = b.category_id
    const price = Number(b.price)
    if (!name || !category_id || !Number.isFinite(price) || price < 0) {
      return reply.code(400).send({ error: "name, category_id, price (>= 0) required" })
    }
    const isAvailable = b.is_available !== false
    const rawStock = b.stock_quantity != null ? Number(b.stock_quantity) : NaN
    const stockQuantity = Number.isFinite(rawStock) && rawStock > 0 ? Math.floor(rawStock) : isAvailable ? 100 : 0
    const { rows } = await getPool().query(
      `INSERT INTO products (name, name_ar, description, description_ar, category_id, price, slug, image_url, station, stock_quantity, is_available)
       VALUES ($1, $2, $3, $4, $5::uuid, $6, COALESCE($7, lower(regexp_replace($1, '\\s+', '-', 'g'))), $8, COALESCE($9, 'KITCHEN'), $10, $11)
       RETURNING *`,
      [
        name,
        b.name_ar ?? null,
        b.description ?? null,
        b.description_ar ?? null,
        category_id,
        price,
        b.slug ?? null,
        b.image_url ?? null,
        b.station ?? "KITCHEN",
        stockQuantity,
        isAvailable,
      ],
    )
    return reply.code(201).send({ product: rows[0] })
  })

  const ALLOWED_PRODUCT_UPDATE_FIELDS = new Set([
    "name",
    "name_ar",
    "slug",
    "description",
    "description_ar",
    "price",
    "category_id",
    "image_url",
    "stock_quantity",
    "is_available",
    "is_archived",
    "display_order",
    "is_popular",
    "is_new",
    "is_vegetarian",
    "is_vegan",
    "is_halal",
    "is_gluten_free",
    "is_chef_choice",
    "is_recommended",
    "spice_level",
    "station",
    "tags",
  ])

  app.patch<{ Params: { id: string }; Body: Record<string, unknown> }>("/products/:id", async (req, reply) => {
    const body = req.body ?? {}
    const sets: string[] = []
    const vals: unknown[] = []
    let i = 1
    for (const [key, val] of Object.entries(body)) {
      if (!ALLOWED_PRODUCT_UPDATE_FIELDS.has(key)) continue
      sets.push(`${key} = $${i++}`)
      vals.push(val)
    }
    if (!sets.length) return reply.code(400).send({ error: "No valid fields to update" })
    vals.push(req.params.id)
    const { rows } = await getPool().query(
      `UPDATE products SET ${sets.join(", ")}, updated_at = now() WHERE id = $${i}::uuid AND deleted_at IS NULL RETURNING *`,
      vals,
    )
    if (!rows[0]) return reply.code(404).send({ error: "Not found" })
    return { product: rows[0] }
  })

  app.delete<{ Params: { id: string } }>("/products/:id", async (req, reply) => {
    const { rows } = await getPool().query(
      `UPDATE products SET is_archived = true, deleted_at = now() WHERE id = $1::uuid AND deleted_at IS NULL RETURNING id`,
      [req.params.id],
    )
    if (!rows[0]) return reply.code(404).send({ error: "Not found" })
    return reply.code(204).send()
  })
}