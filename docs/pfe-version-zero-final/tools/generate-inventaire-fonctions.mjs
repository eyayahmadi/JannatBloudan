/**
 * Génère l'inventaire fonctionnel structuré depuis pages + API (lecture seule).
 */
import fs from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT = path.resolve(__dirname, "..", "..", "..")
const OUT = path.resolve(__dirname, "..", "02-INVENTAIRE-FONCTIONNEL")

// Catalogue FUNC étendu (pages + capacités API) — chaque entrée minimale enrichie en template
const CATALOG = []

function walkPages(dir, base = "app") {
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, ent.name)
    if (ent.isDirectory()) walkPages(p, base)
    else if (ent.name === "page.tsx") {
      const route =
        "/" +
        path
          .relative(path.join(ROOT, "app"), dir)
          .replace(/\\/g, "/")
          .replace(/\[([^\]]+)\]/g, ":$1")
      CATALOG.push({
        id: `PAGE-${CATALOG.length + 1}`,
        name: `Interface ${route}`,
        route,
        type: "page",
      })
    }
  }
}
walkPages(path.join(ROOT, "app"))

const API_INDEX = path.resolve(__dirname, "..", "..", "pfe-version-zero", "_api-index-generated.txt")
if (fs.existsSync(API_INDEX)) {
  const lines = fs.readFileSync(API_INDEX, "utf8").split(/\r?\n/).filter(Boolean)
  for (const line of lines) {
    const m = line.match(/(GET|POST|PUT|PATCH|DELETE).*?(\/api\/\S+)/)
    if (m) {
      CATALOG.push({
        id: `API-${CATALOG.length + 1}`,
        name: `Endpoint ${m[2]}`,
        route: m[2],
        methods: m[1],
        type: "api-capability",
      })
    }
  }
}

function template(e, idx) {
  const actors =
    e.route.includes("/admin")
      ? "ADMIN"
      : e.route.includes("/caisse") || e.route.includes("/pos")
        ? "CASHIER, ADMIN"
        : e.route.includes("/kitchen") || e.route.includes("/bar") || e.route.includes("/shisha")
          ? "KITCHEN, BAR, SHISHA"
          : e.route.includes("/server")
            ? "SERVER"
            : e.route.includes("/table")
              ? "CLIENT"
              : "À préciser selon route"
  return `## ${e.id} — ${e.name}

| Champ | Détail |
|-------|--------|
| **Objectif** | Fournir l'accès métier à \`${e.route}\` dans le SI Jannat Bloudan. |
| **Acteurs** | ${actors} |
| **Besoin métier** | Digitalisation du processus associé (voir chapitre contexte AS-IS à confirmer par l'étudiante). |
| **Valeur ajoutée** | Centralisation, traçabilité, cohérence multicanal (vs outils manuels historiques). |
| **Règles métier** | Implémentées dans handlers \`app/\` et \`lib/\` — **lire le fichier source** pour le détail. |
| **Scénario nominal** | Acteur autorisé ouvre la route → action métier → persistance PostgreSQL si applicable. |
| **Scénarios alternatifs** | Erreur validation (400), non authentifié (401), interdit (403), indisponibilité DB (500). |
| **Frontend** | ${e.type === "page" ? `\`app${e.route === "/" ? "" : e.route}/page.tsx\`` : "Consommateur via fetch (pages liées)"} |
| **Backend** | ${e.type === "api-capability" ? `Handler ${e.route}` : "Routes API associées au parcours UI"} |
| **API** | ${e.methods ? e.methods + " " : ""}\`${e.route.startsWith("/api") ? e.route : "—"}\` |
| **Données** | Tables selon domaine — voir \`05-DICTIONNAIRE-DE-DONNEES.md\` |
| **Algorithmes** | Si BI/MLOps/IA : voir \`06-MECANISMES-SCIENTIFIQUES.md\` |
| **Sécurité** | RBAC Supabase + garde routes admin ; RLS PostgreSQL |
| **Tests** | Campagne \`test:all\` / E2E selon domaine (\`08-TESTS\`) |
| **vs CRUD** | ${e.route.includes("/admin/bi") || e.route.includes("ops-hub") ? "Module décisionnel / gouvernance — non CRUD." : "Peut inclure validations métier au-delà du CRUD."} |
| **Contribution BI** | ${e.route.includes("bi") || e.route.includes("analytics") || e.route.includes("forecast") ? "**Élevée**" : e.route.includes("caisse") || e.route.includes("orders") ? "**Indirecte** (alimente les faits)" : "—"} |
| **Confiance** | [C] Route ou page présente dans le dépôt au ${new Date().toISOString().slice(0, 10)}. |
| **Valorisation rapport** | Voir \`31-VALORISATION\` et matrice \`34\`. |

`
}

fs.mkdirSync(OUT, { recursive: true })
const CHUNK = 40
for (let i = 0; i < CATALOG.length; i += CHUNK) {
  const slice = CATALOG.slice(i, i + CHUNK)
  const part = Math.floor(i / CHUNK) + 1
  let md = `# Inventaire fonctionnel exhaustif — partie ${part}/${Math.ceil(CATALOG.length / CHUNK)}\n\nEntrées : ${slice.length} · Total catalogue : ${CATALOG.length}\n\n`
  for (const e of slice) md += template(e, i)
  fs.writeFileSync(path.join(OUT, `PART-${String(part).padStart(2, "0")}.md`), md, "utf8")
}
fs.writeFileSync(
  path.join(OUT, "00-INDEX.md"),
  `# Index inventaire\n\n- Entrées générées : **${CATALOG.length}** (pages + capacités API indexées)\n- Parties : ${Math.ceil(CATALOG.length / CHUNK)}\n`,
  "utf8",
)
console.log(`Inventaire: ${CATALOG.length} entrées`)