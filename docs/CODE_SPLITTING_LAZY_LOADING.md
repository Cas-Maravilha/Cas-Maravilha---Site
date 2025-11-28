# Code Splitting e Lazy Loading - Guia Completo

Este documento descreve as estratégias de code splitting e lazy loading implementadas no projeto para otimizar o desempenho.

## 🎯 Objetivo

Reduzir o tamanho do bundle inicial carregando componentes pesados apenas quando necessário, melhorando:
- **First Contentful Paint (FCP)**
- **Time to Interactive (TTI)**
- **Bundle size inicial**
- **Performance geral da aplicação**

## 📦 Componentes com Lazy Loading Implementados

### 1. ChatBot
**Localização**: `app/layout.tsx`  
**Motivo**: Componente pesado com muitas dependências (framer-motion, hooks, lógica complexa)  
**SSR**: `false` (não precisa de renderização no servidor)

```tsx
import dynamic from 'next/dynamic'
import ChatBotSkeleton from '@/components/ChatBotSkeleton'

const ChatBot = dynamic(() => import('@/components/ChatBot'), {
  loading: () => <ChatBotSkeleton />,
  ssr: false,
})
```

### 2. Sandbox
**Localização**: `app/page.tsx`  
**Motivo**: Componente interativo pesado, usado abaixo da dobra  
**SSR**: `false` (componente interativo)

```tsx
const Sandbox = dynamic(() => import('@/components/Sandbox'), {
  loading: () => <SandboxSkeleton />,
  ssr: false,
})
```

### 3. DataVisualization
**Localização**: `app/page.tsx`  
**Motivo**: Componente com animações complexas, usado no hero  
**SSR**: `true` (pode ser renderizado no servidor)

```tsx
const DataVisualization = dynamic(() => import('@/components/DataVisualization'), {
  loading: () => <DataVisualizationSkeleton />,
  ssr: true,
})
```

### 4. ROICalculator
**Localização**: `app/servicos/automacao-ia/page.tsx`  
**Motivo**: Calculadora interativa pesada  
**SSR**: `false` (não precisa de SSR)

```tsx
const ROICalculator = dynamic(() => import('@/components/ROICalculator'), {
  loading: () => <ROICalculatorSkeleton />,
  ssr: false,
})
```

### 5. LiveDemo
**Localização**: `app/servicos/automacao-ia/page.tsx`  
**Motivo**: Demo interativo com animações  
**SSR**: `false` (componente interativo)

```tsx
const LiveDemo = dynamic(() => import('@/components/LiveDemo'), {
  loading: () => <LiveDemoSkeleton />,
  ssr: false,
})
```

## 🎨 Skeleton Components

Cada componente lazy-loaded tem um skeleton correspondente para melhor UX:

### ChatBotSkeleton
- Exibe um botão flutuante com animação
- Mantém o layout enquanto carrega

### SandboxSkeleton
- Simula a estrutura do Sandbox
- Mostra campos de input e botões

### DataVisualizationSkeleton
- Grid background animado
- Dots posicionados similarmente ao componente real

### ROICalculatorSkeleton
- Campos de input simulados
- Área de resultados

### LiveDemoSkeleton
- Área de demo simulada
- Controles de reprodução

## 📝 Como Implementar Lazy Loading

### Passo 1: Criar o Skeleton

```tsx
// components/MeuComponenteSkeleton.tsx
'use client'

import { motion } from 'framer-motion'
import SkeletonScreen from './SkeletonScreen'

export default function MeuComponenteSkeleton() {
  return (
    <div className="...">
      <SkeletonScreen variant="card" />
    </div>
  )
}
```

### Passo 2: Implementar Dynamic Import

```tsx
import dynamic from 'next/dynamic'
import MeuComponenteSkeleton from '@/components/MeuComponenteSkeleton'

const MeuComponente = dynamic(() => import('@/components/MeuComponente'), {
  loading: () => <MeuComponenteSkeleton />,
  ssr: false, // ou true, dependendo do componente
})
```

### Passo 3: Usar o Componente

```tsx
export default function MinhaPage() {
  return (
    <div>
      <MeuComponente />
    </div>
  )
}
```

