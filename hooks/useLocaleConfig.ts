'use client'

import { useLocale, useTranslations } from 'next-intl'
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
 * Hook para acessar configurações do locale atual
 * 
 * @example
 * ```tsx
 * const { currency, phonePrefix, dateFormat } = useLocaleConfig()
 * 
 * <div>Moeda padrão: {currency}</div>
 * <div>Telefone: {phonePrefix} 923 456 789</div>
 * ```
 */
export function useLocaleConfig(): LocaleConfig {
  const t = useTranslations('common')
  
  return {
    currency: t('currency'),
    phonePrefix: t('phonePrefix'),
    dateFormat: t('dateFormat'),
    timeFormat: t('timeFormat'),
    datetimeFormat: t('datetimeFormat'),
    country: t('country'),
    countryCode: t('countryCode'),
  }
}

