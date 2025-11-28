# 🔧 Troubleshooting: next-intl/plugin

## Problema

Erro: `Cannot find module 'next-intl/plugin'`

## Soluções Aplicadas

### 1. Verificação de Instalação

```bash
npm list next-intl
```

O `next-intl` deve estar instalado e listado no `package.json`.

### 2. Tratamento de Erro no next.config.js

O `next.config.js` agora tem um tratamento de erro que:

- Tenta carregar o plugin do `next-intl`
- Se falhar, usa uma função identidade (não quebra a aplicação)
- Mostra avisos no console

### 3. Verificação do Arquivo i18n.ts

O arquivo `i18n.ts` deve existir na raiz do projeto.

## Soluções Alternativas

### Solução 1: Reinstalar next-intl

```bash
npm uninstall next-intl
npm install next-intl@latest
```

### Solução 2: Limpar cache

```bash
rm -rf node_modules/.cache
rm -rf .next
npm install
```

### Solução 3: Verificar versões compatíveis

- Next.js 14.x requer next-intl 3.x ou 4.x
- Verifique compatibilidade em: https://next-intl-docs.vercel.app/docs/getting-started/installation

### Solução 4: Usar import dinâmico (se necessário)

Se o problema persistir, pode ser necessário usar import dinâmico:

```javascript
// next.config.js
let withNextIntl

try {
  const { default: createNextIntlPlugin } = await import('next-intl/plugin')
  withNextIntl = createNextIntlPlugin('./i18n.ts')
} catch (e) {
  withNextIntl = (config) => config
}
```

**Nota**: Isso requer que o next.config.js seja um módulo ES, o que pode não funcionar com Next.js 14.

## Status Atual

✅ `next-intl` instalado (versão 4.5.6)
✅ Tratamento de erro implementado
✅ Fallback configurado

Se o erro persistir mesmo com o fallback, o servidor deve iniciar normalmente, mas sem suporte a internacionalização.

## Verificação

Para verificar se está funcionando:

1. Execute `npm run dev`
2. Verifique se o servidor inicia sem erros
3. Se houver avisos sobre next-intl, eles aparecerão no console mas não impedirão o servidor de iniciar