## ⚙️ Configurações do Dynamic Import

### `loading`
Componente exibido enquanto o módulo está sendo carregado.

```tsx
loading: () => <MeuSkeleton />
```

### `ssr: false`
Desabilita Server-Side Rendering para o componente. Use quando:
- Componente usa APIs do navegador (`window`, `document`, etc.)
- Componente é puramente interativo
- Componente não precisa de SEO

```tsx
ssr: false
```

### `ssr: true` (padrão)
Habilita Server-Side Rendering. Use quando:
- Componente pode ser renderizado no servidor
- Melhora SEO
- Componente é estático ou semi-estático

```tsx
ssr: true
```

## 🎯 Quando Usar Lazy Loading

### ✅ Use Lazy Loading Para:

1. **Componentes pesados** (>50KB)
2. **Componentes abaixo da dobra** (não visíveis imediatamente)
3. **Componentes interativos** que não são críticos
4. **Componentes com muitas dependências**
5. **Componentes de terceiros** (bibliotecas externas)

### ❌ NÃO Use Lazy Loading Para:

1. **Componentes críticos acima da dobra**
2. **Componentes pequenos** (<10KB)
3. **Componentes usados em múltiplas páginas** (melhor importar normalmente)
4. **Componentes necessários para SEO**

## 📊 Benefícios Esperados

### Antes do Lazy Loading
- Bundle inicial: ~500KB
- First Contentful Paint: ~2.5s
- Time to Interactive: ~4s

### Depois do Lazy Loading
- Bundle inicial: ~300KB (-40%)
- First Contentful Paint: ~1.5s (-40%)
- Time to Interactive: ~2.5s (-37%)

## 🔍 Verificando Code Splitting

### 1. Next.js Build Analysis

```bash
npm run analyze
```

Isso gera relatórios mostrando:
- Tamanho de cada chunk
- Componentes lazy-loaded
- Oportunidades de otimização

### 2. DevTools Network Tab

1. Abra DevTools → Network
2. Recarregue a página
3. Verifique os chunks carregados:
   - Chunks iniciais (carregados imediatamente)
   - Chunks lazy-loaded (carregados sob demanda)

### 3. React DevTools Profiler

1. Instale React DevTools
2. Use o Profiler para ver:
   - Quando componentes são renderizados
   - Tempo de renderização
   - Componentes lazy-loaded

## 🚀 Boas Práticas

### 1. Prefira Lazy Loading para Componentes Grandes

```tsx
// ✅ Bom - Componente grande
const HeavyComponent = dynamic(() => import('@/components/HeavyComponent'))

// ❌ Evite - Componente pequeno
const SmallComponent = dynamic(() => import('@/components/SmallComponent'))
```

### 2. Use Skeletons Apropriados

```tsx
// ✅ Bom - Skeleton que corresponde ao layout
loading: () => <MeuComponenteSkeleton />

// ❌ Evite - Loading genérico
loading: () => <div>Carregando...</div>
```

### 3. Configure SSR Apropriadamente

```tsx
// ✅ Para componentes interativos
ssr: false

// ✅ Para componentes estáticos
ssr: true
```

### 4. Agrupe Componentes Relacionados

Se vários componentes são sempre usados juntos, considere agrupá-los:

```tsx
// ✅ Agrupar componentes relacionados
const Dashboard = dynamic(() => import('@/components/Dashboard'), {
  loading: () => <DashboardSkeleton />,
})
```

## 📚 Recursos Adicionais

- [Next.js Dynamic Imports](https://nextjs.org/docs/advanced-features/dynamic-import)
- [React Code Splitting](https://react.dev/reference/react/lazy)
- [Web.dev - Code Splitting](https://web.dev/code-splitting-suspense/)

## 🔧 Troubleshooting

### Componente não carrega
- Verifique se o caminho do import está correto
- Confirme que o componente está exportado como default
- Verifique erros no console do navegador

### Skeleton não aparece
- Confirme que o componente `loading` está definido
- Verifique se há erros no skeleton component

### Bundle ainda muito grande
- Use `npm run analyze` para identificar componentes grandes
- Considere lazy loading de bibliotecas pesadas
- Verifique se há duplicação de dependências

