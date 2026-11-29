# Vérifie santé gateway + microservices + RabbitMQ management (local).
$ErrorActionPreference = "Continue"
$base = $env:API_GATEWAY_URL
if (-not $base) { $base = "http://127.0.0.1:8080" }
$base = $base.TrimEnd("/")

$checks = @(
  @{ Name = "gateway"; Url = "$base/health" },
  @{ Name = "menu"; Url = "$base/api/menu" },
  @{ Name = "auth"; Url = "http://127.0.0.1:3001/health" },
  @{ Name = "menu-direct"; Url = "http://127.0.0.1:3002/ready" },
  @{ Name = "order-direct"; Url = "http://127.0.0.1:3003/ready" },
  @{ Name = "reservation-direct"; Url = "http://127.0.0.1:3004/ready" },
  @{ Name = "rabbitmq-ui"; Url = "http://127.0.0.1:15672" }
)

$failed = 0
foreach ($c in $checks) {
  try {
    $r = Invoke-WebRequest -Uri $c.Url -UseBasicParsing -TimeoutSec 8
    Write-Host "[OK]" $c.Name $r.StatusCode
  } catch {
    Write-Host "[FAIL]" $c.Name $_.Exception.Message
    $failed++
  }
}
exit $(if ($failed -gt 0) { 1 } else { 0 })