# 🧪 Como Testar os Endpoints

## 📋 Pré-requisitos

1. Servidor Next.js rodando:
   ```bash
   npm run dev -- -H 0.0.0.0
   ```

2. Aguardar servidor iniciar completamente (aparecer "Ready" no terminal)

## 🚀 Testar Endpoints

### Opção 1: Script Automatizado (Recomendado)

Execute o script PowerShell:

```bash
npm run test-endpoints
```

Ou diretamente:

```powershell
.\scripts\test-endpoints.ps1
```

### Opção 2: Testes Manuais

#### 1. Verificar Status de Push

```powershell
Invoke-WebRequest -Uri "http://localhost:3000/api/push/test" -UseBasicParsing
```

Ou com curl (se instalado):
```bash
curl http://localhost:3000/api/push/test
```

**Resposta esperada:**
```json
{
  "message": "Status do sistema de Push Notifications",
  "subscriptions": {
    "total": 0,
    "active": 0
  },
  "configuration": {
    "webPushInstalled": true,
    "vapidPublicKey": true,
    "vapidPrivateKey": true
  }
}
```

#### 2. Verificar Subscriptions

```powershell
Invoke-WebRequest -Uri "http://localhost:3000/api/push/subscribe" -UseBasicParsing
```

**Resposta esperada:**
```json
{
  "message": "Endpoint de push subscriptions ativo",
  "totalSubscriptions": 0
}
```

#### 3. Testar Endpoint de Contato (POST)

```powershell
$body = @{
    name = "João Silva"
    email = "joao@example.com"
    phone = "+244 123 456 789"
    company = "Empresa XYZ"
    service = "Automação de Processos"
    message = "Gostaria de mais informações"
    budget = "R$ 10.000 - R$ 50.000"
} | ConvertTo-Json

Invoke-WebRequest -Uri "http://localhost:3000/api/contact" `
    -Method POST `
    -Body $body `
    -ContentType "application/json" `
    -UseBasicParsing
```

**Resposta esperada:**
```json
{
  "success": true,
  "message": "Formulário recebido com sucesso. Entraremos em contato em breve."
}
```

#### 4. Verificar Endpoint de Contato (GET)

```powershell
Invoke-WebRequest -Uri "http://localhost:3000/api/contact" -UseBasicParsing
```

**Resposta esperada:**
```json
{
  "message": "Endpoint de contato ativo",
  "method": "POST",
  "requiredFields": ["name", "email"],
  "optionalFields": ["phone", "company", "service", "message", "budget"]
}
```

## 🌐 Testar no Navegador

Você também pode testar diretamente no navegador:

1. **Push Status:** http://localhost:3000/api/push/test
2. **Subscriptions:** http://localhost:3000/api/push/subscribe
3. **Contato (GET):** http://localhost:3000/api/contact

## 📱 Testar no Dispositivo Móvel

Se o servidor estiver rodando com `-H 0.0.0.0`, você pode acessar:

1. Descobrir seu IP:
   ```bash
   npm run test-mobile
   ```

2. Acessar no celular:
   ```
   http://SEU_IP:3000/api/push/test
   ```

## ✅ Checklist de Verificação

- [ ] Servidor está rodando (`npm run dev -- -H 0.0.0.0`)
- [ ] Endpoint `/api/push/test` responde
- [ ] Endpoint `/api/push/subscribe` responde
- [ ] Endpoint `/api/contact` (GET) responde
- [ ] Endpoint `/api/contact` (POST) aceita dados
- [ ] VAPID keys estão configuradas (verificar em `/api/push/test`)

## 🐛 Troubleshooting

### Servidor não responde

1. Verifique se o servidor está rodando:
   ```bash
   netstat -ano | findstr :3000
   ```

2. Verifique se há erros no terminal do servidor

3. Tente reiniciar o servidor:
   ```bash
   # Parar servidor (Ctrl+C)
   npm run dev -- -H 0.0.0.0
   ```

### Erro 404

- Verifique se está usando a porta correta (3000)
- Verifique se o servidor Next.js está rodando
- Verifique se os arquivos de rota existem em `app/api/`

### Erro 500

- Verifique os logs do servidor
- Verifique se as variáveis de ambiente estão configuradas
- Verifique se as dependências estão instaladas

## 📚 Endpoints Disponíveis

| Endpoint | Método | Descrição |
|----------|--------|-----------|
| `/api/push/test` | GET | Verifica status do sistema de push |
| `/api/push/subscribe` | GET | Lista subscriptions |
| `/api/push/subscribe` | POST | Registra nova subscription |
| `/api/push/send` | POST | Envia push notification |
| `/api/contact` | GET | Informações do endpoint |
| `/api/contact` | POST | Recebe formulário de contato |

