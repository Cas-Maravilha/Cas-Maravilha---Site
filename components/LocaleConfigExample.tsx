'use client'

/**
 * Componente de exemplo demonstrando o uso de useLocaleConfig
 * 
 * Este componente mostra como usar as configurações de locale
 * em componentes React
 */

import { useLocaleConfig } from '@/hooks/useLocaleConfig'
import { formatDate, formatPhone } from '@/lib/localeConfig'
import { useLocale } from 'next-intl'
import type { Locale } from '@/i18n'

export default function LocaleConfigExample() {
  const locale = useLocale() as Locale
  const { currency, phonePrefix, dateFormat, timeFormat, datetimeFormat, country, countryCode } = useLocaleConfig()
  
  // Exemplos de formatação
  const today = new Date()
  const formattedDate = formatDate(today, locale)
  const formattedPhone = formatPhone('923456789', locale)

  return (
    <div className="p-6 bg-white rounded-lg shadow-lg border border-gray-200">
      <h3 className="text-xl font-bold mb-4 text-gray-900">Configurações de Locale</h3>
      
      <div className="space-y-4">
        {/* Moeda */}
        <div className="flex items-center justify-between p-3 bg-primary-50 rounded-lg">
          <span className="text-gray-700 font-medium">Moeda Padrão:</span>
          <span className="text-primary-600 font-bold">{currency}</span>
        </div>

        {/* Prefixo Telefônico */}
        <div className="flex items-center justify-between p-3 bg-secondary-50 rounded-lg">
          <span className="text-gray-700 font-medium">Prefixo Telefônico:</span>
          <span className="text-secondary-600 font-bold">{phonePrefix}</span>
        </div>

        {/* Telefone Formatado */}
        <div className="flex items-center justify-between p-3 bg-accent-50 rounded-lg">
          <span className="text-gray-700 font-medium">Telefone Formatado:</span>
          <span className="text-accent-600 font-bold">{formattedPhone}</span>
        </div>

        {/* Formato de Data */}
        <div className="flex items-center justify-between p-3 bg-tertiary-50 rounded-lg">
          <span className="text-gray-700 font-medium">Formato de Data:</span>
          <span className="text-tertiary-600 font-bold">{dateFormat}</span>
        </div>

        {/* Data Formatada */}
        <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
          <span className="text-gray-700 font-medium">Data de Hoje:</span>
          <span className="text-green-600 font-bold">{formattedDate}</span>
        </div>

        {/* Formato de Hora */}
        <div className="flex items-center justify-between p-3 bg-purple-50 rounded-lg">
          <span className="text-gray-700 font-medium">Formato de Hora:</span>
          <span className="text-purple-600 font-bold">{timeFormat}</span>
        </div>

        {/* Formato Data+Hora */}
        <div className="flex items-center justify-between p-3 bg-indigo-50 rounded-lg">
          <span className="text-gray-700 font-medium">Formato Data+Hora:</span>
          <span className="text-indigo-600 font-bold text-sm">{datetimeFormat}</span>
        </div>

        {/* País */}
        <div className="flex items-center justify-between p-3 bg-pink-50 rounded-lg">
          <span className="text-gray-700 font-medium">País:</span>
          <span className="text-pink-600 font-bold">{country}</span>
        </div>

        {/* Código do País */}
        <div className="flex items-center justify-between p-3 bg-yellow-50 rounded-lg">
          <span className="text-gray-700 font-medium">Código do País:</span>
          <span className="text-yellow-600 font-bold">{countryCode}</span>
        </div>
      </div>

      {/* Exemplo de Uso em Código */}
      <div className="mt-6 p-4 bg-gray-50 rounded-lg border border-gray-200">
        <h4 className="text-sm font-semibold text-gray-700 mb-2">Exemplo de Código:</h4>
        <pre className="text-xs text-gray-600 overflow-x-auto">
{`import { useLocaleConfig } from '@/hooks/useLocaleConfig'

function MyComponent() {
  const { currency, phonePrefix, dateFormat, country } = useLocaleConfig()
  
  return (
    <div>
      <p>Moeda: {currency}</p>
      <p>Telefone: {phonePrefix} 923 456 789</p>
      <p>País: {country}</p>
    </div>
  )
}`}
        </pre>
      </div>
    </div>
  )
}

