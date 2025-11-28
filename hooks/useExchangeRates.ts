'use client'

import { useState, useEffect, useCallback } from 'react'
import { fetchExchangeRates, refreshExchangeRates, getCurrentExchangeRates } from '@/lib/exchangeRates'
import type { Currency } from '@/lib/currency'

interface UseExchangeRatesReturn {
  rates: Record<Currency, number>
  isLoading: boolean
  error: string | null
  lastUpdated: Date | null
  refresh: () => Promise<void>
}

/**
 * Hook para gerenciar taxas de câmbio em tempo real
 * 
 * Busca taxas de API de câmbio, mantém cache e atualiza automaticamente
 * 
 * @example
 * ```tsx
 * const { rates, isLoading, refresh } = useExchangeRates()
 * 
 * // Usar taxas
 * const usdRate = rates.USD
 * 
 * // Forçar atualização
 * await refresh()
 * ```
 */
export function useExchangeRates(): UseExchangeRatesReturn {
  const [rates, setRates] = useState<Record<Currency, number>>(getCurrentExchangeRates())
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null)

  const loadRates = useCallback(async (forceRefresh = false) => {
    setIsLoading(true)
    setError(null)

    try {
      const fetchedRates = forceRefresh
        ? await refreshExchangeRates()
        : await fetchExchangeRates()

      if (fetchedRates) {
        setRates(fetchedRates)
        setLastUpdated(new Date())
      } else {
        setError('Não foi possível carregar taxas de câmbio')
      }
    } catch (err) {
      console.error('Erro ao carregar taxas de câmbio:', err)
      setError('Erro ao carregar taxas de câmbio')
    } finally {
      setIsLoading(false)
    }
  }, [])

  const refresh = useCallback(async () => {
    await loadRates(true)
  }, [loadRates])

  useEffect(() => {
    // Carregar taxas ao montar
    loadRates()

    // Atualizar a cada hora
    const interval = setInterval(() => {
      loadRates()
    }, 60 * 60 * 1000) // 1 hora

    return () => clearInterval(interval)
  }, [loadRates])

  return {
    rates,
    isLoading,
    error,
    lastUpdated,
    refresh,
  }
}

