import createMiddleware from 'next-intl/middleware'
import { locales, defaultLocale } from './i18n'

export default createMiddleware({
  // Lista de locales suportados
  locales,
  
  // Locale padrão
  defaultLocale,
  
  // Prefixo de locale nas URLs (pt, en)
  localePrefix: 'as-needed', // Não adiciona prefixo para locale padrão
  
  // Detecção automática de locale baseado em:
  // 1. Cookie 'NEXT_LOCALE'
  // 2. Header Accept-Language
  // 3. Locale padrão
  localeDetection: true,
})

export const config = {
  // Matcher para aplicar middleware apenas em rotas relevantes
  matcher: [
    // Aplicar em todas as rotas exceto:
    // - API routes
    // - _next (arquivos internos do Next.js)
    // - Arquivos estáticos (imagens, etc.)
    // - Arquivos de manifest e service worker
    // - Rotas que não precisam de internacionalização (offline, pwa-preview, test-error)
    '/((?!api|_next|_vercel|.*\\..*|manifest|sw.js|register-sw|offline|pwa-preview|test-error).*)',
  ],
}

