# Installe et compile tous les microservices (Windows)
$ErrorActionPreference = "Stop"
$env:NODE_OPTIONS = "--use-system-ca"
$root = Split-Path -Parent $PSScriptRoot
$services = @("auth-service", "menu-service", "order-service", "reservation-service", "api-gateway")

foreach ($name in $services) {
  $dir = Join-Path $root "services\$name"
  Write-Host ">>> $name"
  Push-Location $dir
  npm install
  npm run build
  Pop-Location
}
Write-Host "OK — tous les services sont compilés."