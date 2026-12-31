# Takes a screenshot of every project web page listed in data.js
# (the `url` + `shot` pairs under `screens`) and saves them to assets/shots/ as JPG.
# Uses Microsoft Edge in headless mode, so nothing needs to be installed.
#
# Run from the project folder:
#   powershell -ExecutionPolicy Bypass -File tools\take-screenshots.ps1

$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $PSScriptRoot
$data = Get-Content (Join-Path $root 'data.js') -Raw

$edge = @(
  "${env:ProgramFiles(x86)}\Microsoft\Edge\Application\msedge.exe",
  "$env:ProgramFiles\Microsoft\Edge\Application\msedge.exe"
) | Where-Object { Test-Path $_ } | Select-Object -First 1
if (-not $edge) { Write-Host 'Microsoft Edge was not found.' -ForegroundColor Red; return }

Add-Type -AssemblyName System.Drawing
$jpeg = [System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() | Where-Object { $_.MimeType -eq 'image/jpeg' }
$params = New-Object System.Drawing.Imaging.EncoderParameters 1
$params.Param[0] = New-Object System.Drawing.Imaging.EncoderParameter ([System.Drawing.Imaging.Encoder]::Quality), ([long]82)

$pairs = [regex]::Matches($data, 'url:\s*"([^"]+)",\s*shot:\s*"([^"]+)"(\s*,\s*manual:\s*true)?') | Where-Object { -not $_.Groups[3].Success }
Write-Host "Found $(@($pairs).Count) pages to capture (entries marked manual: true are skipped).`n"

foreach ($m in $pairs) {
  $url  = $m.Groups[1].Value
  $shot = Join-Path $root ($m.Groups[2].Value -replace '/', '\')
  $png  = [IO.Path]::ChangeExtension($shot, '.png')
  New-Item -ItemType Directory -Force (Split-Path $shot) | Out-Null
  if (Test-Path $png) { Remove-Item $png -Force }

  Write-Host "Capturing $url"
  # A throwaway profile keeps this separate from any Edge window you have open
  $profileDir = Join-Path $env:TEMP ("porto-shot-" + [guid]::NewGuid().ToString('N'))
  $edgeArgs = @(
    '--headless=new', '--disable-gpu', '--hide-scrollbars', '--mute-audio', '--no-first-run',
    "--user-data-dir=`"$profileDir`"", '--window-size=1440,900', '--virtual-time-budget=10000',
    "--screenshot=`"$png`"", $url
  )
  $p = Start-Process -FilePath $edge -ArgumentList $edgeArgs -PassThru -WindowStyle Hidden
  $deadline = (Get-Date).AddSeconds(45)
  while (-not (Test-Path $png) -and (Get-Date) -lt $deadline) { Start-Sleep -Milliseconds 500 }
  Start-Sleep -Seconds 1
  if (-not $p.HasExited) { try { $p.Kill() } catch {} }

  if (-not (Test-Path $png)) { Write-Host "  skipped (page did not load in time)" -ForegroundColor Yellow; continue }

  # Resize to 1280px wide and save as JPG
  $img = [System.Drawing.Image]::FromFile($png)
  $w = 1280; $h = [int]($img.Height * $w / $img.Width)
  $bmp = New-Object System.Drawing.Bitmap $w, $h
  $g = [System.Drawing.Graphics]::FromImage($bmp)
  $g.InterpolationMode = 'HighQualityBicubic'
  $g.DrawImage($img, 0, 0, $w, $h)
  $bmp.Save($shot, $jpeg, $params)
  $g.Dispose(); $bmp.Dispose(); $img.Dispose()
  Remove-Item $png -Force
  Remove-Item $profileDir -Recurse -Force -ErrorAction SilentlyContinue
  Write-Host "  saved $($m.Groups[2].Value)" -ForegroundColor Green
}

Write-Host "`nDone. Open index.html (or refresh it) to see the screenshots in the 3D wall."
