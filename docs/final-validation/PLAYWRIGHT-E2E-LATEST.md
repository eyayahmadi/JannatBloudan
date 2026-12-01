# Campagne Playwright — 29/11/2026

## Commande de reproduction

```powershell
cd pfe-main
$env:NODE_OPTIONS="--use-system-ca"
npx playwright install chromium webkit
# Option A : serveur auto (dev)
npx playwright test e2e/api-security.spec.ts e2e/pfe-critical-workflows.spec.ts `
  --project=chromium --project=mobile-chrome --project=webkit --project=mobile-safari

# Option B : build prod + start (charge HTTP cohérente)
$env:PORT=3099; npm run start
# autre terminal :
$env:PLAYWRIGHT_REUSE_SERVER=1; $env:PLAYWRIGHT_BASE_URL="http://127.0.0.1:3099"
npx playwright test e2e/api-security.spec.ts e2e/pfe-critical-workflows.spec.ts `
  --project=chromium --project=mobile-chrome --project=webkit --project=mobile-safari
```

## Résultat mesuré (clôture)

| Profil | Rôle |
|--------|------|
| **chromium** | Desktop Chrome |
| **mobile-chrome** | Pixel 7 |
| **webkit** | Desktop Safari (WebKit) |
| **mobile-safari** | iPhone 14 (WebKit mobile) |

| Campagne | Pass | Fail | Note |
|----------|-----:|-----:|------|
| Dev (`next dev` auto) après correctif WebKit noise | **80** | 0 | WebKit/mobile-safari PASS |
| Prod `next start :3099` (avant stabilisation RTL/login) | 78 | 2 | flakes Chromium RTL + WebKit redirect |

Correctifs E2E appliqués : filtre bruit réseau WebKit, `waitForFunction` pour RTL, cookies effacés avant test admin.

## Couverture

- **Taux de réussite E2E** ≠ **couverture de code**. Aucun instrument Istanbul n'est branché : la couverture réelle du dépôt n'est pas chiffrée dans cette campagne.
- Les tests E2E valident surtout : RBAC HTTP 401, i18n/RTL, responsive QR 375px, scroll mobile, garde-fou chatbot, en-têtes HTTP.

## Limites observées (honnêtes)

- Logs serveur : avertissement React `useRealtimeOrders` / `getServerSnapshot` (non bloquant tests).
- DeepL quota dépassé en local → messages `translate-page` (fallbacks i18n toujours actifs).
- Sans Supabase joignable : `fetch failed` côté menu/API (documenté dans `SUPABASE-DIAGNOSTIC-LATEST.md`).