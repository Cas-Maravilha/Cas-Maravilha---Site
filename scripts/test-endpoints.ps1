# Script de Teste para Endpoints da API
# Execute quando o servidor estiver rodando: npm run dev -- -H 0.0.0.0

Write-Host "`n🧪 Testando Endpoints da API CASMARAVILHA`n" -ForegroundColor Cyan
Write-Host "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`n" -ForegroundColor Gray

# 1. Testar Push Status
Write-Host "1️⃣  Testando /api/push/test" -ForegroundColor Yellow
try {
    $response = Invoke-WebRequest -Uri "http://localhost:3000/api/push/test" -UseBasicParsing -TimeoutSec 5
    Write-Host "   ✅ Status: $($response.StatusCode)" -ForegroundColor Green
    $data = $response.Content | ConvertFrom-Json
    Write-Host "   📊 Subscriptions: $($data.subscriptions.total)" -ForegroundColor Cyan
    Write-Host "   ⚙️  Web Push Instalado: $($data.configuration.webPushInstalled)" -ForegroundColor Cyan
    Write-Host "   🔑 VAPID Configurado: $($data.configuration.vapidPublicKey)" -ForegroundColor Cyan
} catch {
    Write-Host "   ❌ Erro: $($_.Exception.Message)" -ForegroundColor Red
}
Write-Host ""

# 2. Testar Subscriptions
Write-Host "2️⃣  Testando /api/push/subscribe" -ForegroundColor Yellow
try {
    $response = Invoke-WebRequest -Uri "http://localhost:3000/api/push/subscribe" -UseBasicParsing -TimeoutSec 5
    Write-Host "   ✅ Status: $($response.StatusCode)" -ForegroundColor Green
    $data = $response.Content | ConvertFrom-Json
    Write-Host "   📊 Total de Subscriptions: $($data.totalSubscriptions)" -ForegroundColor Cyan
} catch {
    Write-Host "   ❌ Erro: $($_.Exception.Message)" -ForegroundColor Red
}
Write-Host ""

# 3. Testar Contato
Write-Host "3️⃣  Testando /api/contact (POST)" -ForegroundColor Yellow
$contactData = @{
    name = "Teste Automatizado"
    email = "teste@example.com"
    phone = "+244 123 456 789"
    company = "Empresa Teste"
    service = "Automação de Processos"
    message = "Esta é uma mensagem de teste automático"
    budget = "R$ 10.000 - R$ 50.000"
} | ConvertTo-Json

try {
    $response = Invoke-WebRequest -Uri "http://localhost:3000/api/contact" `
        -Method POST `
        -Body $contactData `
        -ContentType "application/json" `
        -UseBasicParsing `
        -TimeoutSec 5
    Write-Host "   ✅ Status: $($response.StatusCode)" -ForegroundColor Green
    $data = $response.Content | ConvertFrom-Json
    Write-Host "   ✅ $($data.message)" -ForegroundColor Green
} catch {
    Write-Host "   ❌ Erro: $($_.Exception.Message)" -ForegroundColor Red
    if ($_.Exception.Response) {
        $reader = New-Object System.IO.StreamReader($_.Exception.Response.GetResponseStream())
        $responseBody = $reader.ReadToEnd()
        Write-Host "   📄 Resposta: $responseBody" -ForegroundColor Yellow
    }
}
Write-Host ""

# 4. Testar GET de Contato
Write-Host "4️⃣  Testando /api/contact (GET)" -ForegroundColor Yellow
try {
    $response = Invoke-WebRequest -Uri "http://localhost:3000/api/contact" -UseBasicParsing -TimeoutSec 5
    Write-Host "   ✅ Status: $($response.StatusCode)" -ForegroundColor Green
    $data = $response.Content | ConvertFrom-Json
    Write-Host "   📋 $($data.message)" -ForegroundColor Cyan
} catch {
    Write-Host "   ❌ Erro: $($_.Exception.Message)" -ForegroundColor Red
}
Write-Host ""

Write-Host "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`n" -ForegroundColor Gray
Write-Host "✅ Testes concluídos!`n" -ForegroundColor Green

