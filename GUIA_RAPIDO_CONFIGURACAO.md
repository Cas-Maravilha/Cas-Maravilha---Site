# ⚡ Guia Rápido de Configuração

## 🎯 Checklist de Configuração

### ✅ 1. Configuração Básica (Obrigatória)

**Arquivo:** `.env.local`

```env
OPENAI_API_KEY=sk-sua-chave-aqui
```

**Como obter:**
- Acesse: https://platform.openai.com/api-keys
- Crie uma nova chave
- Cole no `.env.local`

**Status:** ⚠️ **NECESSÁRIO** para usar IA no chatbot

---

### 🔄 2. Rate Limiting Distribuído (Opcional)

#### Opção A: Upstash (Recomendado)

**Quando usar:**
- ✅ Múltiplas instâncias do servidor
- ✅ Deploy em Vercel/Serverless
- ✅ Precisa de rate limiting compartilhado

**Configuração:**

1. Crie conta em: https://upstash.com/
2. Crie um banco Redis
3. Copie URL e Token
4. Adicione no `.env.local`:

```env
UPSTASH_REDIS_REST_URL=https://seu-redis.upstash.io
UPSTASH_REDIS_REST_TOKEN=seu-token-aqui
```

**Status:** ⚠️ **OPCIONAL** - Sistema funciona sem isso (usa memória)

#### Opção B: Redis Tradicional

**Quando usar:**
- ✅ Redis local ou em servidor próprio
- ✅ Já tem infraestrutura Redis

**Configuração:**

```env
REDIS_URL=redis://localhost:6379
# ou
REDIS_URL=redis://usuario:senha@host:porta
```

**Status:** ⚠️ **OPCIONAL** - Sistema funciona sem isso (usa memória)

---

### 🔐 3. Autenticação com API Keys (Opcional)

**Quando usar:**
- ✅ API pública que precisa de controle de acesso
- ✅ Diferentes clientes com limites diferentes
- ✅ Precisa rastrear uso por cliente

**Configuração:**

1. Habilite no `.env.local`:

```env
API_AUTH_REQUIRED=true
```

2. Configure API keys:

```env
# Formato: API_KEY_<CLIENT_ID>=<key>:<name>:<maxRequests>:<windowMs>
API_KEY_CLIENT_1=sk-abc123:Cliente Premium:100:60000
API_KEY_CLIENT_2=sk-def456:Cliente Básico:50:60000
```

3. Use nas requisições:

```bash
curl -H "x-api-key: sk-abc123" http://localhost:3000/api/chat
```

**Status:** ⚠️ **OPCIONAL** - Sistema funciona sem isso (público)

---

### 📊 4. Monitoramento e Alertas (Opcional)

**Quando usar:**
- ✅ Precisa receber alertas de problemas
- ✅ Quer monitorar uso da API
- ✅ Integração com sistemas externos

**Configuração:**

```env
MONITORING_WEBHOOK_URL=https://seu-webhook.com/alerts
```

**Status:** ⚠️ **OPCIONAL** - Sistema funciona sem isso (só logs)

---

## 🚀 Configuração Mínima para Começar

**Apenas isso é necessário:**

```env
OPENAI_API_KEY=sk-sua-chave-aqui
```

Tudo mais é opcional e o sistema funciona com fallback!

---

## 📋 Resumo por Prioridade

### 🔴 Prioridade Alta (Recomendado)
- [x] `OPENAI_API_KEY` - Para usar IA no chatbot

### 🟡 Prioridade Média (Opcional mas Útil)
- [ ] `UPSTASH_REDIS_REST_URL` + `UPSTASH_REDIS_REST_TOKEN` - Se tiver múltiplas instâncias
- [ ] `MONITORING_WEBHOOK_URL` - Se quiser alertas

### 🟢 Prioridade Baixa (Avançado)
- [ ] `API_AUTH_REQUIRED=true` - Se precisar de autenticação
- [ ] `REDIS_URL` - Se preferir Redis tradicional

---

## ✅ Como Verificar se Está Funcionando

### 1. Verificar Rate Limiting

**Com Upstash/Redis:**
```bash
# Nos logs do servidor, você verá:
✅ Rate limiting distribuído (Upstash) inicializado
# ou
✅ Rate limiting distribuído (Redis) inicializado
```

**Sem Upstash/Redis:**
```bash
# Nenhuma mensagem (normal)
# Sistema usa fallback em memória
```

### 2. Verificar Autenticação

**Se habilitada:**
```bash
# Requisição sem API key retorna 401
curl http://localhost:3000/api/chat
# {"error":"API key não fornecida"}

# Requisição com API key funciona
curl -H "x-api-key: sk-abc123" http://localhost:3000/api/chat
```

**Se desabilitada:**
```bash
# Requisição funciona normalmente
curl http://localhost:3000/api/chat
```

### 3. Verificar Monitoramento

**Acesse:**
```
http://localhost:3000/api/monitoring/stats
```

**Resposta esperada:**
```json
{
  "stats": {
    "requests": 10,
    "errors": 0,
    "rateLimitHits": 0,
    "authFailures": 0,
    "avgResponseTime": 1200,
    "errorRate": 0
  }
}
```

---

## 🔧 Comandos Úteis

### Reiniciar Servidor
```bash
# Pare o servidor (Ctrl+C) e inicie novamente:
npm run dev
```

### Verificar Variáveis de Ambiente
```bash
# Windows PowerShell
Get-Content .env.local

# Linux/Mac
cat .env.local
```

### Testar API
```bash
# Teste básico
curl -X POST http://localhost:3000/api/chat \
  -H "Content-Type: application/json" \
  -d '{"message":"Olá"}'
```

---

## 📚 Documentação Completa

- **`CONFIGURAR_ENV.md`** - Guia detalhado de configuração
- **`docs/ADVANCED_SECURITY_SETUP.md`** - Configuração avançada
- **`docs/COMO_OBTER_OPENAI_API_KEY.md`** - Como obter chave OpenAI
- **`TESTAR_CHATBOT.md`** - Como testar o chatbot
- **`docs/SECURITY.md`** - Documentação completa de segurança

---

## 🆘 Precisa de Ajuda?

1. Verifique os logs do servidor
2. Verifique o console do navegador (F12)
3. Veja a documentação em `docs/`
4. Verifique se todas as variáveis estão corretas no `.env.local`

