# Script para iniciar o servidor Next.js com limpeza completa
# Garante que não há processos ou locks antes de iniciar

Write-Host "🧹 Limpando processos e cache..." -ForegroundColor Yellow

# Parar todos os processos Node.js
Get-Process -Name node -ErrorAction SilentlyContinue | Stop-Process -Force -ErrorAction SilentlyContinue
Start-Sleep -Seconds 2

# Parar processos usando portas 3000, 3001, 3002
$ports = @(3000, 3001, 3002)
foreach ($port in $ports) {
    $connections = netstat -ano | findstr ":$port"
    if ($connections) {
        $connections | ForEach-Object {
            $pid = ($_ -split '\s+')[-1]
            if ($pid -and $pid -ne "0") {
                try {
                    Stop-Process -Id $pid -Force -ErrorAction SilentlyContinue
                } catch {}
            }
        }
    }
}

# Aguardar um pouco mais
Start-Sleep -Seconds 2

# Remover cache e lock
$projectRoot = Split-Path -Parent $PSScriptRoot
$nextDir = Join-Path $projectRoot ".next"
if (Test-Path $nextDir) {
    Remove-Item -Path $nextDir -Recurse -Force -ErrorAction SilentlyContinue
    Write-Host "✅ Cache removido" -ForegroundColor Green
}

# Verificar se ainda há processos
$nodeProcesses = Get-Process -Name node -ErrorAction SilentlyContinue
if ($nodeProcesses) {
    Write-Host "⚠️  Ainda há processos Node.js rodando:" -ForegroundColor Yellow
    $nodeProcesses | ForEach-Object { Write-Host "  - PID: $($_.Id)" -ForegroundColor Yellow }
    Write-Host "Tentando parar novamente..." -ForegroundColor Yellow
    $nodeProcesses | Stop-Process -Force -ErrorAction SilentlyContinue
    Start-Sleep -Seconds 2
}

# Verificar se não há mais processos
$remainingProcesses = Get-Process -Name node -ErrorAction SilentlyContinue
if ($remainingProcesses) {
    Write-Host "❌ Ainda há processos Node.js. Por favor, feche manualmente:" -ForegroundColor Red
    $remainingProcesses | ForEach-Object { Write-Host "  - PID: $($_.Id) - Path: $($_.Path)" -ForegroundColor Red }
    exit 1
}

Write-Host "✅ Ambiente limpo! Iniciando servidor..." -ForegroundColor Green
Start-Sleep -Seconds 1

# Mudar para o diretório do projeto
Set-Location $projectRoot

# Iniciar servidor
npm run dev

