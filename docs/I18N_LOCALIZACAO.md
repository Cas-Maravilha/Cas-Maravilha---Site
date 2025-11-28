# 🌍 Localização Completa (i18n)

Este documento descreve a implementação de localização completa usando `next-intl` para suportar múltiplos idiomas no site.

## 🎯 Objetivo

Permitir que o site seja acessível em múltiplos idiomas, melhorando a experiência para usuários internacionais e locais.

## 🔧 Implementação

### Configuração Base

**Arquivos principais**:
- `i18n.ts` - Configuração do next-intl
- `middleware.ts` - Detecção e roteamento de locale
- `messages/` - Arquivos de tradução (pt.json, en.json)
- `lib/navigation.ts` - Helpers para navegação com locale

### Idiomas Suportados

- 🇦🇴 **Português (pt)** - Idioma padrão
- 🇬🇧 **English (en)** - Inglês

### Estrutura de Traduções

As traduções estão organizadas em arquivos JSON em `messages/`:

```
messages/
  ├── pt.json  # Português (padrão)
  └── en.json  # Inglês
```

### Estrutura de Chaves

As traduções são organizadas por seções:

```json
{
  "common": { ... },      // Textos comuns (botões, labels)
  "nav": { ... },         // Navegação
  "home": { ... },        // Página inicial
  "roi": { ... },         // Calculadora de ROI
  "currency": { ... }     // Moeda
}
```

## 📦 Componentes

### LanguageSelector

**Localização**: `components/LanguageSelector.tsx`

Componente para seleção de idioma com 3 variantes:
- `default`: Seletor completo
- `compact`: Versão compacta
- `minimal`: Versão mínima (apenas flag + código)

### Uso em Componentes

```tsx
import { useTranslations } from 'next-intl'

function MyComponent() {
  const t = useTranslations('home.hero')
  
  return (
    <div>
      <h1>{t('title')}</h1>
      <p>{t('subtitle')}</p>
    </div>
  )
}
```

### Navegação com Locale

Use o helper `Link` de `lib/navigation.ts`:

```tsx
import { Link } from '@/lib/navigation'

// Link automaticamente inclui o locale atual
<Link href="/contato">Contato</Link>
```

## 🔄 Rotas e URLs

### Estrutura de Rotas

Com `next-intl`, as rotas são organizadas assim:

```
app/
  └── [locale]/
      ├── layout.tsx
      ├── page.tsx
      ├── contato/
      │   └── page.tsx
      └── servicos/
          └── ...
```

### URLs Geradas

- Português (padrão): `/` ou `/pt`
- Inglês: `/en`

O middleware detecta automaticamente o idioma preferido do usuário.

## 🚀 Como Usar

### 1. Adicionar Nova Tradução

Edite os arquivos em `messages/`:

```json
// messages/pt.json
{
  "mySection": {
    "title": "Meu Título",
    "description": "Minha Descrição"
  }
}

// messages/en.json
{
  "mySection": {
    "title": "My Title",
    "description": "My Description"
  }
}
```

### 2. Usar em Componentes

```tsx
'use client'

import { useTranslations } from 'next-intl'

export default function MyComponent() {
  const t = useTranslations('mySection')
  
  return (
    <div>
      <h1>{t('title')}</h1>
      <p>{t('description')}</p>
    </div>
  )
}
```

### 3. Usar em Server Components

```tsx
import { getTranslations } from 'next-intl/server'

export default async function MyPage() {
  const t = await getTranslations('mySection')
  
  return (
    <div>
      <h1>{t('title')}</h1>
    </div>
  )
}
```

### 4. Navegação

```tsx
import { Link } from '@/lib/navigation'

<Link href="/contato">Contato</Link>
```

## 🔍 Detecção de Idioma

O middleware detecta o idioma em ordem de prioridade:

1. **Cookie `NEXT_LOCALE`**: Preferência salva do usuário
2. **Header `Accept-Language`**: Idioma do navegador
3. **Locale padrão**: Português (pt)

## 📝 Adicionar Novo Idioma

### 1. Atualizar Configuração

```typescript
// i18n.ts
export const locales = ['pt', 'en', 'fr'] as const
```

### 2. Criar Arquivo de Tradução

```bash
# Criar messages/fr.json
```

### 3. Adicionar ao LanguageSelector

```typescript
// components/LanguageSelector.tsx
const languageNames = {
  pt: { ... },
  en: { ... },
  fr: { name: 'French', native: 'Français', flag: '🇫🇷' },
}
```

## 🧪 Testando

### Verificar Traduções

1. Acesse o site
2. Use o seletor de idioma no header
3. Verifique se os textos mudam

### Verificar Rotas

- `/` ou `/pt` - Português
- `/en` - Inglês

### Verificar Detecção Automática

1. Configure seu navegador para inglês
2. Acesse o site
3. Deve redirecionar para `/en`

## 📊 Benefícios

### Para Usuários

- ✅ Interface no idioma preferido
- ✅ Melhor compreensão do conteúdo
- ✅ Experiência personalizada

### Para o Negócio

- ✅ Alcance internacional
- ✅ Melhor SEO (múltiplos idiomas)
- ✅ Profissionalismo
- ✅ Maior conversão

## 🔄 Próximas Melhorias

- [ ] Adicionar mais idiomas (Francês, Espanhol)
- [ ] Tradução de conteúdo dinâmico (blog, casos)
- [ ] Detecção automática melhorada
- [ ] Persistência de preferência
- [ ] Tradução de metadados SEO

## 📚 Recursos

- [next-intl Documentation](https://next-intl-docs.vercel.app/)
- [Next.js Internationalization](https://nextjs.org/docs/app/building-your-application/routing/internationalization)

---

**Última atualização**: Implementação inicial de localização completa 🌍

