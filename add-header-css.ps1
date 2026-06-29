# Script to add header.css link to all HTML pages

$basePath = "c:\Users\t-aftabkhan\OneDrive - Microsoft\Desktop\ElectricalSolution"
$headerCssLink = '  <link rel="stylesheet" href="assets/css/header.css" />'

# Main pages
$mainPages = @("index.html", "about.html", "contact.html", "coverage.html", "services.html")

Write-Host "Adding header.css to main pages..."
foreach ($page in $mainPages) {
    $filePath = Join-Path $basePath $page
    $content = [System.IO.File]::ReadAllText($filePath, [System.Text.Encoding]::UTF8)
    
    # Check if header.css is already linked
    if ($content -notmatch 'href="assets/css/header\.css"') {
        # Find footer.css line and add header.css after it
        $content = $content -replace '(<link rel="stylesheet" href="assets/css/footer\.css" />)', "`$1`n$headerCssLink"
        
        [System.IO.File]::WriteAllText($filePath, $content, [System.Text.Encoding]::UTF8)
        Write-Host "✓ $page"
    } else {
        Write-Host "◆ $page (already has header.css)"
    }
}

# Service pages
Write-Host "`nAdding header.css to service pages..."
$servicePages = Get-ChildItem "$basePath\service\*.html"

foreach ($file in $servicePages) {
    $content = [System.IO.File]::ReadAllText($file.FullName, [System.Text.Encoding]::UTF8)
    
    # Check if header.css is already linked
    if ($content -notmatch 'href="assets/css/header\.css"') {
        # Find footer.css line and add header.css after it
        $content = $content -replace '(<link rel="stylesheet" href="assets/css/footer\.css" />)', "`$1`n$headerCssLink"
        
        [System.IO.File]::WriteAllText($file.FullName, $content, [System.Text.Encoding]::UTF8)
        Write-Host "✓ $($file.Name)"
    } else {
        Write-Host "◆ $($file.Name) (already has header.css)"
    }
}

Write-Host "`nDone! All pages now have the modern header stylesheet."
