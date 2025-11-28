# Script para parar TODOS os processos Node.js e limpar locks
# Use este script quando houver problemas persistentes de lock

Write-Host "🛑 Parando TODOS os processos Node.js..." -ForegroundColor Red

# Parar todos os processos Node.js
$nodeProcesses = Get-Process -Name node -ErrorAction SilentlyContinue
if ($nodeProcesses) {
    $nodeProcesses | ForEach-Object {
        try {
            Write-Host "  Parando processo PID: $($_.Id)" -ForegroundColor Yellow
            Stop-Process -Id $_.Id -Force -ErrorAction SilentlyContinue
        } catch {
            Write-Host "  ⚠️  Não foi possível parar PID: $($_.Id)" -ForegroundColor Yellow
        }
    }
}

# Aguardar
Start-Sleep -Seconds 3

# Parar processos usando portas comuns do Next.js
$ports = @(3000, 3001, 3002, 3003, 3004)
foreach ($port in $ports) {
    try {
        $connections = netstat -ano 2>$null | findstr ":$port"
        if ($connections) {
            $connections | ForEach-Object {
                $parts = $_ -split '\s+'
                $pid = $parts[-1]
                if ($pid -and $pid -ne "0" -and $pid -match '^\d+$') {
                    try {
                        Stop-Process -Id $pid -Force -ErrorAction SilentlyContinue
                        Write-Host "  Parado processo na porta $port (PID: $pid)" -ForegroundColor Yellow
                    } catch {}
                }
            }
        }
    } catch {}
}

# Aguardar mais um pouco
Start-Sleep -Seconds 2

# Verificar processos restantes
$remaining = Get-Process -Name node -ErrorAction SilentlyContinue
if ($remaining) {
    Write-Host "⚠️  Ainda há processos Node.js:" -ForegroundColor Yellow
    $remaining | ForEach-Object { Write-Host "  - PID: $($_.Id)" -ForegroundColor Yellow }
} else {
    Write-Host "✅ Todos os processos Node.js foram parados" -ForegroundColor Green
}

# Remover cache
$projectRoot = if ($PSScriptRoot) { Split-Path -Parent $PSScriptRoot } else { Get-Location }
$nextDir = Join-Path $projectRoot ".next"
if (Test-Path $nextDir) {
    Remove-Item -Path $nextDir -Recurse -Force -ErrorAction SilentlyContinue
    Write-Host "✅ Cache removido" -ForegroundColor Green
}

Write-Host "`n✅ Limpeza completa!" -ForegroundColor Green

