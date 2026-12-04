# Renders the profile README graphics with headless Edge at 2x.
# Run from anywhere:  powershell -ExecutionPolicy Bypass -File assets/src/render.ps1
# Needs network access for the web fonts (Pretendard, Gowun Batang, Nanum Pen Script, JetBrains Mono).
$src = Split-Path -Parent $MyInvocation.MyCommand.Path
$out = Split-Path -Parent $src
$edge = "C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe"
if (-not (Test-Path $edge)) { $edge = "C:\Program Files\Microsoft\Edge\Application\msedge.exe" }
$base = "file:///" + ($src -replace '\\', '/')
$jobs = @(
  @("banner.html", "profile-banner-light.png", "880,250"),
  @("banner.html?dark", "profile-banner-dark.png", "880,250"),
  @("approach.html", "profile-approach-light.png", "880,206"),
  @("approach.html?dark", "profile-approach-dark.png", "880,206")
)
foreach ($j in $jobs) {
  $png = Join-Path $out $j[1]
  Remove-Item $png -ErrorAction SilentlyContinue
  Start-Process $edge -ArgumentList "--headless=old", "--disable-gpu", "--hide-scrollbars", "--force-device-scale-factor=2", "--window-size=$($j[2])", "--virtual-time-budget=6000", "--screenshot=$png", "$base/$($j[0])" -Wait
  $f = Get-Item $png
  "$($f.Name) $($f.Length)"
}
