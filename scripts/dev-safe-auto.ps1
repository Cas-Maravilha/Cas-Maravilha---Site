# Script seguro automático para iniciar o servidor Next.js
# Versão não-interativa - para automaticamente processos existentes

$projectRoot = if ($PSScriptRoot) { Split-Path -Parent $PSScriptRoot } else { Get-Location }
Set-Location $projectRoot

Write-Host "🔍 Verificando se o servidor já está rodando..." -ForegroundColor Cyan

# Verificar processos Node.js
$nodeProcesses = Get-Process -Name node -ErrorAction SilentlyContinue
if ($nodeProcesses) {
    Write-Host "⚠️  Encontrados processos Node.js rodando:" -ForegroundColor Yellow
    $nodeProcesses | ForEach-Object { 
        Write-Host "  - PID: $($_.Id)" -ForegroundColor Yellow 
    }
    Write-Host "🛑 Parando processos automaticamente..." -ForegroundColor Red
    $nodeProcesses | Stop-Process -Force -ErrorAction SilentlyContinue
    Start-Sleep -Seconds 2
    
    # Remover cache
    if (Test-Path ".next") {
        Remove-Item -Path ".next" -Recurse -Force -ErrorAction SilentlyContinue
        Write-Host "✅ Cache removido" -ForegroundColor Green
    }
}

# Verificar lock
if (Test-Path ".next\dev\lock") {
    Write-Host "⚠️  Lock encontrado. Removendo..." -ForegroundColor Yellow
    Remove-Item ".next\dev\lock" -Force -ErrorAction SilentlyContinue
    Start-Sleep -Seconds 1
}

Write-Host "✅ Iniciando servidor..." -ForegroundColor Green
npm run dev

