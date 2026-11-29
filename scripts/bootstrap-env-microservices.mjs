#!/usr/bin/env node
/**
 * Génère .env.microservices depuis .env.local (sans afficher de secrets).
 * Usage: node scripts/bootstrap-env-microservices.mjs
 */
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";

const root = path.resolve(import.meta.dirname, "..");
const localPath = path.join(root, ".env.local");
const examplePath = path.join(root, ".env.microservices.example");
const outPath = path.join(root, ".env.microservices");

function parseEnv(text) {
  const map = new Map();
  for (const line of text.split(/\r?\n/)) {
    const t = line.trim();
    if (!t || t.startsWith("#")) continue;
    const i = t.indexOf("=");
    if (i < 1) continue;
    map.set(t.slice(0, i).trim(), t.slice(i + 1).trim());
  }
  return map;
}

if (!fs.existsSync(localPath)) {
  console.error("Manquant: .env.local — configurez Supabase d'abord.");
  process.exit(1);
}

const local = parseEnv(fs.readFileSync(localPath, "utf8"));
const dbUrl =
  local.get("DATABASE_URL") ||
  local.get("POSTGRES_URL") ||
  local.get("SUPABASE_DB_URL") ||
  "";

const supabaseUrl =
  local.get("SUPABASE_URL") ||
  local.get("NEXT_PUBLIC_SUPABASE_URL") ||
  "";

const jwtSecret = local.get("SUPABASE_JWT_SECRET") || "";
let internalToken = local.get("INTERNAL_SERVICE_TOKEN") || "";
if (!internalToken) {
  internalToken = crypto.randomBytes(32).toString("hex");
}

let template = fs.existsSync(examplePath)
  ? fs.readFileSync(examplePath, "utf8")
  : "";

const set = (key, value) => {
  const re = new RegExp(`^${key}=.*$`, "m");
  if (re.test(template)) template = template.replace(re, `${key}=${value}`);
  else template += `\n${key}=${value}`;
};

for (const k of [
  "MENU_DATABASE_URL",
  "ORDER_DATABASE_URL",
  "RESERVATION_DATABASE_URL",
  "AUTH_DATABASE_URL",
]) {
  if (dbUrl) set(k, dbUrl);
}

if (supabaseUrl) set("SUPABASE_URL", supabaseUrl);
if (jwtSecret) set("SUPABASE_JWT_SECRET", jwtSecret);
set("INTERNAL_SERVICE_TOKEN", internalToken);

const site =
  local.get("NEXT_PUBLIC_SITE_URL") ||
  local.get("VERCEL_URL")
    ? `https://${local.get("VERCEL_URL")}`
    : "http://localhost:3000";
set("CORS_ORIGIN", `${site.replace(/\/$/, "")},http://localhost:3000`);

fs.writeFileSync(outPath, template.trim() + "\n", "utf8");

const missing = [];
if (!dbUrl) missing.push("DATABASE_URL (dans .env.local)");
if (!jwtSecret) missing.push("SUPABASE_JWT_SECRET");
if (!supabaseUrl) missing.push("SUPABASE_URL / NEXT_PUBLIC_SUPABASE_URL");

console.log(`Écrit: ${path.relative(root, outPath)}`);
if (missing.length) {
  console.log("À compléter manuellement:", missing.join(", "));
  console.log(
    "Supabase → Settings → Database → Connection string (pooler :6543 recommandé).",
  );
} else {
  console.log("URLs DB et Supabase remplies depuis .env.local.");
}
console.log("Ne jamais committer .env.microservices.");