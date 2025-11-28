# 🔒 Guia de Segurança - API do Cas

Este documento descreve as medidas de segurança implementadas na API do chatbot.

## ✅ Medidas de Segurança Implementadas

### 1. **API Keys no Backend (Server-Side Only)**

✅ **CORRETO**: API keys são armazenadas apenas no servidor usando variáveis de ambiente.

```typescript
// ✅ CORRETO - app/api/chat/route.ts
const apiKey = process.env.OPENAI_API_KEY // Server-side only
```

❌ **NUNCA FAZER**: Expor API keys no frontend.

```typescript
// ❌ NUNCA FAZER
const apiKey = process.env.NEXT_PUBLIC_OPENAI_API_KEY // Expõe no cliente!
```

### 2. **Rate Limiting**

Proteção contra abuso e custos elevados:

- **Limite**: 10 requisições por minuto por IP
- **Configurável**: Via variáveis de ambiente
  - `RATE_LIMIT_MAX_REQUESTS` (padrão: 10)
  - `RATE_LIMIT_WINDOW_MS` (padrão: 60000ms = 1 minuto)

**Headers de Resposta:**
- `X-RateLimit-Limit`: Limite máximo
- `X-RateLimit-Remaining`: Requisições restantes
- `X-RateLimit-Reset`: Timestamp de reset
- `Retry-After`: Segundos para tentar novamente (quando bloqueado)

**Status Code:** `429 Too Many Requests` quando excedido

### 3. **Validação de Origem**

Proteção contra requisições de origens não autorizadas:

- Valida o header `Origin` ou `Referer`
- Permite apenas requisições do mesmo domínio
- Configurável via `ALLOWED_ORIGIN` e `NEXT_PUBLIC_SITE_URL`

**Status Code:** `403 Forbidden` quando origem inválida

### 4. **Sanitização de Inputs**

Todos os inputs são validados e sanitizados:

#### Mensagens
- ✅ Tipo: String
- ✅ Tamanho: 1-5000 caracteres
- ✅ Remove caracteres de controle perigosos
- ✅ Trim de espaços

#### Histórico de Conversa
- ✅ Tipo: Array
- ✅ Máximo: 20 mensagens
- ✅ Cada mensagem validada individualmente
- ✅ Tipos permitidos: `user` ou `bot`

#### Dados do Lead
- ✅ Validação de email (formato básico)
- ✅ Sanitização de strings (nome, empresa, etc.)
- ✅ Valores enum para `budget` e `priority`
- ✅ Score limitado entre 0-100

### 5. **Validação de Tamanho**

Limites implementados:
- **Mensagem**: Máximo 5000 caracteres
- **Histórico**: Máximo 20 mensagens (apenas últimas 10 usadas no contexto)
- **Nome**: Máximo 100 caracteres
- **Email**: Máximo 255 caracteres
- **Empresa**: Máximo 200 caracteres

### 6. **Tratamento de Erros Seguro**

- Erros não expõem informações sensíveis
- Mensagens de erro genéricas para o cliente
- Logs detalhados apenas no servidor
- Fallback automático para respostas locais

## 📋 Configuração de Variáveis de Ambiente

```env
# Obrigatório
OPENAI_API_KEY=sk-...

# Rate Limiting (Básico)
RATE_LIMIT_MAX_REQUESTS=10
RATE_LIMIT_WINDOW_MS=60000

# Rate Limiting Distribuído (Upstash - Recomendado)
UPSTASH_REDIS_REST_URL=https://seu-redis.upstash.io
UPSTASH_REDIS_REST_TOKEN=seu-token

# Ou Redis Tradicional
REDIS_URL=redis://localhost:6379

# Validação de Origem
ALLOWED_ORIGIN=seu-dominio.com
NEXT_PUBLIC_SITE_URL=https://seu-dominio.com

# Autenticação com API Keys (Opcional)
API_AUTH_REQUIRED=true
API_KEY_CLIENT_1=sk-abc123:Cliente 1:100:60000
API_KEY_CLIENT_2=sk-def456:Cliente 2:50:60000

# Monitoramento
MONITORING_WEBHOOK_URL=https://seu-webhook.com/alerts
```

