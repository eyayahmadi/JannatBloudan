# Déployer « tout » — ordre recommandé

## État machine (checklist rapide)

| Étape | Commande / action | Statut typique chez vous |
|-------|-------------------|---------------------------|
| Typecheck + build | `npm run verify:deploy` | ✅ si build OK (202 routes) |
| Rapport PFE | `npm run validation:final` | ✅ `docs/final-validation/TEST-RESULTS-LATEST.md` |
| `.env.microservices` | `npm run env:microservices:bootstrap` | ⚠️ compléter `SUPABASE_JWT_SECRET` |
| Docker microservices | Docker Desktop + `npm run microservices:compose:up` | ❌ tant que `docker` absent du PATH |
| Push GitHub | `git push origin main` | Manuel (beaucoup de fichiers non poussés) |
| Frontend prod | Vercel (lié à `eyayahmadi/JannatBloudan`) | `npx vercel --prod` après login |
| Backends HTTPS | **Render** (`render.yaml`) *ou* VPS | Manuel (compte + secrets) |

---

## 1 — Une commande Windows (local)

```powershell
cd C:\Users\MSI\Downloads\pfe-main\pfe-main
$env:NODE_OPTIONS = "--use-system-ca"
npm run deploy:tout:win
# production Vercel :
npm run deploy:tout:win -- -VercelProd
```

---

## 2 — Secrets obligatoires avant microservices

1. Supabase → **Settings → API → JWT Secret** → coller dans `.env.microservices` :
   `SUPABASE_JWT_SECRET=...`
2. Vérifier les 4 `*_DATABASE_URL` (pooler **:6543** recommandé).

---

## 3 — Docker Desktop (microservices locaux ou VPS)

1. Installer [Docker Desktop](https://www.docker.com/products/docker-desktop/).
2. Redémarrer le terminal, puis :

```powershell
npm run microservices:compose:up
npm run microservices:smoke
```

- Gateway : http://localhost:8080/health  
- NE PAS activer `USE_API_GATEWAY=1` sur Vercel tant qu’il n’y a pas d’URL HTTPS publique.

---

## 4 — GitHub + CI

```powershell
git add -A
git status   # vérifier : pas de .env.local / .env.microservices
git commit -m "feat: microservices, BI/DataOps, CI et validation PFE"
git push origin main
```

Puis onglet **Actions** sur `https://github.com/eyayahmadi/JannatBloudan`.

---

## 5 — Vercel (frontend)

```powershell
npx vercel login
npx vercel link    # si besoin
npx vercel --prod
```

Variables déjà sur Vercel : conserver Supabase. **Après** gateway public :

- `USE_API_GATEWAY=1`
- `NEXT_PUBLIC_API_GATEWAY_URL=https://...`
- `BFF_SERVICE_TOKEN` = même valeur que `INTERNAL_SERVICE_TOKEN` sur le backend

---

## 6 — Backends en ligne (choix)

### Option A — Render (le plus simple sans VPS)

1. [dashboard.render.com](https://dashboard.render.com) → **Blueprints** → New → dépôt GitHub.
2. Fichier `render.yaml` à la racine.
3. Renseigner les secrets (`DATABASE_URL`, `SUPABASE_*`, `CORS_ORIGIN` = URL Vercel).
4. URL gateway Render → variables Vercel (section 5).

### Option B — VPS

`docs/DEPLOIEMENT-PRODUCTION-VPS.md` + `bash infrastructure/scripts/deploy-vps.sh`

---

## 7 — Preuves PFE

- Captures : `docs/final-validation/CAPTURES-CHECKLIST.md` (C01–C16).
- Accepter : `docs/final-validation/FINAL-ACCEPTANCE-CHECKLIST.md`.