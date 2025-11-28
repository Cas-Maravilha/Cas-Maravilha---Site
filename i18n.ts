import { getRequestConfig } from 'next-intl/server'
import { notFound } from 'next/navigation'

// Locales suportados
export const locales = ['pt', 'en'] as const
export type Locale = (typeof locales)[number]

// Locale padrão
export const defaultLocale: Locale = 'pt'

// Verificar se locale é válido
export function isValidLocale(locale: string): locale is Locale {
  return locales.includes(locale as Locale)
}

export default getRequestConfig(async ({ locale }) => {
  // Validar locale
  if (!locale || !isValidLocale(locale)) {
    notFound()
  }

  return {
    locale,
    messages: (await import(`./messages/${locale}.json`)).default,
  }
})

