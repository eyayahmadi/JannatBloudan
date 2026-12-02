# Une seule saisie du mot de passe DB → met à jour .env.local → test → migrations
$ErrorActionPreference = "Stop"
$root = Split-Path $PSScriptRoot -Parent
$envFile = Join-Path $root ".env.local"

if (-not (Test-Path $envFile)) {
  Copy-Item (Join-Path $root ".env.example") $envFile
  Write-Host "Fichier .env.local cree depuis .env.example"
}

$ref = "cddqfgiffgaztgkrcyep"
$hostName = "aws-1-eu-west-1.pooler.supabase.com"
Write-Host ""
Write-Host "Mot de passe Database Supabase (Connect -> Reset database password)" -ForegroundColor Cyan
Write-Host "Saisie masquee — ne sera pas affichee ni envoyee au chat." -ForegroundColor DarkGray
$secure = Read-Host "Password" -AsSecureString
$ptr = [Runtime.InteropServices.Marshal]::SecureStringToBSTR($secure)
try {
  $plain = [Runtime.InteropServices.Marshal]::PtrToStringAuto($ptr)
} finally {
  [Runtime.InteropServices.Marshal]::ZeroFreeBSTR($ptr)
}

if ([string]::IsNullOrWhiteSpace($plain)) {
  Write-Host "Mot de passe vide. Annule." -ForegroundColor Red
  exit 1
}

$encoded = [uri]::EscapeDataString($plain)
$dbUrl = "postgresql://postgres.${ref}:${encoded}@${hostName}:5432/postgres"

$content = Get-Content $envFile -Raw
$lines = (Get-Content $envFile) | ForEach-Object {
  if ($_ -match '^\s*DATABASE_URL=') { "DATABASE_URL=$dbUrl" }
  elseif ($_ -match '^\s*SUPABASE_DB_PASSWORD=') { "SUPABASE_DB_PASSWORD=$plain" }
  else { $_ }
}

$hasDb = $false
$hasPwd = $false
foreach ($l in $lines) {
  if ($l -match '^\s*DATABASE_URL=') { $hasDb = $true }
  if ($l -match '^\s*SUPABASE_DB_PASSWORD=') { $hasPwd = $true }
}
if (-not $hasDb) { $lines += "DATABASE_URL=$dbUrl" }
if (-not $hasPwd) { $lines += "SUPABASE_DB_PASSWORD=$plain" }

Set-Content -Path $envFile -Value ($lines -join "`n") -Encoding utf8
Write-Host "OK — DATABASE_URL mis a jour dans .env.local" -ForegroundColor Green

Set-Location $root
npm run db:test-connection
if ($LASTEXITCODE -ne 0) {
  Write-Host "Connexion echouee. Essayez Reset password sur Supabase puis relancez ce script." -ForegroundColor Yellow
  exit $LASTEXITCODE
}

Write-Host "Lancement des migrations SQL..." -ForegroundColor Cyan
npm run db:migrate:env
exit $LASTEXITCODE