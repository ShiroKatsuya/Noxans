# Navigate to project directory
Set-Location "C:\Noxans"

# Run prisma seed to refresh YouTube videos
Write-Host "Refreshing YouTube gaming videos..." -ForegroundColor Green
npx prisma db seed

Write-Host "YouTube videos refreshed successfully!" -ForegroundColor Green
