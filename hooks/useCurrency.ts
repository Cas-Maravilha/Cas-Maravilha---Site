'use client'

import { useState, useEffect } from 'react'
import { useLocale } from 'next-intl'
import type { Currency } from '@/lib/currency'
import { getDefaultCurrency } from '@/lib/localeConfig'
import type { Locale } from '@/i18n'

const STORAGE_KEY = 'casmaraavilha-currency'

/**
 * Hook para gerenciar a moeda selecionada pelo usuário
 * 
 * Persiste a preferência no localStorage e fornece funções
 * para formatar valores monetários na moeda selecionada
 * 
 * @example
 * ```tsx
 * const { currency, setCurrency, format } = useCurrency()
 * 
 * <div>{format(1000)}</div> // "Kz 1.000,00"
 * ```
 */
export function useCurrency() {
  const locale = useLocale() as Locale
  const localeDefaultCurrency = getDefaultCurrency(locale) as Currency
  const [currency, setCurrencyState] = useState<Currency>(localeDefaultCurrency)
  const [isLoaded, setIsLoaded] = useState(false)

  // Carregar moeda do localStorage ao montar, ou usar padrão do locale
  useEffect(() => {
    if (typeof window === 'undefined') return

    try {
      const stored = localStorage.getItem(STORAGE_KEY) as Currency | null
      if (stored && ['AOA', 'USD', 'EUR', 'GBP', 'ZAR', 'CAD', 'AUD', 'CHF', 'JPY', 'CNY'].includes(stored)) {
        setCurrencyState(stored)
      } else {
        // Se não houver preferência salva, usar moeda padrão do locale
        setCurrencyState(localeDefaultCurrency)
      }
    } catch (error) {
      console.error('Erro ao carregar moeda do localStorage:', error)
      setCurrencyState(localeDefaultCurrency)
    } finally {
      setIsLoaded(true)
    }
  }, [locale, localeDefaultCurrency])

  // Salvar moeda no localStorage quando mudar
  const setCurrency = (newCurrency: Currency) => {
    setCurrencyState(newCurrency)
    
    if (typeof window !== 'undefined') {
      try {
        localStorage.setItem(STORAGE_KEY, newCurrency)
      } catch (error) {
        console.error('Erro ao salvar moeda no localStorage:', error)
      }
    }
  }

  // Função helper para formatar valores
  const format = (
    amount: number,
    options?: {
      minimumFractionDigits?: number
      maximumFractionDigits?: number
      showSymbol?: boolean
    }
  ) => {
    // Importação dinâmica para evitar problemas de SSR
    const { formatCurrency } = require('@/lib/currency')
    return formatCurrency(amount, currency, options)
  }

  // Função helper para converter valores
  const convert = (amount: number, fromCurrency: Currency) => {
    const { convertCurrency } = require('@/lib/currency')
    return convertCurrency(amount, fromCurrency, currency)
  }

  return {
    currency,
    setCurrency,
    format,
    convert,
    isLoaded,
  }
}

