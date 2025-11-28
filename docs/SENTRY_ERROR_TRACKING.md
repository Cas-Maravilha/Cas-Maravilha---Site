# 🐛 Sentry - Error Tracking

## 📋 Visão Geral

O Sentry está configurado para rastrear e monitorar erros em tempo real no seu aplicativo Next.js. Ele captura automaticamente:

- Erros JavaScript no cliente
- Erros no servidor (API routes, Server Components)
- Erros em Edge Functions
- Erros capturados pelo ErrorBoundary
- Performance monitoring (traces)
- Session Replay (gravação de sessões)

## 🚀 Configuração

### 1. Criar Conta no Sentry

1. Acesse [https://sentry.io/](https://sentry.io/)
2. Crie uma conta gratuita
3. Crie uma nova organização (se necessário)
4. Crie um novo projeto:
   - Escolha **Next.js** como plataforma
   - Escolha um nome para o projeto

### 2. Obter o DSN

Após criar o projeto, você receberá um **DSN** (Data Source Name) no formato:
```
https://xxxxx@xxxxx.ingest.sentry.io/xxxxx
```

### 3. Configurar Variáveis de Ambiente

Adicione no arquivo `.env.local`:

```env
# Sentry DSN (obrigatório para error tracking)
NEXT_PUBLIC_SENTRY_DSN=https://seu-dsn@sentry.io/seu-project-id

# Opcional: Para upload de source maps durante o build
SENTRY_ORG=seu-org
SENTRY_PROJECT=seu-project
```

### 4. Reiniciar o Servidor

Após adicionar as variáveis, reinicie o servidor:

```bash
npm run dev
```

## 📁 Arquivos de Configuração

O Sentry está configurado através de três arquivos:

### `sentry.client.config.ts`
Configuração para o lado do cliente (browser):
- Browser Tracing
- Session Replay
- Captura de erros no frontend

### `sentry.server.config.ts`
Configuração para o servidor:
- Erros em API routes
- Erros em Server Components
- Performance monitoring do servidor

### `sentry.edge.config.ts`
Configuração para Edge Functions:
- Erros em Edge Runtime
- Middleware errors

## 🔧 Configurações Atuais

```typescript
// Traces Sample Rate: 10% das transações são rastreadas
tracesSampleRate: 0.1

// Environment: Usa NODE_ENV (development/production)
environment: process.env.NODE_ENV

// Integrations:
- BrowserTracing: Rastreamento de performance
- Replay: Gravação de sessões para debug
```

## 🎯 Como Funciona

### Captura Automática

O Sentry captura automaticamente:

1. **Erros não tratados**: Qualquer erro JavaScript não capturado
2. **Erros do ErrorBoundary**: Erros React capturados pelo componente ErrorBoundary
3. **Erros de API**: Erros em rotas `/api/*`
4. **Erros de build**: Erros durante o build do Next.js

### Integração com ErrorBoundary

O `ErrorBoundary` está configurado para enviar erros automaticamente para o Sentry:

```typescript
// components/ErrorBoundary.tsx
componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
  // Envia automaticamente para Sentry
  if (window.Sentry) {
    window.Sentry.captureException(error, { 
      contexts: { react: errorInfo } 
    })
  }
}
```

## 📊 Visualizar Erros

1. Acesse o dashboard do Sentry: [https://sentry.io/](https://sentry.io/)
2. Selecione seu projeto
3. Veja os erros em tempo real na aba **Issues**
4. Clique em um erro para ver:
   - Stack trace completo
   - Contexto do erro
   - Informações do usuário
   - Session Replay (se habilitado)
   - Performance data

## 🔍 Testar o Sentry

### Teste Manual

1. Acesse a página de teste: `/test-error`
2. Clique no botão "Gerar Erro"
3. Verifique no dashboard do Sentry se o erro foi capturado

### Teste Programático

```typescript
// Em qualquer componente ou API route
import * as Sentry from '@sentry/nextjs';

// Capturar exceção
try {
  // código que pode falhar
} catch (error) {
  Sentry.captureException(error);
}

// Capturar mensagem
Sentry.captureMessage('Algo importante aconteceu', 'info');

// Adicionar contexto
Sentry.setUser({ id: '123', email: 'user@example.com' });
Sentry.setTag('feature', 'checkout');
Sentry.setContext('checkout', { cartValue: 100 });
```

## ⚙️ Personalização

### Ajustar Sample Rate

Para rastrear mais ou menos transações, ajuste em `sentry.client.config.ts`:

```typescript
// Rastrear 100% das transações (cuidado: pode ser caro)
tracesSampleRate: 1.0

// Rastrear apenas 1% (economiza quota)
tracesSampleRate: 0.01
```

### Filtrar Erros

Para ignorar certos erros:

```typescript
Sentry.init({
  // ... outras configurações
  beforeSend(event, hint) {
    // Ignorar erros específicos
    if (event.exception) {
      const error = hint.originalException;
      if (error?.message?.includes('ResizeObserver')) {
        return null; // Não enviar este erro
      }
    }
    return event;
  },
});
```

### Adicionar Mais Integrations

```typescript
import * as Sentry from '@sentry/nextjs';

Sentry.init({
  // ... outras configurações
  integrations: [
    new Sentry.BrowserTracing(),
    new Sentry.Replay(),
    new Sentry.HttpClient(), // Rastrear requisições HTTP
    new Sentry.Feedback(), // Widget de feedback
  ],
});
```

## 🚨 Alertas

Configure alertas no dashboard do Sentry para receber notificações quando:

- Novos erros são detectados
- Taxa de erro aumenta
- Erros críticos ocorrem
- Performance degrada

## 📈 Performance Monitoring

O Sentry também monitora performance:

- **Time to First Byte (TTFB)**
- **First Contentful Paint (FCP)**
- **Largest Contentful Paint (LCP)**
- **Cumulative Layout Shift (CLS)**
- **First Input Delay (FID)**

Acesse a aba **Performance** no dashboard para ver métricas detalhadas.

## 🔒 Privacidade

O Sentry pode capturar dados sensíveis. Configure filtros:

```typescript
Sentry.init({
  // ... outras configurações
  beforeSend(event) {
    // Remover dados sensíveis
    if (event.request) {
      delete event.request.cookies;
      delete event.request.headers?.authorization;
    }
    return event;
  },
});
```

## 📚 Recursos Adicionais

- [Documentação do Sentry para Next.js](https://docs.sentry.io/platforms/javascript/guides/nextjs/)
- [Sentry Dashboard](https://sentry.io/)
- [Guia de Performance Monitoring](https://docs.sentry.io/product/performance/)

## ⚠️ Importante

- ✅ O Sentry só funciona em **produção** ou quando `NEXT_PUBLIC_SENTRY_DSN` está configurado
- ✅ Em desenvolvimento, erros são apenas logados no console
- ✅ O `tracesSampleRate` de 0.1 (10%) é um bom equilíbrio entre dados e custo
- ✅ Session Replay pode consumir bastante quota - use com moderação
- ✅ Nunca commite o DSN no Git - use apenas variáveis de ambiente

