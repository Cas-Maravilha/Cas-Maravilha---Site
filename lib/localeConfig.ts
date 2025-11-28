/**
 * Configurações específicas por locale
 * 
 * Utilitários para acessar configurações de locale como moeda padrão,
 * formato de data, prefixo telefônico, etc.
 */

import { getLocale } from 'next-intl/server'
import type { Locale } from '@/i18n'

interface LocaleConfig {
  currency: string
  phonePrefix: string
  dateFormat: string
  timeFormat: string
  datetimeFormat: string
  country: string
  countryCode: string
}

/**
 * Obtém configurações do locale atual (server-side)
 */
export async function getLocaleConfig(): Promise<LocaleConfig> {
  const locale = await getLocale()
  const messages = (await import(`@/messages/${locale}.json`)).default
  
  return {
    currency: messages.common.currency,
    phonePrefix: messages.common.phonePrefix,
    dateFormat: messages.common.dateFormat,
    timeFormat: messages.common.timeFormat,
    datetimeFormat: messages.common.datetimeFormat,
    country: messages.common.country,
    countryCode: messages.common.countryCode,
  }
}

/**
 * Obtém configurações do locale (helper para funções utilitárias)
 * Usado quando não temos acesso a hooks (funções puras)
 */
export function getLocaleConfigSync(locale: Locale): LocaleConfig {
  const configs: Record<Locale, LocaleConfig> = {
    pt: {
      currency: 'AOA',
      phonePrefix: '+244',
      dateFormat: 'dd/MM/yyyy',
      timeFormat: 'HH:mm',
      datetimeFormat: 'dd/MM/yyyy HH:mm',
      country: 'Angola',
      countryCode: 'AO',
    },
    en: {
      currency: 'USD',
      phonePrefix: '+1',
      dateFormat: 'MM/dd/yyyy',
      timeFormat: 'h:mm a',
      datetimeFormat: 'MM/dd/yyyy h:mm a',
      country: 'Angola',
      countryCode: 'AO',
    },
  }
  
  return configs[locale]
}

/**
 * Formata data de acordo com o locale
 */
export function formatDate(date: Date | string, locale: Locale, format?: string): string {
  const dateObj = typeof date === 'string' ? new Date(date) : date
  const config = getLocaleConfigSync(locale)
  const formatToUse = format || config.dateFormat
  
  // Implementação básica - pode ser expandida com biblioteca como date-fns
  const day = dateObj.getDate().toString().padStart(2, '0')
  const month = (dateObj.getMonth() + 1).toString().padStart(2, '0')
  const year = dateObj.getFullYear()
  
  if (formatToUse === 'dd/MM/yyyy') {
    return `${day}/${month}/${year}`
  } else if (formatToUse === 'MM/dd/yyyy') {
    return `${month}/${day}/${year}`
  }
  
  return dateObj.toLocaleDateString(locale === 'pt' ? 'pt-AO' : 'en-US')
}

/**
 * Formata número de telefone com prefixo do locale
 */
export function formatPhone(phone: string, locale: Locale): string {
  const config = getLocaleConfigSync(locale)
  const cleanPhone = phone.replace(/\D/g, '')
  
  // Se já tem prefixo, não adicionar novamente
  if (phone.startsWith('+')) {
    return phone
  }
  
  return `${config.phonePrefix} ${cleanPhone}`
}

/**
 * Obtém moeda padrão do locale
 */
export function getDefaultCurrency(locale: Locale): string {
  const config = getLocaleConfigSync(locale)
  return config.currency
}

