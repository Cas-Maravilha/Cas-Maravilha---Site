# 🔧 Como Configurar o Arquivo .env.local

## 📋 Passo a Passo

### 1. Criar o arquivo `.env.local`

Crie um arquivo chamado `.env.local` na raiz do projeto (mesmo nível do `package.json`).

### 2. Adicionar as configurações

Copie e cole o conteúdo abaixo no arquivo `.env.local` e preencha com seus valores:

```env
# ============================================
# OBRIGATÓRIO - OpenAI API Key
# ============================================
OPENAI_API_KEY=sk-sua-chave-openai-aqui

# ============================================
# RATE LIMITING BÁSICO (Opcional)
# ============================================
RATE_LIMIT_MAX_REQUESTS=10
RATE_LIMIT_WINDOW_MS=60000

# ============================================
# RATE LIMITING DISTRIBUÍDO (Opcional)
# ============================================
# Escolha UMA das opções abaixo:

# OPÇÃO 1: Upstash (Recomendado para Serverless/Vercel)
# Crie uma conta em https://upstash.com/
UPSTASH_REDIS_REST_URL=https://seu-redis.upstash.io
UPSTASH_REDIS_REST_TOKEN=seu-token-upstash

# OPÇÃO 2: Redis Tradicional
# Descomente se usar Redis local ou em nuvem:
# REDIS_URL=redis://localhost:6379

# ============================================
# VALIDAÇÃO DE ORIGEM (Opcional)
# ============================================
# ALLOWED_ORIGIN=seu-dominio.com
# NEXT_PUBLIC_SITE_URL=https://seu-dominio.com

# ============================================
# AUTENTICAÇÃO COM API KEYS (Opcional)
# ============================================
API_AUTH_REQUIRED=false

# Configurar API Keys por cliente (se API_AUTH_REQUIRED=true)
# Formato: API_KEY_<CLIENT_ID>=<key>:<name>:<maxRequests>:<windowMs>
# API_KEY_CLIENT_1=sk-abc123:Cliente Premium:100:60000

# ============================================
# MONITORAMENTO E ALERTAS (Opcional)
# ============================================
# MONITORING_WEBHOOK_URL=https://seu-webhook.com/alerts

# ============================================
# API DE CÂMBIO - TAXAS EM TEMPO REAL (Opcional)
# ============================================
# Configure uma das APIs abaixo para taxas de câmbio em tempo real
# Se não configurar, serão usadas taxas padrão (aproximadas)

# OPÇÃO 1: ExchangeRate-API.com (Recomendado - Plano Gratuito: 1500 req/mês)
# Crie conta em: https://www.exchangerate-api.com/
# EXCHANGE_RATE_API_KEY=sua-chave-aqui

# OPÇÃO 2: Fixer.io (Alternativa)
# Crie conta em: https://fixer.io/
# EXCHANGE_API_KEY=sua-chave-aqui

# OPÇÃO 3: CurrencyAPI.net (Alternativa)
# Crie conta em: https://currencyapi.net/
# CURRENCY_API_KEY=sua-chave-aqui

# ============================================
# SENTRY - ERROR TRACKING (Opcional)
# ============================================
# Para rastreamento de erros em produção
# 1. Crie uma conta em https://sentry.io/
# 2. Crie um novo projeto (Next.js)
# 3. Copie o DSN do projeto
# 4. Adicione abaixo:
# NEXT_PUBLIC_SENTRY_DSN=https://seu-dsn@sentry.io/seu-project-id

# Variáveis adicionais do Sentry (opcionais):
# SENTRY_ORG=seu-org
# SENTRY_PROJECT=seu-project

# ============================================
# ANALYTICS - GOOGLE ANALYTICS E FACEBOOK PIXEL (Opcional)
# ============================================
# Google Analytics
# 1. Crie uma propriedade em https://analytics.google.com/
# 2. Obtenha o Measurement ID (formato: G-XXXXXXXXXX)
# 3. Adicione abaixo:
# NEXT_PUBLIC_GA_MEASUREMENT_ID=G-XXXXXXXXXX

# Facebook Pixel
# 1. Crie um Pixel em https://business.facebook.com/events_manager
# 2. Obtenha o Pixel ID (número)
# 3. Adicione abaixo:
# NEXT_PUBLIC_FB_PIXEL_ID=1234567890123456
```

## ✅ Configuração Mínima

Se você só quer começar rapidamente, adicione apenas:

```env
OPENAI_API_KEY=sk-sua-chave-openai-aqui
```

O sistema funcionará com fallback em memória para rate limiting.

## 🚀 Configuração Completa (Upstash)

Para usar rate limiting distribuído com Upstash:

1. Crie uma conta em [Upstash](https://upstash.com/)
2. Crie um banco Redis
3. Copie a URL e Token
4. Adicione no `.env.local`:

```env
OPENAI_API_KEY=sk-sua-chave-openai-aqui
UPSTASH_REDIS_REST_URL=https://seu-redis.upstash.io
UPSTASH_REDIS_REST_TOKEN=seu-token-aqui
```

## ⚠️ Importante

- ✅ O arquivo `.env.local` está no `.gitignore` e **NÃO será versionado**
- ✅ **NUNCA** commite este arquivo no Git
- ✅ Use apenas variáveis **SEM** o prefixo `NEXT_PUBLIC_` para chaves sensíveis
- ✅ Reinicie o servidor após alterar variáveis de ambiente

## 🔍 Verificar se está funcionando

Após configurar, inicie o servidor:

```bash
npm run dev
```

Nos logs, você verá:
- `✅ Rate limiting distribuído (Upstash) inicializado` - Se Upstash estiver configurado
- `✅ Rate limiting distribuído (Redis) inicializado` - Se Redis estiver configurado
- Nenhuma mensagem - Usando fallback em memória (funciona normalmente)

## 📚 Mais Informações

- Veja `docs/ADVANCED_SECURITY_SETUP.md` para configuração detalhada
- Veja `docs/SECURITY.md` para informações completas de segurança

