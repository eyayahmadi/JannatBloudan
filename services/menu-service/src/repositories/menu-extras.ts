import type { Pool } from "pg"

export async function fetchMenuExtras(pool: Pool) {
  const [modGroups, mods, varGroups, vars, recs] = await Promise.all([
    pool.query(`SELECT * FROM product_modifier_groups ORDER BY display_order NULLS LAST, id`),
    pool.query(`SELECT * FROM product_modifiers ORDER BY display_order NULLS LAST, id`),
    pool.query(`SELECT * FROM product_variant_groups ORDER BY display_order NULLS LAST, id`),
    pool.query(`SELECT * FROM product_variants ORDER BY display_order NULLS LAST, id`),
    pool.query(
      `SELECT id, product_id, recommended_product_id, display_order FROM product_recommendations ORDER BY display_order`,
    ),
  ])

  const recommendations: Record<string, string[]> = {}
  for (const r of recs.rows as Array<{ product_id: string; recommended_product_id: string }>) {
    const pid = String(r.product_id)
    if (!recommendations[pid]) recommendations[pid] = []
    recommendations[pid].push(String(r.recommended_product_id))
  }

  return {
    modifier_groups: modGroups.rows,
    modifiers: mods.rows,
    variant_groups: varGroups.rows,
    variants: vars.rows,
    recommendations,
  }
}