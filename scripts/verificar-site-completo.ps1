# Script de Verificação Completa do Site
# Executa todos os testes e verificações antes do deploy

Write-Host "🔍 Iniciando Verificação Completa do Site..." -ForegroundColor Cyan
Write-Host ""

# 1. Verificar se node_modules existe
if (-not (Test-Path "node_modules")) {
    Write-Host "❌ node_modules não encontrado. Instalando dependências..." -ForegroundColor Yellow
    npm install
}

# 2. Instalar navegadores do Playwright
Write-Host "📦 Verificando navegadores do Playwright..." -ForegroundColor Cyan
npx playwright install --with-deps chromium firefox

# 3. Verificar variáveis de ambiente
Write-Host "🔐 Verificando variáveis de ambiente..." -ForegroundColor Cyan
if (-not (Test-Path ".env.local")) {
    Write-Host "⚠️  Arquivo .env.local não encontrado!" -ForegroundColor Yellow
    Write-Host "   Criando arquivo .env.local de exemplo..." -ForegroundColor Yellow
    @"
# Variáveis de Ambiente
OPENAI_API_KEY=sk-...
API_AUTH_REQUIRED=false
RATE_LIMIT_MAX_REQUESTS=10
RATE_LIMIT_WINDOW_MS=60000
"@ | Out-File -FilePath ".env.local" -Encoding UTF8
    Write-Host "   ⚠️  Configure OPENAI_API_KEY no arquivo .env.local" -ForegroundColor Red
}

# 4. Executar testes unitários
Write-Host ""
Write-Host "🧪 Executando Testes Unitários (Jest)..." -ForegroundColor Cyan
npm test -- --passWithNoTests
if ($LASTEXITCODE -ne 0) {
    Write-Host "⚠️  Alguns testes unitários falharam" -ForegroundColor Yellow
}

# 5. Verificar build
Write-Host ""
Write-Host "🏗️  Verificando Build de Produção..." -ForegroundColor Cyan
npm run build
if ($LASTEXITCODE -ne 0) {
    Write-Host "❌ Build falhou!" -ForegroundColor Red
    exit 1
}

# 6. Iniciar servidor em background
Write-Host ""
Write-Host "🚀 Iniciando servidor de desenvolvimento..." -ForegroundColor Cyan
$serverProcess = Start-Process -FilePath "npm" -ArgumentList "run", "dev" -PassThru -WindowStyle Hidden

# Aguardar servidor iniciar
Write-Host "   Aguardando servidor iniciar..." -ForegroundColor Gray
Start-Sleep -Seconds 10

# Verificar se servidor está rodando
$serverRunning = $false
for ($i = 0; $i -lt 10; $i++) {
    try {
        $response = Invoke-WebRequest -Uri "http://localhost:3000" -TimeoutSec 2 -UseBasicParsing -ErrorAction SilentlyContinue
        if ($response.StatusCode -eq 200) {
            $serverRunning = $true
            break
        }
    } catch {
        Start-Sleep -Seconds 2
    }
}

if (-not $serverRunning) {
    Write-Host "❌ Servidor não iniciou corretamente" -ForegroundColor Red
    Stop-Process -Id $serverProcess.Id -Force -ErrorAction SilentlyContinue
    exit 1
}

Write-Host "✅ Servidor rodando em http://localhost:3000" -ForegroundColor Green

# 7. Executar testes E2E
Write-Host ""
Write-Host "🎭 Executando Testes E2E (Playwright)..." -ForegroundColor Cyan
npm run test:e2e -- --reporter=list
$e2eExitCode = $LASTEXITCODE

# 8. Parar servidor
Write-Host ""
Write-Host "🛑 Parando servidor..." -ForegroundColor Cyan
Stop-Process -Id $serverProcess.Id -Force -ErrorAction SilentlyContinue

# 9. Resumo
Write-Host ""
Write-Host "═══════════════════════════════════════════════════════════════" -ForegroundColor Cyan
Write-Host "📊 RESUMO DA VERIFICAÇÃO" -ForegroundColor Cyan
Write-Host "═══════════════════════════════════════════════════════════════" -ForegroundColor Cyan
Write-Host ""

if ($e2eExitCode -eq 0) {
    Write-Host "✅ Todos os testes E2E passaram" -ForegroundColor Green
} else {
    Write-Host "⚠️  Alguns testes E2E falharam" -ForegroundColor Yellow
}

Write-Host ""
Write-Host "📝 Próximos passos:" -ForegroundColor Cyan
Write-Host "   1. Verifique o relatório em VERIFICACAO_COMPLETA.md" -ForegroundColor White
Write-Host "   2. Teste manualmente no navegador: http://localhost:3000" -ForegroundColor White
Write-Host "   3. Verifique todas as rotas e funcionalidades" -ForegroundColor White
Write-Host "   4. Execute 'npm run dev' para testar localmente" -ForegroundColor White
Write-Host ""

