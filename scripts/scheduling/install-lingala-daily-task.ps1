# Tâche planifiée Windows — Lexilingala daily (5 max) DRY-RUN.
# Usage:
#   .\scripts\scheduling\install-lingala-daily-task.ps1
#   .\scripts\scheduling\install-lingala-daily-task.ps1 -Hour 7 -Minute 15
param(
  [string]$TaskName = "Lexilingala-Daily-Import-DryRun",
  [int]$Hour = 7,
  [int]$Minute = 15
)

$ErrorActionPreference = "Stop"
$ProjectRoot = (Resolve-Path (Join-Path $PSScriptRoot "..\..")).Path
$Runner = Join-Path $PSScriptRoot "run-lingala-daily.ps1"

if (-not (Test-Path $Runner)) {
  Write-Error "Script introuvable: $Runner"
}

$action = New-ScheduledTaskAction `
  -Execute "powershell.exe" `
  -Argument "-NoProfile -ExecutionPolicy Bypass -File `"$Runner`" -ProjectRoot `"$ProjectRoot`"" `
  -WorkingDirectory $ProjectRoot

$trigger = New-ScheduledTaskTrigger -Daily -At ([datetime]::Today.AddHours($Hour).AddMinutes($Minute))

$settings = New-ScheduledTaskSettingsSet `
  -AllowStartIfOnBatteries `
  -DontStopIfGoingOnBatteries `
  -StartWhenAvailable `
  -ExecutionTimeLimit (New-TimeSpan -Hours 1)

$existing = Get-ScheduledTask -TaskName $TaskName -ErrorAction SilentlyContinue
if ($existing) {
  Unregister-ScheduledTask -TaskName $TaskName -Confirm:$false
}

Register-ScheduledTask `
  -TaskName $TaskName `
  -Action $action `
  -Trigger $trigger `
  -Settings $settings `
  -Description "Lexilingala OCR batch dry-run → max 5/j (pas APPLY tant que HOLD)" | Out-Null

Write-Host "Tache creee: $TaskName"
Write-Host "  Heure: $($Hour.ToString('00')):$($Minute.ToString('00'))"
Write-Host "  Script: $Runner (DRY-RUN only)"
Write-Host "Test: powershell -File `"$Runner`""
