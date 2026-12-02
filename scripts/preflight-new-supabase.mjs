#!/usr/bin/env node
/**
 * Vérifie que .env.local cible le NOUVEAU projet Supabase (pas l'ancienne ref morte).
 */
/** Refs mortes uniquement (pas le projet actif cddqfgiffgaztgkrcyep si reconnecte). */
const OLD_REFS = []

const url = process.env.NEXT_PUBLIC_SUPABASE_URL ?? ""
const db = process.env.DATABASE_URL ?? ""
const pwd = process.env.SUPABASE_DB_PASSWORD ?? ""

const refMatch = url.match(/https:\/\/([^.]+)\.supabase\.co/i)
const ref = refMatch?.[1] ?? ""

if (!url || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || !process.env.SUPABASE_SERVICE_ROLE_KEY) {
  console.error("❌ Variables Supabase manquantes dans .env.local (URL, ANON, SERVICE_ROLE).")
  process.exit(1)
}

if (!pwd && !db) {
  console.error("❌ Indiquez DATABASE_URL ou SUPABASE_DB_PASSWORD pour les migrations SQL.")
  process.exit(1)
}

for (const old of OLD_REFS) {
  if (ref === old || url.includes(old) || db.includes(old)) {
    console.error(`❌ .env.local pointe encore vers l'ancien projet (${old}).`)
    console.error("   Supabase (EyaPfe) → Project Settings → API + Database → Connect.")
    console.error("   Puis relancez : npm run db:migrate:new")
    process.exit(1)
  }
}

if (!ref) {
  console.error("❌ NEXT_PUBLIC_SUPABASE_URL invalide : attendu https://<ref>.supabase.co")
  process.exit(1)
}

console.log(`✅ Projet cible : ${ref}.supabase.co`)
process.exit(0)