$ErrorActionPreference = "Stop"

$repoRoot = Split-Path -Parent $PSScriptRoot
$texFile = Join-Path $repoRoot "latex\master-roadmap.tex"
$outName = "Lo-Trinh-Tu-Hoc-Tieng-Anh-IELTS-12-Thang-Master.pdf"
$styleBuildScript = "D:\Anti\Projects\style_summary\scripts\build_summary.ps1"

if (-not (Test-Path -LiteralPath $styleBuildScript)) {
  throw "Khong tim thay style_summary build script tai: $styleBuildScript"
}

& powershell -ExecutionPolicy Bypass -File $styleBuildScript -TexFile $texFile -OutputPdfName $outName
if ($LASTEXITCODE -ne 0) {
  throw "Bien dich XeLaTeX that bai voi ma loi $LASTEXITCODE"
}

$builtPdf = Join-Path $repoRoot "latex\$outName"
$destPdf = Join-Path $repoRoot $outName
Copy-Item -LiteralPath $builtPdf -Destination $destPdf -Force
Remove-Item -LiteralPath $builtPdf -Force -ErrorAction SilentlyContinue

Write-Host "Xuat Master PDF thanh cong: $destPdf" -ForegroundColor Green
