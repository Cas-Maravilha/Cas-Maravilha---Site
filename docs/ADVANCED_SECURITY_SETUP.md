# 🚀 Configuração Avançada de Segurança

Este guia explica como configurar as funcionalidades avançadas de segurança.

## 📦 Instalação de Dependências

### Opção 1: Upstash (Recomendado para Serverless)

```bash
npm install @upstash/redis @upstash/ratelimit
```

### Opção 2: Redis Tradicional

```bash
npm install ioredis
```

### Opção 3: Apenas Monitoramento (Sem Redis)

Nenhuma dependência adicional necessária. O sistema usa fallback em memória.

## 🔧 Configuração

### 1. Rate Limiting Distribuído

#### Upstash (Recomendado)

1. Crie uma conta em [Upstash](https://upstash.com/)
2. Crie um banco Redis
3. Copie a URL e Token

```env
UPSTASH_REDIS_REST_URL=https://seu-redis.upstash.io
UPSTASH_REDIS_REST_TOKEN=seu-token-aqui
```

#### Redis Tradicional

```env
REDIS_URL=redis://localhost:6379
# ou
REDIS_URL=redis://usuario:senha@host:porta
```

### 2. Autenticação com API Keys

#### Habilitar Autenticação

```env
API_AUTH_REQUIRED=true
```

#### Configurar API Keys

```env
# Formato: API_KEY_<CLIENT_ID>=<key>:<name>:<maxRequests>:<windowMs>
API_KEY_CLIENT_1=sk-abc123:Cliente Premium:100:60000
API_KEY_CLIENT_2=sk-def456:Cliente Básico:50:60000
API_KEY_PARTNER=sk-xyz789:Parceiro:200:60000
```

**Campos:**
- `key`: A chave secreta (ex: `sk-abc123`)
- `name`: Nome descritivo (ex: `Cliente Premium`)
- `maxRequests`: Limite de requisições (opcional)
- `windowMs`: Janela de tempo em ms (opcional)

#### Usar API Key nas Requisições

**Header `x-api-key`:**
```bash
curl -H "x-api-key: sk-abc123" https://seu-site.com/api/chat
```

**Header `Authorization`:**
```bash
curl -H "Authorization: Bearer sk-abc123" https://seu-site.com/api/chat
```

### 3. Monitoramento e Alertas

#### Configurar Webhook para Alertas

```env
MONITORING_WEBHOOK_URL=https://seu-webhook.com/alerts
```

**Formato do Payload:**
```json
{
  "type": "error_rate",
  "timestamp": "2024-01-15T10:30:00.000Z",
  "data": {
    "errorRate": 0.15,
    "errors": 15,
    "requests": 100
  },
  "environment": "production"
}
```

#### Acessar Estatísticas

```bash
# Última hora (padrão)
GET /api/monitoring/stats

# Últimos 30 minutos
GET /api/monitoring/stats?window=1800000

# Com autenticação (se habilitada)
curl -H "x-api-key: sk-abc123" https://seu-site.com/api/monitoring/stats
```

## 📊 Exemplo de Configuração Completa

```env
# OpenAI
OPENAI_API_KEY=sk-...

# Rate Limiting Básico
RATE_LIMIT_MAX_REQUESTS=10
RATE_LIMIT_WINDOW_MS=60000

# Rate Limiting Distribuído (Upstash)
UPSTASH_REDIS_REST_URL=https://seu-redis.upstash.io
UPSTASH_REDIS_REST_TOKEN=seu-token

# Validação de Origem
ALLOWED_ORIGIN=seu-dominio.com
NEXT_PUBLIC_SITE_URL=https://seu-dominio.com

# Autenticação
API_AUTH_REQUIRED=true
API_KEY_CLIENT_1=sk-abc123:Cliente 1:100:60000
API_KEY_CLIENT_2=sk-def456:Cliente 2:50:60000

# Monitoramento
MONITORING_WEBHOOK_URL=https://seu-webhook.com/alerts
```

## 🧪 Testando a Configuração

### Teste 1: Rate Limiting

```bash
# Fazer 11 requisições rapidamente (deve bloquear na 11ª)
for i in {1..11}; do
  curl -X POST https://seu-site.com/api/chat \
    -H "Content-Type: application/json" \
    -d '{"message":"test"}'
done
```

### Teste 2: Autenticação

```bash
# Sem API key (deve falhar se API_AUTH_REQUIRED=true)
curl -X POST https://seu-site.com/api/chat \
  -H "Content-Type: application/json" \
  -d '{"message":"test"}'

# Com API key válida (deve funcionar)
curl -X POST https://seu-site.com/api/chat \
  -H "Content-Type: application/json" \
  -H "x-api-key: sk-abc123" \
  -d '{"message":"test"}'
```

### Teste 3: Monitoramento

```bash
# Ver estatísticas
curl https://seu-site.com/api/monitoring/stats
```

## 🔍 Troubleshooting

### Rate Limiting não funciona com Redis

1. Verifique se as variáveis de ambiente estão corretas
2. Teste a conexão Redis:
   ```bash
   redis-cli -u $REDIS_URL ping
   ```
3. Verifique os logs do servidor para erros

### API Keys não são reconhecidas

1. Verifique se `API_AUTH_REQUIRED=true`
2. Confirme o formato: `API_KEY_CLIENT_ID=key:name:max:window`
3. Verifique se o header está sendo enviado corretamente

### Monitoramento não registra métricas

1. Verifique os logs do servidor
2. Confirme que as requisições estão passando pela API
3. Verifique se há erros no console

## 📚 Próximos Passos

- [ ] Configurar alertas por email
- [ ] Integrar com dashboard (Grafana, Datadog, etc.)
- [ ] Implementar rotação de API keys
- [ ] Adicionar logs estruturados
- [ ] Configurar backup de métricas

