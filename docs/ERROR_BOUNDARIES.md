# 🛡️ Error Boundaries - Tratamento de Erros

Este documento descreve a implementação de Error Boundaries no projeto CASMARAVILHA para capturar e tratar erros de forma elegante.

## 📋 Índice

1. [Visão Geral](#visão-geral)
2. [Implementação](#implementação)
3. [Uso](#uso)
4. [Integração com Monitoramento](#integração-com-monitoramento)
5. [Boas Práticas](#boas-práticas)
6. [Exemplos](#exemplos)

---

## 🎯 Visão Geral

Error Boundaries são componentes React que capturam erros JavaScript em qualquer lugar na árvore de componentes filhos, registram esses erros e exibem uma UI de fallback em vez de quebrar toda a aplicação.

### O que Error Boundaries Capturam

- ✅ Erros durante renderização
- ✅ Erros em construtores de componentes
- ✅ Erros em lifecycle methods
- ✅ Erros em event handlers (com tratamento adicional)

### O que Error Boundaries NÃO Capturam

- ❌ Erros em event handlers (precisam try/catch)
- ❌ Erros em código assíncrono (setTimeout, promises)
- ❌ Erros durante server-side rendering
- ❌ Erros lançados no próprio Error Boundary

---

## 🏗️ Implementação

### Componente Principal

**Localização**: `components/ErrorBoundary.tsx`

```typescript
export class ErrorBoundary extends React.Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  // Captura erros e atualiza estado
  static getDerivedStateFromError(error: Error)
  
  // Loga erro e pode enviar para monitoramento
  componentDidCatch(error: Error, errorInfo: React.ErrorInfo)
  
  // Renderiza fallback ou children
  render()
}
```

### Características

- ✅ **Fallback UI Bonito**: Interface amigável e acessível
- ✅ **Detalhes em Desenvolvimento**: Stack trace visível apenas em dev
- ✅ **Ações de Recuperação**: Botões para tentar novamente ou navegar
- ✅ **Callback Personalizado**: Suporte a `onError` para monitoramento
- ✅ **Fallback Customizado**: Aceita `fallback` prop para UI personalizada

---

## 💻 Uso

### Uso Básico (Layout Principal)

O ErrorBoundary já está integrado no `app/layout.tsx`:

```tsx
<ErrorBoundary
  onError={(error, errorInfo) => {
    // Lógica de monitoramento
  }}
>
  <MotionProvider>
    <Header />
    <main>{children}</main>
    <Footer />
  </MotionProvider>
</ErrorBoundary>
```

### Uso em Componentes Específicos

Para proteger componentes críticos individualmente:

```tsx
import ErrorBoundary from '@/components/ErrorBoundary'
import ErrorFallback from '@/components/ErrorFallback'

function MyComponent() {
  return (
    <ErrorBoundary
      fallback={<ErrorFallback error={error} resetError={resetError} />}
      onError={(error, errorInfo) => {
        // Log específico para este componente
        console.error('Erro em MyComponent:', error)
      }}
    >
      <ComponenteQuePodeFalhar />
    </ErrorBoundary>
  )
}
```

### Uso com Fallback Customizado

```tsx
<ErrorBoundary
  fallback={
    <div className="p-4 bg-red-50 rounded-lg">
      <h2>Erro ao carregar componente</h2>
      <button onClick={() => window.location.reload()}>
        Recarregar página
      </button>
    </div>
  }
>
  <ComponenteCritico />
</ErrorBoundary>
```

---

## 📊 Integração com Monitoramento

### Sentry (Exemplo)

```typescript
// No ErrorBoundary ou no onError callback
if (typeof window !== 'undefined' && window.Sentry) {
  window.Sentry.captureException(error, {
    contexts: {
      react: {
        componentStack: errorInfo.componentStack,
      },
    },
    tags: {
      errorBoundary: true,
    },
  })
}
```

### LogRocket (Exemplo)

```typescript
if (typeof window !== 'undefined' && window.LogRocket) {
  window.LogRocket.captureException(error, {
    tags: {
      errorBoundary: true,
    },
    extra: {
      componentStack: errorInfo.componentStack,
    },
  })
}
```

### API Customizada

```typescript
const reportError = async (error: Error, errorInfo: React.ErrorInfo) => {
  try {
    await fetch('/api/errors', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        message: error.message,
        stack: error.stack,
        componentStack: errorInfo.componentStack,
        timestamp: new Date().toISOString(),
        userAgent: navigator.userAgent,
        url: window.location.href,
      }),
    })
  } catch (reportError) {
    console.error('Erro ao reportar erro:', reportError)
  }
}
```

---

## ✅ Boas Práticas

### 1. Estratégia de Camadas

Use múltiplos Error Boundaries em diferentes níveis:

```tsx
// Nível 1: Aplicação inteira (já implementado)
<ErrorBoundary>
  <App />
</ErrorBoundary>

// Nível 2: Seções críticas
<ErrorBoundary>
  <Dashboard />
</ErrorBoundary>

// Nível 3: Componentes individuais
<ErrorBoundary>
  <ChartComponent />
</ErrorBoundary>
```

### 2. Tratamento de Erros Assíncronos

Error Boundaries não capturam erros em código assíncrono. Use try/catch:

```typescript
// ❌ NÃO será capturado pelo Error Boundary
useEffect(() => {
  fetchData().then(data => {
    setData(data)
  })
}, [])

// ✅ Será capturado
useEffect(() => {
  fetchData()
    .then(data => setData(data))
    .catch(error => {
      // Tratar erro ou lançar para Error Boundary
      throw error
    })
}, [])

// ✅ Melhor abordagem
useEffect(() => {
  const loadData = async () => {
    try {
      const data = await fetchData()
      setData(data)
    } catch (error) {
      // Tratar erro localmente ou usar estado de erro
      setError(error)
    }
  }
  loadData()
}, [])
```

### 3. Event Handlers

Erros em event handlers precisam de try/catch:

```typescript
// ❌ NÃO será capturado
const handleClick = () => {
  throw new Error('Erro no click')
}

// ✅ Será capturado
const handleClick = () => {
  try {
    // código que pode falhar
  } catch (error) {
    // Tratar ou re-lançar
    throw error
  }
}
```

### 4. Recuperação de Estado

Permita que usuários recuperem de erros:

```typescript
const handleReset = () => {
  // Resetar estado do componente
  setState(initialState)
  
  // Ou recarregar dados
  refetchData()
  
  // Ou resetar Error Boundary
  resetErrorBoundary()
}
```

---

## 📝 Exemplos

### Exemplo 1: Proteger Componente de Dados

```tsx
'use client'

import ErrorBoundary from '@/components/ErrorBoundary'
import ErrorFallback from '@/components/ErrorFallback'

export default function DataComponent() {
  return (
    <ErrorBoundary
      fallback={<ErrorFallback />}
      onError={(error) => {
        // Enviar para analytics
        analytics.track('DataComponent Error', { error: error.message })
      }}
    >
      <DataFetcher />
    </ErrorBoundary>
  )
}
```

### Exemplo 2: Proteger Formulário

```tsx
'use client'

import ErrorBoundary from '@/components/ErrorBoundary'

export default function FormPage() {
  return (
    <ErrorBoundary
      fallback={
        <div className="p-8 text-center">
          <h2>Erro ao carregar formulário</h2>
          <button onClick={() => window.location.reload()}>
            Recarregar
          </button>
        </div>
      }
    >
      <MultiStepForm />
    </ErrorBoundary>
  )
}
```

### Exemplo 3: Proteger ChatBot

```tsx
// No layout.tsx
<ErrorBoundary
  fallback={
    <div className="fixed bottom-6 right-6">
      <div className="bg-white rounded-lg shadow-lg p-4">
        <p>Chat temporariamente indisponível</p>
      </div>
    </div>
  }
>
  <ChatBot />
</ErrorBoundary>
```

---

## 🧪 Testando Error Boundaries

### Teste Manual

1. **Criar componente que lança erro**:

```tsx
function BuggyComponent() {
  throw new Error('Erro de teste')
  return <div>Nunca será renderizado</div>
}
```

2. **Usar em página de teste**:

```tsx
// app/test-error/page.tsx
export default function TestErrorPage() {
  return (
    <ErrorBoundary>
      <BuggyComponent />
    </ErrorBoundary>
  )
}
```

3. **Acessar `/test-error`** e verificar se o fallback aparece

### Teste Automatizado

```typescript
import { render, screen } from '@testing-library/react'
import ErrorBoundary from '@/components/ErrorBoundary'

const ThrowError = () => {
  throw new Error('Test error')
}

test('ErrorBoundary captura erro e mostra fallback', () => {
  render(
    <ErrorBoundary>
      <ThrowError />
    </ErrorBoundary>
  )
  
  expect(screen.getByText(/algo deu errado/i)).toBeInTheDocument()
})
```

---

## 🔧 Configuração Avançada

### Desabilitar em Desenvolvimento

```typescript
const isDevelopment = process.env.NODE_ENV === 'development'

if (isDevelopment) {
  // Em desenvolvimento, deixar erro aparecer no console
  // para facilitar debug
} else {
  // Em produção, usar Error Boundary
}
```

### Diferentes Fallbacks por Tipo de Erro

```typescript
componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
  if (error instanceof NetworkError) {
    this.setState({ errorType: 'network' })
  } else if (error instanceof ValidationError) {
    this.setState({ errorType: 'validation' })
  } else {
    this.setState({ errorType: 'unknown' })
  }
}

render() {
  if (this.state.hasError) {
    switch (this.state.errorType) {
      case 'network':
        return <NetworkErrorFallback />
      case 'validation':
        return <ValidationErrorFallback />
      default:
        return <DefaultErrorFallback />
    }
  }
  return this.props.children
}
```

---

## 📚 Recursos

- [React Error Boundaries](https://react.dev/reference/react/Component#catching-rendering-errors-with-an-error-boundary)
- [Error Boundary Best Practices](https://kentcdodds.com/blog/use-react-error-boundary)
- [Sentry React Integration](https://docs.sentry.io/platforms/javascript/guides/react/)

---

**Última atualização**: Implementação inicial de Error Boundaries

