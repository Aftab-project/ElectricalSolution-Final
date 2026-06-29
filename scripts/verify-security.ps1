param(
  [Parameter(Mandatory = $true)]
  [string]$BaseUrl,
  [switch]$SkipValidSubmission
)

$ErrorActionPreference = 'Stop'

function Test-Header {
  param(
    [string]$Name,
    [hashtable]$Headers
  )

  if ($Headers.ContainsKey($Name)) {
    Write-Host "PASS: Header present - $Name"
  } else {
    Write-Host "FAIL: Header missing - $Name"
  }
}

function Invoke-JsonPost {
  param(
    [string]$Url,
    [hashtable]$Body
  )

  $json = $Body | ConvertTo-Json -Depth 6
  return Invoke-WebRequest -Uri $Url -Method Post -ContentType 'application/json' -Headers @{ 'X-Request-ID' = "verify-$(Get-Date -Format yyyyMMddHHmmss)" } -Body $json
}

$normalizedBase = $BaseUrl.TrimEnd('/')
$homeUrl = "$normalizedBase/"
$apiUrl = "$normalizedBase/api/booking"
$securityTxtUrl = "$normalizedBase/.well-known/security.txt"

Write-Host "Testing deployment at $normalizedBase"

$homeResponse = Invoke-WebRequest -Uri $homeUrl -Method Get
$headers = @{}
$homeResponse.Headers.Keys | ForEach-Object { $headers[$_] = $homeResponse.Headers[$_] }

Test-Header -Name 'content-security-policy' -Headers $headers
Test-Header -Name 'strict-transport-security' -Headers $headers
Test-Header -Name 'x-content-type-options' -Headers $headers
Test-Header -Name 'referrer-policy' -Headers $headers
Test-Header -Name 'permissions-policy' -Headers $headers
Test-Header -Name 'x-frame-options' -Headers $headers

if ($normalizedBase.StartsWith('https://')) {
  Write-Host 'PASS: HTTPS base URL used.'
} else {
  Write-Host 'FAIL: Use an HTTPS URL for production validation.'
}

$securityTxtResponse = Invoke-WebRequest -Uri $securityTxtUrl -Method Get
if ($securityTxtResponse.StatusCode -eq 200) {
  Write-Host 'PASS: security.txt is reachable.'
} else {
  Write-Host 'FAIL: security.txt is not reachable.'
}

$validPayload = @{
  service = 'Electrical Installation Condition Report (EICR)'
  serviceSlug = 'electrical-installation-condition-report-eicr'
  category = 'For Residential Property'
  plan = '1-2 bedrooms'
  quantity = 1
  date = '2026-05-20'
  time = '10:00'
  name = 'Security Validation'
  email = 'validation@example.com'
  phone = '+447000000000'
  postcode = 'SW1A 1AA'
  notes = 'Automated security verification test request.'
  company = ''
  formStartedAt = [DateTimeOffset]::UtcNow.AddSeconds(-15).ToUnixTimeMilliseconds()
  sourcePage = '/contact.html'
  requestId = "verify-valid-$(Get-Date -Format yyyyMMddHHmmss)"
}

$invalidPayload = @{
  service = 'Electrical Installation Condition Report (EICR)'
  serviceSlug = 'electrical-installation-condition-report-eicr'
  category = 'For Residential Property'
  plan = '1-2 bedrooms'
  quantity = 1
  date = '2026-05-20'
  time = '10:00'
  name = 'Security Validation'
  email = 'invalid-email'
  phone = '123'
  postcode = 'XX'
  notes = ''
  company = ''
  formStartedAt = [DateTimeOffset]::UtcNow.AddSeconds(-15).ToUnixTimeMilliseconds()
  sourcePage = '/contact.html'
  requestId = "verify-invalid-$(Get-Date -Format yyyyMMddHHmmss)"
}

if ($SkipValidSubmission) {
  Write-Host 'SKIP: Valid payload submission test skipped by configuration.'
} else {
  try {
    $validResponse = Invoke-JsonPost -Url $apiUrl -Body $validPayload
    if ($validResponse.StatusCode -eq 200) {
      Write-Host 'PASS: Valid booking payload accepted.'
    } else {
      Write-Host "FAIL: Valid payload unexpected status $($validResponse.StatusCode)."
    }
  } catch {
    Write-Host "FAIL: Valid payload request failed: $($_.Exception.Message)"
  }
}

try {
  $null = Invoke-JsonPost -Url $apiUrl -Body $invalidPayload
  Write-Host 'FAIL: Invalid payload should not be accepted.'
} catch {
  if ($_.Exception.Response -and ($_.Exception.Response.StatusCode.value__ -eq 400)) {
    Write-Host 'PASS: Invalid payload correctly rejected with HTTP 400.'
  } else {
    Write-Host "FAIL: Invalid payload test returned unexpected error: $($_.Exception.Message)"
  }
}

Write-Host 'Verification run complete.'
