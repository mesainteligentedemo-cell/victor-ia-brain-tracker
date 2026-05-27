# Refresh Higgsfield token in Vercel — runs every 30 min via Task Scheduler
# Tokens expire every ~1h; this keeps them always fresh in Vercel

$credsPath = "$env:USERPROFILE\.config\higgsfield\credentials.json"
$hfExe = "$env:APPDATA\npm\node_modules\@higgsfield\cli\vendor\hf.exe"

if (-not (Test-Path $credsPath)) {
    Write-Error "credentials.json not found. Run: & '$hfExe' auth login"
    exit 1
}

# Force hf.exe to refresh the token via an authenticated call
Write-Host "[$(Get-Date -Format 'HH:mm:ss')] Refreshing token..."
& $hfExe account status 2>&1 | Out-Null

$creds = Get-Content $credsPath | ConvertFrom-Json
$token = $creds.access_token
$refresh = $creds.refresh_token

if (-not $token -or $token -notmatch "^hf_") {
    Write-Error "Could not read access_token from credentials.json"
    exit 1
}

Write-Host "access_token:  $($token.Substring(0, 24))..."
Write-Host "refresh_token: $($refresh.Substring(0, 24))..."

Set-Location "C:\Users\inbou\victor-ia-brain-tracker"

# Update access token
Write-Output $token | npx vercel env rm HIGGSFIELD_TOKEN production --yes 2>$null
Write-Output $token | npx vercel env add HIGGSFIELD_TOKEN production

# Update refresh token
Write-Output $refresh | npx vercel env rm HIGGSFIELD_REFRESH_TOKEN production --yes 2>$null
Write-Output $refresh | npx vercel env add HIGGSFIELD_REFRESH_TOKEN production

# Deploy
npx vercel --prod --yes 2>&1 | Select-String "ready|error|https" -SimpleMatch

Write-Host "[$(Get-Date -Format 'HH:mm:ss')] Done. Tokens refreshed and deployed to Vercel."