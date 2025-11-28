'use client'

/**
 * Componentes interativos demonstrando o uso de configurações de locale
 */

import { useState } from 'react'
import { useLocaleConfig } from '@/hooks/useLocaleConfig'
import { formatPhone, formatDate, getDefaultCurrency } from '@/lib/localeConfig'
import { useLocale } from 'next-intl'
import type { Locale } from '@/i18n'
import { Phone, Calendar, DollarSign, RefreshCw } from 'lucide-react'
import { motion } from 'framer-motion'

/**
 * Exemplo 1: Formatador de Telefone Interativo
 */
export function PhoneFormatterExample() {
  const locale = useLocale() as Locale
  const { phonePrefix } = useLocaleConfig()
  const [phoneInput, setPhoneInput] = useState('923456789')
  const formattedPhone = formatPhone(phoneInput, locale)

  return (
    <div className="bg-white rounded-lg shadow-lg p-6 border border-gray-200">
      <div className="flex items-center space-x-3 mb-4">
        <Phone className="w-6 h-6 text-primary-600" />
        <h3 className="text-xl font-bold text-gray-900">Formatador de Telefone</h3>
      </div>
      <p className="text-gray-600 mb-4">
        Digite um número de telefone e veja como ele é formatado automaticamente com o prefixo do locale.
      </p>
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Número de Telefone:
          </label>
          <div className="relative">
            <span className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-500 font-medium">
              {phonePrefix}
            </span>
            <input
              type="tel"
              value={phoneInput}
              onChange={(e) => setPhoneInput(e.target.value)}
              className="w-full pl-16 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-600 focus:border-transparent"
              placeholder="923 456 789"
            />
          </div>
        </div>
        <div className="p-4 bg-primary-50 rounded-lg border border-primary-200">
          <div className="text-sm text-gray-600 mb-1">Resultado Formatado:</div>
          <div className="text-2xl font-bold text-primary-600">{formattedPhone}</div>
        </div>
      </div>
    </div>
  )
}

/**
 * Exemplo 2: Formatador de Data Interativo
 */
export function DateFormatterExample() {
  const locale = useLocale() as Locale
  const { dateFormat } = useLocaleConfig()
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0])
  const formattedDate = formatDate(new Date(selectedDate), locale)

  return (
    <div className="bg-white rounded-lg shadow-lg p-6 border border-gray-200">
      <div className="flex items-center space-x-3 mb-4">
        <Calendar className="w-6 h-6 text-secondary-600" />
        <h3 className="text-xl font-bold text-gray-900">Formatador de Data</h3>
      </div>
      <p className="text-gray-600 mb-4">
        Selecione uma data e veja como ela é formatada de acordo com o locale atual.
      </p>
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Selecione uma Data:
          </label>
          <input
            type="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-secondary-600 focus:border-transparent"
          />
        </div>
        <div className="p-4 bg-secondary-50 rounded-lg border border-secondary-200">
          <div className="text-sm text-gray-600 mb-1">Formato do Locale ({dateFormat}):</div>
          <div className="text-2xl font-bold text-secondary-600">{formattedDate}</div>
        </div>
      </div>
    </div>
  )
}

/**
 * Exemplo 3: Seletor de Moeda com Preview
 */
export function CurrencyPreviewExample() {
  const { currency } = useLocaleConfig()
  const [amount, setAmount] = useState(1000)
  const formattedAmount = new Intl.NumberFormat(
    currency === 'AOA' ? 'pt-AO' : 'en-US',
    {
      style: 'currency',
      currency: currency,
      minimumFractionDigits: 2,
    }
  ).format(amount)

  return (
    <div className="bg-white rounded-lg shadow-lg p-6 border border-gray-200">
      <div className="flex items-center space-x-3 mb-4">
        <DollarSign className="w-6 h-6 text-accent-600" />
        <h3 className="text-xl font-bold text-gray-900">Preview de Moeda</h3>
      </div>
      <p className="text-gray-600 mb-4">
        Digite um valor e veja como ele é formatado na moeda padrão do locale.
      </p>
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Valor:
          </label>
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(Number(e.target.value))}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent-600 focus:border-transparent"
            min="0"
            step="0.01"
          />
        </div>
        <div className="p-4 bg-accent-50 rounded-lg border border-accent-200">
          <div className="text-sm text-gray-600 mb-1">Moeda Padrão ({currency}):</div>
          <div className="text-2xl font-bold text-accent-600">{formattedAmount}</div>
        </div>
      </div>
    </div>
  )
}

