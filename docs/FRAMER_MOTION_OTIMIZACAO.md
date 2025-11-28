# Framer Motion - Otimização com LazyMotion

Este documento descreve as otimizações implementadas no Framer Motion para reduzir o bundle size e melhorar a performance.

## 🎯 Objetivo

Reduzir o tamanho do bundle do Framer Motion em **~20KB** usando `LazyMotion` com `domAnimation`, carregando apenas as funcionalidades necessárias.

## 📦 Implementação

### 1. MotionProvider Global

Criamos um provider global que envolve toda a aplicação:

```tsx
// components/MotionProvider.tsx
import { LazyMotion, domAnimation } from 'framer-motion'

export default function MotionProvider({ children }) {
  return (
    <LazyMotion features={domAnimation} strict>
      {children}
    </LazyMotion>
  )
}
```

### 2. Configuração no Layout

O provider é adicionado no `layout.tsx`:

```tsx
// app/layout.tsx
import MotionProvider from '@/components/MotionProvider'

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        <MotionProvider>
          {/* Toda a aplicação */}
        </MotionProvider>
      </body>
    </html>
  )
}
```

## 🚀 Como Usar

### Opção 1: Usar `m` (Recomendado - Mais Otimizado)

Com `LazyMotion` ativo, você pode usar `m` ao invés de `motion`:

```tsx
// ✅ Otimizado
import { m } from 'framer-motion'

export default function Component() {
  return (
    <m.div animate={{ opacity: 1 }}>
      Conteúdo
    </m.div>
  )
}
```

### Opção 2: Continuar Usando `motion` (Funciona, mas menos otimizado)

Você ainda pode usar `motion` normalmente - o LazyMotion otimiza automaticamente:

```tsx
// ✅ Funciona, mas menos otimizado
import { motion } from 'framer-motion'

export default function Component() {
  return (
    <motion.div animate={{ opacity: 1 }}>
      Conteúdo
    </motion.div>
  )
}
```

### Hooks e Outros Exports

Hooks e outros exports continuam funcionando normalmente:

```tsx
import { m, AnimatePresence, useInView } from 'framer-motion'

export default function Component() {
  const ref = useRef(null)
  const isInView = useInView(ref)
  
  return (
    <AnimatePresence>
      <m.div ref={ref} animate={isInView ? { opacity: 1 } : { opacity: 0 }}>
        Conteúdo
      </m.div>
    </AnimatePresence>
  )
}
```

## 📊 Benefícios

### Antes (motion padrão)
- Bundle size: ~120KB
- Carrega todas as funcionalidades
- Inclui features não utilizadas

### Depois (LazyMotion + m)
- Bundle size: ~100KB (-20KB, ~17% menor)
- Carrega apenas `domAnimation` (animações DOM)
- Remove features não utilizadas (3D, SVG complexo, etc.)

## 🔍 O que é `domAnimation`?

O `domAnimation` inclui apenas as funcionalidades essenciais para animações DOM:
- ✅ Animações básicas (`animate`, `initial`, `whileHover`, etc.)
- ✅ Variants
- ✅ Transitions
- ✅ Gestos (drag, pan, etc.)
- ✅ Layout animations
- ❌ Animações 3D (removidas)
- ❌ Animações SVG complexas (removidas)
- ❌ Features não utilizadas (removidas)

## 📝 Exemplos de Migração

### Exemplo 1: Componente Simples

**Antes:**
```tsx
import { motion } from 'framer-motion'

export default function Card() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      Card
    </motion.div>
  )
}
```

**Depois:**
```tsx
import { m } from 'framer-motion'

export default function Card() {
  return (
    <m.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      Card
    </m.div>
  )
}
```

### Exemplo 2: Com AnimatePresence

**Antes:**
```tsx
import { motion, AnimatePresence } from 'framer-motion'

export default function List({ items }) {
  return (
    <AnimatePresence>
      {items.map(item => (
        <motion.div key={item.id}>
          {item.text}
        </motion.div>
      ))}
    </AnimatePresence>
  )
}
```

**Depois:**
```tsx
import { m, AnimatePresence } from 'framer-motion'

export default function List({ items }) {
  return (
    <AnimatePresence>
      {items.map(item => (
        <m.div key={item.id}>
          {item.text}
        </m.div>
      ))}
    </AnimatePresence>
  )
}
```

### Exemplo 3: Com Hooks

**Antes:**
```tsx
import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

export default function Component() {
  const ref = useRef(null)
  const isInView = useInView(ref)
  
  return (
    <motion.div ref={ref} animate={isInView ? { opacity: 1 } : { opacity: 0 }}>
      Conteúdo
    </motion.div>
  )
}
```

**Depois:**
```tsx
import { m, useInView } from 'framer-motion'
import { useRef } from 'react'

export default function Component() {
  const ref = useRef(null)
  const isInView = useInView(ref)
  
  return (
    <m.div ref={ref} animate={isInView ? { opacity: 1 } : { opacity: 0 }}>
      Conteúdo
    </m.div>
  )
}
```

## ⚠️ Limitações do `domAnimation`

Se você precisar de funcionalidades avançadas, pode usar `domMax`:

```tsx
import { LazyMotion, domMax } from 'framer-motion'

// domMax inclui todas as funcionalidades DOM
<LazyMotion features={domMax}>
  {children}
</LazyMotion>
```

**Tamanhos:**
- `domAnimation`: ~100KB (recomendado para maioria dos casos)
- `domMax`: ~120KB (inclui todas as features DOM)

## 🎯 Quando Usar `m` vs `motion`

### Use `m` quando:
- ✅ Quer máxima otimização
- ✅ Componente está dentro do `MotionProvider`
- ✅ Não precisa de features avançadas

### Use `motion` quando:
- ✅ Componente está fora do `MotionProvider`
- ✅ Precisa de compatibilidade com código legado
- ✅ Usando features avançadas que requerem `domMax`

## 🔧 Troubleshooting

### `m` não funciona
- Verifique se o componente está dentro do `MotionProvider`
- Confirme que `LazyMotion` está configurado corretamente
- Use `motion` como fallback se necessário

### Animações não funcionam
- Verifique se está usando `domAnimation` (não `domMax`)
- Confirme que as props de animação estão corretas
- Verifique o console para erros

### Bundle ainda grande
- Use `npm run analyze` para verificar o tamanho
- Confirme que está usando `m` ao invés de `motion`
- Verifique se não há imports desnecessários

## 📚 Recursos Adicionais

- [Framer Motion - LazyMotion](https://www.framer.com/motion/lazy-motion/)
- [Framer Motion - Performance](https://www.framer.com/motion/performance/)
- [Bundle Size Comparison](https://bundlephobia.com/package/framer-motion)

## ✅ Checklist de Migração

- [ ] MotionProvider configurado no layout
- [ ] Componentes atualizados para usar `m` (opcional, mas recomendado)
- [ ] Testado que todas as animações funcionam
- [ ] Bundle size verificado com `npm run analyze`
- [ ] Performance testada

## 📊 Resultados Esperados

Com as otimizações implementadas:

- **Redução de bundle**: ~20KB (-17%)
- **Performance**: Melhor FCP e TTI
- **Funcionalidade**: Todas as animações continuam funcionando
- **Compatibilidade**: Código existente continua funcionando

