# Script seguro para iniciar o servidor Next.js
# Verifica se já está rodando antes de iniciar um novo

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
    Write-Host "`nDeseja parar todos os processos e iniciar um novo servidor? (S/N)" -ForegroundColor Yellow
    $response = Read-Host
    if ($response -eq "S" -or $response -eq "s" -or $response -eq "Y" -or $response -eq "y") {
        Write-Host "🛑 Parando processos..." -ForegroundColor Red
        $nodeProcesses | Stop-Process -Force -ErrorAction SilentlyContinue
        Start-Sleep -Seconds 2
        
        # Remover cache
        if (Test-Path ".next") {
            Remove-Item -Path ".next" -Recurse -Force -ErrorAction SilentlyContinue
            Write-Host "✅ Cache removido" -ForegroundColor Green
        }
    } else {
        Write-Host "❌ Operação cancelada. Use 'npm run dev:kill' para parar todos os processos." -ForegroundColor Red
        exit 1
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

