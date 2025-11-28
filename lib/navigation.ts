import { createNavigation } from 'next-intl/navigation'
import { locales, defaultLocale, type Locale } from '@/i18n'

// Criar helpers de navegação com suporte a locales
// Usar try-catch para evitar erros durante a inicialização
let navigation: ReturnType<typeof createNavigation>

try {
  navigation = createNavigation({ 
    locales,
    defaultLocale,
    localePrefix: 'as-needed', // Não adiciona prefixo para locale padrão
  })
} catch (error) {
  console.error('Erro ao criar navegação do next-intl:', error)
  // Fallback: criar navegação básica
  navigation = createNavigation({ 
    locales: ['pt'],
    defaultLocale: 'pt',
    localePrefix: 'as-needed',
  })
}

export const { Link, redirect, usePathname, useRouter } = navigation

