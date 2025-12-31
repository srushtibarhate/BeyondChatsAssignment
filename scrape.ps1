$response = Invoke-WebRequest -Uri "http://localhost:5000/api/articles/scrape" -Method POST -UseBasicParsing
$content = $response.Content | ConvertFrom-Json
Write-Host "Articles scraped: $($content.count)"
$content.data | ForEach-Object { Write-Host " - $($_.title)" }
