# Exécute le lot journalier Lexilingala (max 5) — DRY-RUN par défaut.
# HOLD Infomaniak : ne pas passer -Apply tant que GO Founder + LL_IMPORT_SECRET + API up.
param(
  [string]$ProjectRoot = "",
  [switch]$Apply
)

$ErrorActionPreference = "Stop"

if (-not $ProjectRoot) {
  $ProjectRoot = (Resolve-Path (Join-Path $PSScriptRoot "..\..")).Path
}

Set-Location $ProjectRoot

function Import-DotEnv {
  param([string]$Path)
  if (-not (Test-Path $Path)) { return }
  Get-Content $Path -Encoding UTF8 | ForEach-Object {
    $line = $_.Trim()
    if (-not $line -or $line.StartsWith("#")) { return }
    $eq = $line.IndexOf("=")
    if ($eq -lt 1) { return }
    $name = $line.Substring(0, $eq).Trim()
    $value = $line.Substring($eq + 1).Trim().Trim('"').Trim("'")
    if ($name) { Set-Item -Path "Env:$name" -Value $value }
  }
}

Import-DotEnv (Join-Path $ProjectRoot ".env")

if ($Apply) {
  Write-Error "APPLY bloqué (HOLD Infomaniak + revue Founder). Utiliser sans -Apply (dry-run)."
}

Write-Host "Lexilingala daily DRY-RUN (max 5/j) — $ProjectRoot"
& npm run import:lingala:daily
exit $LASTEXITCODE
