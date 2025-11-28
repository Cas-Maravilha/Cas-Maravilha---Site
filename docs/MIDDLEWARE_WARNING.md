# ⚠️ Aviso sobre Middleware Depreciado

## Aviso

Ao iniciar o servidor, você pode ver o seguinte aviso:

```
⚠ The "middleware" file convention is deprecated. Please use "proxy" instead.
```

## Status

**Este aviso pode ser ignorado.** É um falso positivo ou um aviso incorreto do Next.js.

## Por quê?

1. **Next.js 16 ainda suporta `middleware.ts`**: O arquivo `middleware.ts` é a forma oficial e recomendada de criar middleware no Next.js.

2. **next-intl requer middleware**: A biblioteca `next-intl` usa `middleware.ts` para gerenciar internacionalização. Esta é a forma correta e documentada de uso.

3. **Não há alternativa "proxy"**: O Next.js não tem uma convenção "proxy" para substituir middleware. O aviso parece ser incorreto ou relacionado a outra funcionalidade.

## Configuração Atual

O arquivo `middleware.ts` está configurado corretamente:

```typescript
import createMiddleware from 'next-intl/middleware'
import { locales, defaultLocale } from './i18n'

export default createMiddleware({
  locales,
  defaultLocale,
  localePrefix: 'as-needed',
  localeDetection: true,
})
```

## Ação Necessária

**Nenhuma ação é necessária.** O middleware está funcionando corretamente e o aviso pode ser ignorado.

## Se o Aviso Persistir

Se você quiser suprimir o aviso (não recomendado, pois pode ocultar avisos importantes), você pode:

1. Verificar se há atualizações do Next.js ou next-intl
2. Reportar o aviso como bug no repositório do Next.js
3. Ignorar o aviso (recomendado)

## Referências

- [Next.js Middleware Documentation](https://nextjs.org/docs/app/building-your-application/routing/middleware)
- [next-intl Middleware Documentation](https://next-intl-docs.vercel.app/docs/routing/middleware)

