# 🔒 Type Safety Aprimorado

Este documento descreve o sistema de tipos TypeScript implementado no projeto CASMARAVILHA para garantir type safety em toda a aplicação.

## 📋 Índice

1. [Visão Geral](#visão-geral)
2. [Tipos de Serviços](#tipos-de-serviços)
3. [Tipos de API](#tipos-de-api)
4. [Uso](#uso)
5. [Type Guards](#type-guards)
6. [Helpers](#helpers)
7. [Boas Práticas](#boas-práticas)

---

## 🎯 Visão Geral

O sistema de tipos foi criado para:

- ✅ **Type Safety**: Prevenir erros em tempo de compilação
- ✅ **Autocomplete**: Melhor experiência de desenvolvimento
- ✅ **Documentação**: Tipos servem como documentação viva
- ✅ **Refatoração Segura**: Mudanças são detectadas automaticamente
- ✅ **Consistência**: Tipos padronizados em toda aplicação

---

## 📦 Tipos de Serviços

### Localização

```
types/
  ├── services.ts    # Tipos relacionados a serviços
  ├── api.ts         # Tipos relacionados a APIs
  └── index.ts       # Barrel export
```

### ServiceCategory

Tipo union para categorias de serviços:

```typescript
export type ServiceCategory =
  | 'automacao-ia'
  | 'agentes-ia'
  | 'marketing-digital'
  | 'solucoes-personalizadas'
```

### Service

Interface principal de um serviço:

```typescript
export interface Service {
  id: string
  category: ServiceCategory
  title: string
  description: string
  features: string[]
  icon: LucideIcon
  price?: ServicePrice
  href?: string
  color?: string
}
```

### ServicePrice

Estrutura de preço:

```typescript
export interface ServicePrice {
  min: number
  max: number
  currency: 'AOA' | 'USD'
}
```

### ServiceDisplay

Para exibição em cards/pillars:

```typescript
export interface ServiceDisplay {
  icon: LucideIcon
  title: string
  description: string
  href: string
  color: string
}
```

---

## 🌐 Tipos de API

### APIResponse

Tipo genérico para respostas de API usando discriminated union:

```typescript
export type APIResponse<T> =
  | { success: true; data: T }
  | { success: false; error: string; code?: string }
```

**Vantagens**:
- TypeScript força verificação de `success` antes de acessar `data`
- Impossível acessar `data` quando `success` é `false`
- Autocomplete funciona corretamente

### ChatRequest e ChatResponse

Tipos específicos para API de chat:

```typescript
export interface ChatRequest {
  message: string
  leadData?: {
    name?: string
    email?: string
    company?: string
    need?: string
    budget?: string
    priority?: 'high' | 'medium' | 'low'
    score?: number
  }
  conversationHistory?: Array<{
    id: string
    type: 'bot' | 'user'
    text: string
    timestamp: Date | string
  }>
}

export interface ChatResponse {
  response: string
  fallback?: boolean
  error?: string
}
```

### APIErrorCode

Enum para códigos de erro padronizados:

```typescript
export enum APIErrorCode {
  VALIDATION_ERROR = 'VALIDATION_ERROR',
  UNAUTHORIZED = 'UNAUTHORIZED',
  FORBIDDEN = 'FORBIDDEN',
  NOT_FOUND = 'NOT_FOUND',
  RATE_LIMIT_EXCEEDED = 'RATE_LIMIT_EXCEEDED',
  INTERNAL_ERROR = 'INTERNAL_ERROR',
  SERVICE_UNAVAILABLE = 'SERVICE_UNAVAILABLE',
}
```

---

## 💻 Uso

### Importação

```typescript
// Importação individual
import { Service, ServiceCategory } from '@/types/services'
import { APIResponse, createSuccessResponse } from '@/types/api'

// Importação via barrel export
import { Service, APIResponse } from '@/types'
```

### Exemplo: Criar um Serviço

```typescript
import { Service } from '@/types/services'
import { Zap } from 'lucide-react'

const automacaoService: Service = {
  id: 'automacao-ia',
  category: 'automacao-ia',
  title: 'Automação de Processos com IA',
  description: 'RPA, workflows inteligentes...',
  features: ['RPA', 'Workflows', 'Integração'],
  icon: Zap,
  price: {
    min: 50000,
    max: 500000,
    currency: 'AOA',
  },
  href: '/servicos/automacao-ia',
  color: 'from-primary-600 to-secondary-500',
}
```

### Exemplo: Usar APIResponse

```typescript
import { APIResponse, isSuccessResponse } from '@/types/api'

async function fetchService(id: string): Promise<APIResponse<Service>> {
  try {
    const response = await fetch(`/api/services/${id}`)
    const data = await response.json()
    
    if (response.ok) {
      return { success: true, data }
    } else {
      return { success: false, error: data.error }
    }
  } catch (error) {
    return { success: false, error: 'Erro ao buscar serviço' }
  }
}

// Uso
const result = await fetchService('automacao-ia')

if (isSuccessResponse(result)) {
  // TypeScript sabe que result.data existe aqui
  console.log(result.data.title)
} else {
  // TypeScript sabe que result.error existe aqui
  console.error(result.error)
}
```

### Exemplo: Componente com Tipos

```typescript
import { ServiceDisplay } from '@/types/services'

interface ServiceCardProps {
  service: ServiceDisplay
}

export default function ServiceCard({ service }: ServiceCardProps) {
  const Icon = service.icon
  
  return (
    <div>
      <Icon />
      <h3>{service.title}</h3>
      <p>{service.description}</p>
    </div>
  )
}
```

---

## 🛡️ Type Guards

### isService

Verifica se um objeto é um Service válido:

```typescript
import { isService } from '@/types/services'

const data = await fetch('/api/service')
const service = await data.json()

if (isService(service)) {
  // TypeScript sabe que service é do tipo Service
  console.log(service.category)
}
```

### isValidServiceCategory

Verifica se uma string é uma categoria válida:

```typescript
import { isValidServiceCategory } from '@/types/services'

function getService(category: string) {
  if (isValidServiceCategory(category)) {
    // TypeScript sabe que category é ServiceCategory
    return SERVICE_ROUTES[category]
  }
}
```

### isSuccessResponse / isErrorResponse

Verifica o tipo de resposta da API:

```typescript
import { isSuccessResponse, isErrorResponse } from '@/types/api'

const response: APIResponse<Service> = await fetchService('id')

if (isSuccessResponse(response)) {
  // response.data está disponível
  console.log(response.data)
}

if (isErrorResponse(response)) {
  // response.error está disponível
  console.error(response.error)
}
```

---

## 🛠️ Helpers

### createSuccessResponse

Cria uma resposta de sucesso tipada:

```typescript
import { createSuccessResponse } from '@/types/api'

const service: Service = { /* ... */ }
const response = createSuccessResponse(service)
// response: { success: true; data: Service }
```

### createErrorResponse

Cria uma resposta de erro tipada:

```typescript
import { createErrorResponse, APIErrorCode } from '@/types/api'

const response = createErrorResponse(
  'Serviço não encontrado',
  APIErrorCode.NOT_FOUND
)
// response: { success: false; error: string; code: string }
```

### extractData

Extrai dados de uma resposta com tratamento de erro:

```typescript
import { extractData } from '@/types/api'

const response = await fetchService('id')
const service = extractData(response, (error) => {
  console.error('Erro:', error)
})

// service é Service | null
if (service) {
  console.log(service.title)
}
```

### getServiceRoute

Obtém a rota de um serviço pela categoria:

```typescript
import { getServiceRoute } from '@/types/services'

const route = getServiceRoute('automacao-ia')
// route: '/servicos/automacao-ia'
```

---

## ✅ Boas Práticas

### 1. Sempre Use Tipos

```typescript
// ❌ Evite
function getService(id) {
  return services.find(s => s.id === id)
}

// ✅ Prefira
function getService(id: string): Service | undefined {
  return services.find(s => s.id === id)
}
```

### 2. Use Type Guards

```typescript
// ❌ Evite
if (data.category) {
  // TypeScript não sabe o tipo
}

// ✅ Prefira
if (isService(data)) {
  // TypeScript sabe que data é Service
}
```

### 3. Use Discriminated Unions

```typescript
// ✅ APIResponse usa discriminated union
if (response.success) {
  // TypeScript sabe que response.data existe
} else {
  // TypeScript sabe que response.error existe
}
```

### 4. Evite `any`

```typescript
// ❌ Evite
function process(data: any) {
  return data.value
}

// ✅ Prefira
function process(data: { value: string }) {
  return data.value
}
```

### 5. Use Const Assertions

```typescript
// ✅ Para arrays/objetos que não mudam
const categories = ['automacao-ia', 'agentes-ia'] as const
type Category = typeof categories[number]
```

---

## 📚 Recursos

- [TypeScript Handbook](https://www.typescriptlang.org/docs/handbook/intro.html)
- [Type Guards](https://www.typescriptlang.org/docs/handbook/2/narrowing.html#using-type-predicates)
- [Discriminated Unions](https://www.typescriptlang.org/docs/handbook/2/narrowing.html#discriminated-unions)

---

**Última atualização**: Implementação inicial de type safety aprimorado

