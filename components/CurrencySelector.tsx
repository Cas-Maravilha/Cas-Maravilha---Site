'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown, DollarSign, Euro, Coins, RefreshCw } from 'lucide-react'
import { useCurrency } from '@/hooks/useCurrency'
import { useExchangeRates } from '@/hooks/useExchangeRates'
import type { Currency } from '@/lib/currency'
import { getCurrencySymbol, getCurrencyName, CURRENCY_FLAGS } from '@/lib/currency'

interface CurrencySelectorProps {
  className?: string
  variant?: 'default' | 'compact' | 'minimal'
  showLabel?: boolean
}

/**
 * Componente seletor de moeda
 * 
 * Permite ao usuário escolher entre múltiplas moedas (AOA, USD, EUR, GBP, ZAR, etc.)
 * A preferência é persistida no localStorage
 * Taxas de câmbio atualizadas em tempo real via API
 * 
 * @example
 * ```tsx
 * <CurrencySelector />
 * <CurrencySelector variant="compact" />
 * <CurrencySelector variant="minimal" showLabel={false} />
 * ```
 */
export default function CurrencySelector({
  className = '',
  variant = 'default',
  showLabel = true,
}: CurrencySelectorProps) {
  const { currency, setCurrency, isLoaded } = useCurrency()
  const { isLoading: ratesLoading, refresh: refreshRates, lastUpdated } = useExchangeRates()
  const [isOpen, setIsOpen] = useState(false)

  // Todas as moedas suportadas com ícones e flags
  const currencies: { value: Currency; label: string; flag: string }[] = [
    { value: 'AOA', label: 'Kwanza (AOA)', flag: CURRENCY_FLAGS.AOA },
    { value: 'USD', label: 'Dólar (USD)', flag: CURRENCY_FLAGS.USD },
    { value: 'EUR', label: 'Euro (EUR)', flag: CURRENCY_FLAGS.EUR },
    { value: 'GBP', label: 'Libra (GBP)', flag: CURRENCY_FLAGS.GBP },
    { value: 'ZAR', label: 'Rand (ZAR)', flag: CURRENCY_FLAGS.ZAR },
    { value: 'CAD', label: 'Dólar CAD', flag: CURRENCY_FLAGS.CAD },
    { value: 'AUD', label: 'Dólar AUD', flag: CURRENCY_FLAGS.AUD },
    { value: 'CHF', label: 'Franco (CHF)', flag: CURRENCY_FLAGS.CHF },
    { value: 'JPY', label: 'Iene (JPY)', flag: CURRENCY_FLAGS.JPY },
    { value: 'CNY', label: 'Yuan (CNY)', flag: CURRENCY_FLAGS.CNY },
  ]

  const currentCurrency = currencies.find((c) => c.value === currency) || currencies[0]

  if (!isLoaded) {
    return (
      <div className={`animate-pulse bg-gray-200 rounded-lg ${variant === 'compact' ? 'h-8 w-20' : 'h-10 w-32'} ${className}`} />
    )
  }

  if (variant === 'minimal') {
    return (
      <div className={`relative ${className}`}>
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="flex items-center space-x-1 px-2 py-1 text-sm font-semibold text-gray-700 hover:text-primary-600 transition-colors"
          aria-label={`Moeda selecionada: ${getCurrencyName(currency)}`}
        >
          <span>{currentCurrency.flag}</span>
          <span>{getCurrencySymbol(currency)}</span>
          <ChevronDown className={`w-4 h-4 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
        </button>

        <AnimatePresence>
          {isOpen && (
            <>
              <div
                className="fixed inset-0 z-10"
                onClick={() => setIsOpen(false)}
              />
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="absolute right-0 top-full mt-2 bg-white rounded-lg shadow-xl border border-gray-200 py-2 z-20 min-w-[180px]"
              >
                {currencies.map((curr) => {
                  return (
                    <button
                      key={curr.value}
                      onClick={() => {
                        setCurrency(curr.value)
                        setIsOpen(false)
                      }}
                      className={`w-full flex items-center space-x-3 px-4 py-2 text-left hover:bg-primary-50 transition-colors ${
                        currency === curr.value ? 'bg-primary-50 text-primary-600 font-semibold' : 'text-gray-700'
                      }`}
                    >
                      <span className="text-lg">{curr.flag}</span>
                      <span className="text-sm flex-1">{curr.label}</span>
                      {currency === curr.value && (
                        <span className="text-primary-600">✓</span>
                      )}
                    </button>
                  )
                })}
                
                {/* Botão de atualizar taxas */}
                <div className="border-t border-gray-200 mt-2 pt-2">
                  <button
                    onClick={async (e) => {
                      e.stopPropagation()
                      await refreshRates()
                    }}
                    disabled={ratesLoading}
                    className="w-full flex items-center justify-center space-x-2 px-4 py-2 text-sm text-gray-600 hover:bg-gray-50 transition-colors disabled:opacity-50"
                    title="Atualizar taxas de câmbio"
                  >
                    <RefreshCw className={`w-4 h-4 ${ratesLoading ? 'animate-spin' : ''}`} />
                    <span>{ratesLoading ? 'Atualizando...' : 'Atualizar taxas'}</span>
                  </button>
                  {lastUpdated && (
                    <div className="text-xs text-gray-500 px-4 py-1 text-center">
                      Atualizado: {lastUpdated.toLocaleTimeString('pt-AO')}
                    </div>
                  )}
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </div>
    )
  }

  if (variant === 'compact') {
    return (
      <div className={`relative ${className}`}>
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="flex items-center space-x-2 px-3 py-2 bg-white border border-gray-200 rounded-lg hover:border-primary-500 transition-colors text-sm font-medium text-gray-700"
          aria-label={`Moeda selecionada: ${getCurrencyName(currency)}`}
        >
          <span className="text-base">{currentCurrency.flag}</span>
          <span>{getCurrencySymbol(currency)}</span>
          <ChevronDown className={`w-3 h-3 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
        </button>

        <AnimatePresence>
          {isOpen && (
            <>
              <div
                className="fixed inset-0 z-10"
                onClick={() => setIsOpen(false)}
              />
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="absolute right-0 top-full mt-2 bg-white rounded-lg shadow-xl border border-gray-200 py-2 z-20 min-w-[200px]"
              >
                {currencies.map((curr) => {
                  return (
                    <button
                      key={curr.value}
                      onClick={() => {
                        setCurrency(curr.value)
                        setIsOpen(false)
                      }}
                      className={`w-full flex items-center space-x-3 px-4 py-2 text-left hover:bg-primary-50 transition-colors ${
                        currency === curr.value ? 'bg-primary-50 text-primary-600 font-semibold' : 'text-gray-700'
                      }`}
                    >
                      <span className="text-lg">{curr.flag}</span>
                      <div className="flex-1">
                        <div className="text-sm font-medium">{curr.label}</div>
                        <div className="text-xs text-gray-500">{getCurrencyName(curr.value)}</div>
                      </div>
                      {currency === curr.value && (
                        <span className="text-primary-600">✓</span>
                      )}
                    </button>
                  )
                })}
                
                {/* Botão de atualizar taxas */}
                <div className="border-t border-gray-200 mt-2 pt-2">
                  <button
                    onClick={async (e) => {
                      e.stopPropagation()
                      await refreshRates()
                    }}
                    disabled={ratesLoading}
                    className="w-full flex items-center justify-center space-x-2 px-4 py-2 text-sm text-gray-600 hover:bg-gray-50 transition-colors disabled:opacity-50"
                    title="Atualizar taxas de câmbio"
                  >
                    <RefreshCw className={`w-4 h-4 ${ratesLoading ? 'animate-spin' : ''}`} />
                    <span>{ratesLoading ? 'Atualizando...' : 'Atualizar taxas'}</span>
                  </button>
                  {lastUpdated && (
                    <div className="text-xs text-gray-500 px-4 py-1 text-center">
                      Atualizado: {lastUpdated.toLocaleTimeString('pt-AO')}
                    </div>
                  )}
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </div>
    )
  }

  // Variant default
  return (
    <div className={`relative ${className}`}>
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="flex items-center space-x-3 px-4 py-2 bg-white border-2 border-gray-200 rounded-lg hover:border-primary-500 transition-colors"
          aria-label={`Moeda selecionada: ${getCurrencyName(currency)}`}
        >
          <span className="text-xl">{currentCurrency.flag}</span>
          <div className="text-left">
            {showLabel && (
              <div className="text-xs text-gray-500">Moeda</div>
            )}
            <div className="text-sm font-semibold text-gray-900">
              {getCurrencySymbol(currency)} {currency}
            </div>
          </div>
          <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
        </button>

      <AnimatePresence>
        {isOpen && (
          <>
            <div
              className="fixed inset-0 z-10"
              onClick={() => setIsOpen(false)}
            />
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="absolute right-0 top-full mt-2 bg-white rounded-lg shadow-xl border border-gray-200 py-2 z-20 min-w-[240px]"
            >
              {currencies.map((curr) => {
                return (
                  <button
                    key={curr.value}
                    onClick={() => {
                      setCurrency(curr.value)
                      setIsOpen(false)
                    }}
                    className={`w-full flex items-center space-x-3 px-4 py-3 text-left hover:bg-primary-50 transition-colors ${
                      currency === curr.value ? 'bg-primary-50 text-primary-600 font-semibold' : 'text-gray-700'
                    }`}
                  >
                    <span className="text-xl">{curr.flag}</span>
                    <div className="flex-1">
                      <div className="text-sm font-medium">{curr.label}</div>
                      <div className="text-xs text-gray-500">{getCurrencyName(curr.value)}</div>
                    </div>
                    {currency === curr.value && (
                      <span className="text-primary-600 text-lg">✓</span>
                    )}
                  </button>
                )
              })}
              
              {/* Botão de atualizar taxas */}
              <div className="border-t border-gray-200 mt-2 pt-2">
                <button
                  onClick={async (e) => {
                    e.stopPropagation()
                    await refreshRates()
                  }}
                  disabled={ratesLoading}
                  className="w-full flex items-center justify-center space-x-2 px-4 py-2 text-sm text-gray-600 hover:bg-gray-50 transition-colors disabled:opacity-50"
                  title="Atualizar taxas de câmbio"
                >
                  <RefreshCw className={`w-4 h-4 ${ratesLoading ? 'animate-spin' : ''}`} />
                  <span>{ratesLoading ? 'Atualizando...' : 'Atualizar taxas'}</span>
                </button>
                {lastUpdated && (
                  <div className="text-xs text-gray-500 px-4 py-1 text-center">
                    Atualizado: {lastUpdated.toLocaleTimeString('pt-AO')}
                  </div>
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  )
}

