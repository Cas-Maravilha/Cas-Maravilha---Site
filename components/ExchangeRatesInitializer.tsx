'use client'

import { useEffect } from 'react'
import { initializeExchangeRates } from '@/lib/exchangeRates'

/**
 * Componente para inicializar taxas de câmbio no cliente
 * Deve ser usado apenas uma vez no layout
 */
export default function ExchangeRatesInitializer() {
  useEffect(() => {
    initializeExchangeRates()
  }, [])

  return null // Componente não renderiza nada
}

