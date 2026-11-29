import type { Pool } from "pg"

export type CategoryRow = {
  id: string
  name: string
  slug: string
  section: string | null
  display_order: number
  icon_emoji: string | null
  name_ar: string | null
  description: string | null
  is_active: boolean
  deleted_at: string | null
  nav_group: string | null
  card_gradient: string | null
}

export type ProductRow = Record<string, unknown>

const CATEGORY_SELECT = `id, name, slug, section, display_order, icon_emoji, name_ar, description,
  is_active, deleted_at, nav_group, card_gradient`

function visibleCategory(c: CategoryRow): boolean {
  return c.is_active !== false && !c.deleted_at && Boolean(c.slug?.trim())
}

function listedProduct(p: ProductRow): boolean {
  if (p.is_archived === true) return false
  if (p.deleted_at) return false
  const cat = p.categories as { is_active?: boolean; deleted_at?: string | null } | null
  if (cat?.is_active === false || cat?.deleted_at) return false
  return true
}

export async function fetchCategories(pool: Pool, includeInactive = false): Promise<CategoryRow[]> {
  let sql = `SELECT ${CATEGORY_SELECT} FROM categories WHERE deleted_at IS NULL`
  if (!includeInactive) sql += ` AND is_active = true`
  sql += ` ORDER BY display_order, name`
  const { rows } = await pool.query<CategoryRow>(sql)
  return includeInactive ? rows : rows.filter(visibleCategory)
}

export async function fetchProducts(pool: Pool, includeInactive = false): Promise<ProductRow[]> {
  const { rows } = await pool.query<ProductRow>(
    `SELECT p.*,
      CASE WHEN c.id IS NULL THEN NULL ELSE
        json_build_object(
          'id', c.id, 'name', c.name, 'slug', c.slug, 'section', c.section,
          'display_order', c.display_order, 'is_active', c.is_active, 'deleted_at', c.deleted_at
        )
      END AS categories
     FROM products p
     LEFT JOIN categories c ON c.id = p.category_id
     WHERE p.deleted_at IS NULL
     ${includeInactive ? "" : " AND (COALESCE(p.is_archived, false) IS NOT TRUE)"}
     ORDER BY COALESCE(p.display_order, 0), p.name`,
  )
  return rows.filter((p) => (includeInactive ? true : listedProduct(p)))
}

export async function fetchLiveCatalog(pool: Pool) {
  const [categories, products] = await Promise.all([
    fetchCategories(pool, false),
    fetchProducts(pool, false),
  ])
  const slugs = new Set(
    products.map((p) => {
      const cat = p.categories as { slug?: string } | null
      return cat?.slug?.trim() || "other"
    }),
  )
  const categoriesWithProducts = categories.filter((c) => slugs.has(c.slug))
  return { categories: categoriesWithProducts, products }
}

export async function getProductById(pool: Pool, id: string): Promise<ProductRow | null> {
  const { rows } = await pool.query<ProductRow>(
    `SELECT p.*, row_to_json(c.*) AS category_json
     FROM products p
     LEFT JOIN categories c ON c.id = p.category_id
     WHERE p.id = $1 AND p.deleted_at IS NULL
     LIMIT 1`,
    [id],
  )
  if (!rows[0]) return null
  const r = rows[0]
  return { ...r, categories: (r as { category_json?: Record<string, unknown> }).category_json ?? null }
}

export async function getProductBySlug(pool: Pool, slug: string): Promise<ProductRow | null> {
  const { rows } = await pool.query<ProductRow>(
    `SELECT p.*, row_to_json(c.*) AS category_json
     FROM products p
     LEFT JOIN categories c ON c.id = p.category_id
     WHERE p.slug = $1 AND p.deleted_at IS NULL
     LIMIT 1`,
    [slug.trim()],
  )
  if (!rows[0]) return null
  const r = rows[0]
  return { ...r, categories: (r as { category_json?: Record<string, unknown> }).category_json ?? null }
}