param(
  [string]$Message = ""
)

$ErrorActionPreference = "Stop"
$repoRoot = Split-Path -Parent $PSScriptRoot
Set-Location $repoRoot

if (-not (Test-Path (Join-Path $repoRoot "index.html"))) {
  Write-Error "Khong tim thay index.html tai thu muc goc."
}

$node = Get-Command node -ErrorAction SilentlyContinue
if ($node) {
  node --check "web\roadmap-data.js"
  if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
  node --check "web\app.js"
  if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
  Write-Host "[OK] JS syntax check passed."
}

if ([string]::IsNullOrWhiteSpace($Message)) {
  $stamp = Get-Date -Format "yyyy-MM-dd HH:mm"
  $Message = "Update IELTS self-study web and materials ($stamp)"
}

git add -A
$pending = git status --porcelain
if ([string]::IsNullOrWhiteSpace($pending)) {
  Write-Host "Khong co thay doi moi de commit. Dang kiem tra push len origin/main..."
} else {
  git commit -m $Message
  if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
}

git push -u origin main
if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }

Write-Host ""
Write-Host "=========================================================="
Write-Host "[THANH CONG] Da day len GitHub!"
Write-Host "Web Live : https://lmsang372k6-spec.github.io/ielts-self-study/"
Write-Host "GitHub   : https://github.com/lmsang372k6-spec/ielts-self-study"
Write-Host "Sua Web  : https://github.com/lmsang372k6-spec/ielts-self-study/edit/main/web/roadmap-data.js"
Write-Host "=========================================================="
