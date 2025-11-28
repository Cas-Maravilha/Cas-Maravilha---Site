# 🔧 Solução Definitiva: Erro "No intl context found"

## 🔴 Problema Identificado

O erro `No intl context found. Have you configured the provider?` ocorre porque:

1. **Falta a prop `locale`** no `NextIntlClientProvider`
2. Possível conflito entre layout raiz e layout de locale
3. Cache do Next.js pode estar desatualizado

## ✅ Correções Aplicadas

### 1. Adicionar `locale` ao NextIntlClientProvider

**Arquivo**: `app/[locale]/layout.tsx`

```tsx
// ❌ ANTES (Incorreto)
<NextIntlClientProvider messages={messages}>
  {children}
</NextIntlClientProvider>

// ✅ AGORA (Correto)
<NextIntlClientProvider locale={locale} messages={messages}>
  {children}
</NextIntlClientProvider>
```

**Por quê?**: O `NextIntlClientProvider` precisa saber qual locale está sendo usado para configurar corretamente o contexto.

### 2. Ordem dos Providers

**Estrutura correta**:
```tsx
<NextIntlClientProvider locale={locale} messages={messages}>
  <ErrorBoundary>
    {/* Componentes que usam next-intl */}
  </ErrorBoundary>
</NextIntlClientProvider>
```

## 🚀 Passos para Resolver

### Passo 1: Limpar Cache do Next.js

```bash
# Windows PowerShell
Remove-Item -Recurse -Force .next
# ou
rm -rf .next
```

### Passo 2: Verificar Arquivos de Mensagens

Certifique-se de que existem:
- `messages/pt.json`
- `messages/en.json`

### Passo 3: Reiniciar o Servidor

```bash
npm run dev
```

### Passo 4: Limpar Cache do Navegador

1. Abrir DevTools (F12)
2. Clicar com botão direito no botão de recarregar
3. Selecionar "Esvaziar cache e atualizar forçadamente" (Hard Reload)

### Passo 5: Verificar no Console

1. Abrir DevTools (F12)
2. Ir para aba "Console"
3. Verificar se há erros relacionados a next-intl

## 🔍 Diagnóstico Adicional

### Verificar se o Middleware está Funcionando

O middleware do next-intl deve estar em `middleware.ts` na raiz:

```typescript
import createMiddleware from 'next-intl/middleware'
import { locales, defaultLocale } from './i18n'

export default createMiddleware({
  locales,
  defaultLocale,
  localePrefix: 'as-needed',
  localeDetection: true,
})

export const config = {
  matcher: ['/((?!api|_next|_vercel|.*\\..*).*)'],
}
```

### Verificar Estrutura de Rotas

```
app/
├── layout.tsx              # Layout raiz (sem NextIntlClientProvider)
└── [locale]/
    ├── layout.tsx          # Layout de locale (COM NextIntlClientProvider)
    └── page.tsx
```

### Verificar i18n.ts

```typescript
import { getRequestConfig } from 'next-intl/server'

export default getRequestConfig(async ({ locale }) => {
  if (!locale) {
    notFound()
  }

  return {
    locale,  // ✅ IMPORTANTE: incluir locale no retorno
    messages: (await import(`./messages/${locale}.json`)).default,
  }
})
```

## ⚠️ Problemas Comuns

### 1. Tags HTML Duplicadas

Se você ver avisos sobre tags HTML duplicadas, isso é **normal** com next-intl no App Router. O layout raiz e o layout de locale ambos têm tags `<html>` e `<body>`.

### 2. Componentes Cliente vs Servidor

Certifique-se de que componentes que usam hooks do next-intl (como `useTranslations`, `useLocale`) são marcados com `'use client'`.

### 3. Link do next-intl

Use sempre o `Link` de `@/lib/navigation`, não o `Link` do Next.js diretamente:

```tsx
// ✅ Correto
import { Link } from '@/lib/navigation'

// ❌ Incorreto
import Link from 'next/link'
```

## 📋 Checklist de Verificação

- [ ] `NextIntlClientProvider` tem a prop `locale`
- [ ] `NextIntlClientProvider` tem a prop `messages`
- [ ] `ErrorBoundary` está dentro do `NextIntlClientProvider`
- [ ] Arquivos `messages/pt.json` e `messages/en.json` existem
- [ ] Middleware está configurado corretamente
- [ ] Cache do Next.js foi limpo (`.next` removido)
- [ ] Servidor foi reiniciado
- [ ] Cache do navegador foi limpo

## 🎯 Solução Final

Se após todas essas verificações o problema persistir:

1. **Verificar versão do next-intl**:
   ```bash
   npm list next-intl
   ```
   Deve ser compatível com Next.js 16.

2. **Reinstalar dependências**:
   ```bash
   rm -rf node_modules package-lock.json
   npm install
   ```

3. **Verificar logs do servidor**:
   - Procurar por erros relacionados a next-intl
   - Verificar se mensagens estão sendo carregadas

4. **Testar com locale explícito**:
   ```
   http://localhost:3000/pt
   http://localhost:3000/en
   ```

## 📝 Notas Importantes

- O `NextIntlClientProvider` **deve** receber `locale` e `messages`
- O `ErrorBoundary` **deve** estar dentro do provider
- Componentes que usam hooks do next-intl **devem** ser client components
- O cache do Next.js pode causar problemas - sempre limpe após mudanças

---

**Última atualização**: $(Get-Date -Format "dd/MM/yyyy HH:mm")
**Status**: ✅ Correção aplicada - aguardando teste

