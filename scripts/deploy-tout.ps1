# Déploiement bout-en-bout — Jannat Bloudan (Windows)
# Usage: powershell -ExecutionPolicy Bypass -File scripts/deploy-tout.ps1 [-SkipBuild] [-VercelProd]
param(
  [switch]$SkipBuild,
  [switch]$VercelProd,
  [switch]$SkipMicroservices
)

$ErrorActionPreference = "Stop"
$Root = Split-Path -Parent (Split-Path -Parent $MyInvocation.MyCommand.Path)
Set-Location $Root

$env:NODE_OPTIONS = "--use-system-ca"

Write-Host "=== Jannat — déploiement complet ===" -ForegroundColor Cyan
Write-Host "Racine: $Root"

# 1. Env microservices
if (-not (Test-Path ".env.microservices")) {
  Write-Host "[1/7] Bootstrap .env.microservices depuis .env.local..."
  node scripts/bootstrap-env-microservices.mjs
} else {
  Write-Host "[1/7] .env.microservices existe déjà."
}

# 2. Qualité
Write-Host "[2/7] Typecheck..."
npm run typecheck

Write-Host "[3/7] Suite test:all..."
npm run test:all

if (-not $SkipBuild) {
  Write-Host "[4/7] Build production (verify:deploy)..."
  npm run build
} else {
  Write-Host "[4/7] Build ignoré (-SkipBuild)."
}

Write-Host "[5/7] Rapport validation finale..."
npm run validation:final

# 6. Docker microservices (si installé)
$docker = Get-Command docker -ErrorAction SilentlyContinue
if ($SkipMicroservices -or -not $docker) {
  if (-not $docker) {
    Write-Host "[6/7] Docker absent — installez Docker Desktop puis:" -ForegroundColor Yellow
    Write-Host "       npm run microservices:compose:up && npm run microservices:smoke"
    Write-Host "       OU déployez render.yaml sur https://dashboard.render.com"
  }
} else {
  Write-Host "[6/7] Docker compose up..."
  npm run microservices:compose:up
  Start-Sleep -Seconds 8
  npm run microservices:compose:ps
  npm run microservices:smoke
}

# 7. Vercel (CLI via npx)
Write-Host "[7/7] Vercel..."
$vercelArgs = @("npx", "--yes", "vercel")
if ($VercelProd) { $vercelArgs += "--prod" }
Write-Host "Commande: $($vercelArgs -join ' ') (connexion navigateur si première fois)"
& npx --yes vercel @($vercelArgs[2..($vercelArgs.Length - 1)])

Write-Host ""
Write-Host "=== Étapes humaines restantes ===" -ForegroundColor Green
Write-Host "A) git push origin main  →  GitHub Actions + Vercel auto (si projet lié)"
Write-Host "B) Render Blueprint (render.yaml) OU VPS (docs/DEPLOIEMENT-PRODUCTION-VPS.md)"
Write-Host "C) Vercel env: USE_API_GATEWAY=1, NEXT_PUBLIC_API_GATEWAY_URL=<URL gateway HTTPS>"
Write-Host "D) Captures: docs/final-validation/CAPTURES-CHECKLIST.md"
Write-Host "Rapport: docs/final-validation/TEST-RESULTS-LATEST.md"