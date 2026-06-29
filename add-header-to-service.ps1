$servicePath = "c:\Users\t-aftabkhan\OneDrive - Microsoft\Desktop\ElectricalSolution\service"

Get-ChildItem "$servicePath\*.html" | ForEach-Object {
    Write-Host "Processing: $($_.Name)"
    $content = [System.IO.File]::ReadAllText($_.FullName, [System.Text.Encoding]::UTF8)
    
    # Check if header.css is already linked
    if ($content -notmatch 'header\.css') {
        # Add header.css link after footer.css
        $newContent = $content -replace '(<link rel="stylesheet" href="assets/css/footer\.css" />)', "`$1`n  <link rel=`"stylesheet`" href=`"assets/css/header.css`" />"
        [System.IO.File]::WriteAllText($_.FullName, $newContent, [System.Text.Encoding]::UTF8)
        Write-Host "  -> Added header.css"
    } else {
        Write-Host "  -> Already has header.css"
    }
}
Write-Host "Done!"
