Write-Host "=== Barbería Yisus - Servidor Local ===" -ForegroundColor Cyan
Write-Host "Abriendo sitio en http://localhost:8080" -ForegroundColor Yellow
Write-Host "Presiona Ctrl+C para detener el servidor" -ForegroundColor Yellow
Write-Host ""
python -m http.server 8080 --directory "$PSScriptRoot"