### Exemplo de Configuração de API Keys

```env
# Formato: API_KEY_<CLIENT_ID>=<key>:<name>:<maxRequests>:<windowMs>
API_KEY_CLIENT_1=sk-abc123:Cliente Premium:100:60000
API_KEY_CLIENT_2=sk-def456:Cliente Básico:50:60000
API_KEY_PARTNER=sk-xyz789:Parceiro:200:60000
```

**Uso:**
```bash
curl -H "x-api-key: sk-abc123" https://seu-site.com/api/chat
```

## 🚀 Funcionalidades Avançadas Implementadas

### ✅ Rate Limiting Distribuído

Implementado com suporte a:

- **Upstash Rate Limit** (recomendado para serverless)
  - Configuração via `UPSTASH_REDIS_REST_URL` e `UPSTASH_REDIS_REST_TOKEN`
  - Fallback automático para memória se não configurado

- **Redis Tradicional**
  - Configuração via `REDIS_URL`
  - Suporte para Redis local ou em nuvem

- **Fallback em Memória**
  - Funciona automaticamente se Redis/Upstash não estiver disponível
  - Ideal para desenvolvimento

### ✅ Sistema de Monitoramento

Implementado com:

- **Métricas em Tempo Real**
  - Requisições, erros, rate limits, falhas de autenticação
  - Tempo de resposta médio
  - Taxa de erro

- **Alertas Automáticos**
  - Taxa de erro > 10%
  - Muitos bloqueios de rate limit
  - Webhook configurável via `MONITORING_WEBHOOK_URL`

- **API de Estatísticas**
  - Endpoint: `/api/monitoring/stats`
  - Retorna métricas do último período (configurável)

### ✅ Autenticação com API Keys por Cliente

Implementado com:

- **API Keys Configuráveis**
  - Via variáveis de ambiente: `API_KEY_CLIENT_ID=key:name:maxRequests:windowMs`
  - Suporte a rate limiting por cliente
  - Validação de paths permitidos

- **Headers Suportados**
  - `x-api-key`: Header customizado
  - `Authorization: Bearer <key>`: Padrão OAuth

- **Opcional**
  - Habilitar via `API_AUTH_REQUIRED=true`
  - Se desabilitado, funciona sem autenticação

## 🔍 Verificação de Segurança

### Checklist

- [x] API keys apenas no servidor
- [x] Rate limiting implementado
- [x] Rate limiting distribuído (Redis/Upstash)
- [x] Validação de origem
- [x] Sanitização de inputs
- [x] Validação de tamanho
- [x] Tratamento de erros seguro
- [x] Monitoramento e alertas
- [x] Autenticação com API keys por cliente
- [x] API de estatísticas

## 📊 Acessando Estatísticas

### Endpoint de Monitoramento

```bash
# Obter estatísticas (última hora)
GET /api/monitoring/stats

# Com janela customizada (últimos 30 minutos)
GET /api/monitoring/stats?window=1800000
```

**Resposta:**
```json
{
  "stats": {
    "requests": 150,
    "errors": 2,
    "rateLimitHits": 5,
    "authFailures": 1,
    "avgResponseTime": 1250,
    "errorRate": 0.013
  },
  "window": {
    "ms": 3600000,
    "seconds": 3600,
    "minutes": 60
  },
  "timestamp": "2024-01-15T10:30:00.000Z"
}
```

**Autenticação:** Requer API key se `API_AUTH_REQUIRED=true`

## 📚 Documentos Relacionados

Antes de cada deploy, consulte também:

1. **[../CHECKLIST_PRE_DEPLOY.md](../CHECKLIST_PRE_DEPLOY.md)** - Checklist completo de pré-deploy
2. **[../VERIFICACAO_SEGURANCA_CRITICA.md](../VERIFICACAO_SEGURANCA_CRITICA.md)** - Verificação de segurança crítica

## 📚 Referências Externas

- [OpenAI API Key Safety](https://help.openai.com/en/articles/5112595-best-practices-for-api-key-safety)
- [OWASP API Security](https://owasp.org/www-project-api-security/)
- [Next.js Security Best Practices](https://nextjs.org/docs/app/building-your-application/configuring/security-headers)

