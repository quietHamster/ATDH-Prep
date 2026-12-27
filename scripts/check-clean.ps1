# Dolphin Preparation release check: lists every place the app writes, and whether it is there now.
# Run in PowerShell (no admin needed):
#   powershell -ExecutionPolicy Bypass -File scripts\check-clean.ps1
# After a normal uninstall every line should say "gone" and the script exits 0.
param([switch]$Quiet)

$desktop = [Environment]::GetFolderPath('Desktop')
$startMenu = [Environment]::GetFolderPath('Programs')
$items = [ordered]@{
  'App files (default install folder)'    = "$env:LOCALAPPDATA\Dolphin Preparation - Practice for the ATDH"
  'App files (alternate install folder)'  = "$env:LOCALAPPDATA\Programs\Dolphin Preparation - Practice for the ATDH"
  'Saved progress (SQLite)'               = "$env:APPDATA\com.dolphinpreparation.atdh"
  'WebView2 cache'                        = "$env:LOCALAPPDATA\com.dolphinpreparation.atdh"
  'Start menu shortcut'                   = "$startMenu\Dolphin Preparation - Practice for the ATDH.lnk"
  'Start menu folder'                     = "$startMenu\Dolphin Preparation - Practice for the ATDH"
  'Desktop shortcut'                      = "$desktop\Dolphin Preparation - Practice for the ATDH.lnk"
  'Uninstall entry (Settings > Apps)'     = 'HKCU:\Software\Microsoft\Windows\CurrentVersion\Uninstall\Dolphin Preparation - Practice for the ATDH'
  'Installer settings in registry'        = 'HKCU:\Software\Dolphin Preparation\Dolphin Preparation - Practice for the ATDH'
}

$left = 0
foreach ($name in $items.Keys) {
  $path = $items[$name]
  $present = Test-Path -LiteralPath $path
  if ($present) { $left++ }
  $state = if ($present) { 'STILL THERE' } else { 'gone' }
  $color = if ($present) { 'Yellow' } else { 'Green' }
  Write-Host ("{0,-40} {1,-12} {2}" -f $name, $state, $path) -ForegroundColor $color
}

$running = Get-Process -Name 'dolphin-preparation-atdh' -ErrorAction SilentlyContinue
if ($running) { Write-Host 'Dolphin Preparation is still running.' -ForegroundColor Yellow; $left++ }

$wv2 = Test-Path 'HKLM:\SOFTWARE\WOW6432Node\Microsoft\EdgeUpdate\Clients\{F3017226-FE2A-4295-8BDF-00C3A9A7E4C5}'
Write-Host ("{0,-40} {1}" -f 'Microsoft WebView2 runtime (must stay)', $(if ($wv2) { 'present, good' } else { 'not found in HKLM (may be per-user)' }))

if ($left -eq 0) { Write-Host "`nClean: nothing from Dolphin Preparation is left." -ForegroundColor Green; exit 0 }
else { Write-Host "`n$left item(s) still present." -ForegroundColor Yellow; exit 1 }