/**
 * Exemplo 4: Comparação entre Locales
 */
export function LocaleComparisonExample() {
  const currentLocale = useLocale() as Locale
  const { currency, phonePrefix, dateFormat, country } = useLocaleConfig()
  const [testPhone] = useState('923456789')
  const [testDate] = useState(new Date())

  const ptConfig = {
    currency: 'AOA',
    phonePrefix: '+244',
    dateFormat: 'dd/MM/yyyy',
    country: 'Angola',
  }

  const enConfig = {
    currency: 'USD',
    phonePrefix: '+1',
    dateFormat: 'MM/dd/yyyy',
    country: 'Angola',
  }

  const ptPhone = formatPhone(testPhone, 'pt')
  const enPhone = formatPhone(testPhone, 'en')
  const ptDate = formatDate(testDate, 'pt')
  const enDate = formatDate(testDate, 'en')

  return (
    <div className="bg-white rounded-lg shadow-lg p-6 border border-gray-200">
      <div className="flex items-center space-x-3 mb-4">
        <RefreshCw className="w-6 h-6 text-tertiary-600" />
        <h3 className="text-xl font-bold text-gray-900">Comparação entre Locales</h3>
      </div>
      <p className="text-gray-600 mb-6">
        Veja como os mesmos dados são formatados de forma diferente em cada locale.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Português */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="p-4 bg-primary-50 rounded-lg border-2 border-primary-200"
        >
          <div className="text-sm font-semibold text-primary-700 mb-3">🇵🇹 Português (pt)</div>
          <div className="space-y-2 text-sm">
            <div>
              <span className="text-gray-600">Moeda:</span>
              <span className="ml-2 font-bold text-primary-700">{ptConfig.currency}</span>
            </div>
            <div>
              <span className="text-gray-600">Telefone:</span>
              <span className="ml-2 font-bold text-primary-700">{ptPhone}</span>
            </div>
            <div>
              <span className="text-gray-600">Data:</span>
              <span className="ml-2 font-bold text-primary-700">{ptDate}</span>
            </div>
            <div>
              <span className="text-gray-600">País:</span>
              <span className="ml-2 font-bold text-primary-700">{ptConfig.country}</span>
            </div>
          </div>
        </motion.div>

        {/* Inglês */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="p-4 bg-secondary-50 rounded-lg border-2 border-secondary-200"
        >
          <div className="text-sm font-semibold text-secondary-700 mb-3">🇺🇸 Inglês (en)</div>
          <div className="space-y-2 text-sm">
            <div>
              <span className="text-gray-600">Moeda:</span>
              <span className="ml-2 font-bold text-secondary-700">{enConfig.currency}</span>
            </div>
            <div>
              <span className="text-gray-600">Telefone:</span>
              <span className="ml-2 font-bold text-secondary-700">{enPhone}</span>
            </div>
            <div>
              <span className="text-gray-600">Data:</span>
              <span className="ml-2 font-bold text-secondary-700">{enDate}</span>
            </div>
            <div>
              <span className="text-gray-600">País:</span>
              <span className="ml-2 font-bold text-secondary-700">{enConfig.country}</span>
            </div>
          </div>
        </motion.div>
      </div>
      <div className="mt-4 p-3 bg-gray-50 rounded-lg">
        <div className="text-sm text-gray-600">
          <span className="font-semibold">Locale Atual:</span>{' '}
          <span className="text-primary-600 font-bold">{currentLocale.toUpperCase()}</span>
        </div>
      </div>
    </div>
  )
}

