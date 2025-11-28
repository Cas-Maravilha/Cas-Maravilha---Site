'use client'

import { useTranslations } from 'next-intl'
import LocaleConfigExample from '@/components/LocaleConfigExample'
import { PhoneFormatterExample, DateFormatterExample, CurrencyPreviewExample, LocaleComparisonExample } from '@/components/InteractiveExamples'
import { motion } from 'framer-motion'
import { Code, Globe, Settings, BookOpen, Zap } from 'lucide-react'

export default function ExemplosPage() {
  const t = useTranslations('common')

  return (
    <div className="pt-20 min-h-screen bg-gradient-to-br from-gray-50 to-primary-50">
      <div className="container-custom py-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900">
            Exemplos de Configurações de Locale
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Demonstração prática de como usar as configurações de locale no projeto
          </p>
        </motion.div>

        {/* Componente de Exemplo Principal */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-12"
        >
          <LocaleConfigExample />
        </motion.div>

        {/* Exemplos Interativos */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mb-12"
        >
          <div className="flex items-center space-x-3 mb-6">
            <Zap className="w-6 h-6 text-primary-600" />
            <h2 className="text-3xl font-bold text-gray-900">Exemplos Interativos</h2>
          </div>
          <p className="text-gray-600 mb-8 max-w-2xl">
            Experimente os formatadores interativos abaixo. Todos os valores são formatados automaticamente baseados no locale atual.
          </p>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            <PhoneFormatterExample />
            <DateFormatterExample />
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            <CurrencyPreviewExample />
            <LocaleComparisonExample />
          </div>
        </motion.div>

        {/* Seção de Documentação */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {/* Card 1: Hook */}
          <div className="bg-white rounded-lg shadow-lg p-6 border border-gray-200">
            <div className="flex items-center space-x-3 mb-4">
              <Code className="w-6 h-6 text-primary-600" />
              <h3 className="text-xl font-bold text-gray-900">Hook useLocaleConfig</h3>
            </div>
            <p className="text-gray-600 mb-4">
              Hook React para acessar todas as configurações do locale atual de forma simples e direta.
            </p>
            <pre className="bg-gray-50 p-3 rounded text-xs overflow-x-auto">
{`import { useLocaleConfig } 
  from '@/hooks/useLocaleConfig'

const { currency, 
  phonePrefix } = 
  useLocaleConfig()`}
            </pre>
          </div>

          {/* Card 2: Funções Utilitárias */}
          <div className="bg-white rounded-lg shadow-lg p-6 border border-gray-200">
            <div className="flex items-center space-x-3 mb-4">
              <Settings className="w-6 h-6 text-secondary-600" />
              <h3 className="text-xl font-bold text-gray-900">Funções Utilitárias</h3>
            </div>
            <p className="text-gray-600 mb-4">
              Funções para formatar telefone, data e obter moeda padrão baseadas no locale.
            </p>
            <pre className="bg-gray-50 p-3 rounded text-xs overflow-x-auto">
{`import { formatPhone, 
  formatDate } from 
  '@/lib/localeConfig'

formatPhone('923456789', locale)
formatDate(new Date(), locale)`}
            </pre>
          </div>

          {/* Card 3: Documentação */}
          <div className="bg-white rounded-lg shadow-lg p-6 border border-gray-200">
            <div className="flex items-center space-x-3 mb-4">
              <BookOpen className="w-6 h-6 text-accent-600" />
              <h3 className="text-xl font-bold text-gray-900">Documentação</h3>
            </div>
            <p className="text-gray-600 mb-4">
              Guia completo com exemplos práticos e casos de uso para todas as funcionalidades.
            </p>
            <a
              href="/docs/LOCALE_CONFIG.md"
              className="inline-flex items-center space-x-2 text-primary-600 hover:text-primary-700 font-medium"
            >
              <span>Ver Documentação</span>
              <Globe className="w-4 h-4" />
            </a>
          </div>
        </motion.div>

        {/* Exemplo de Código Completo */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-12 bg-white rounded-lg shadow-lg p-8 border border-gray-200"
        >
          <h2 className="text-2xl font-bold mb-6 text-gray-900">Exemplo Completo de Uso</h2>
          <pre className="bg-gray-900 text-gray-100 p-6 rounded-lg overflow-x-auto text-sm">
{`import { useLocaleConfig } from '@/hooks/useLocaleConfig'
import { formatPhone, formatDate } from '@/lib/localeConfig'
import { useLocale } from 'next-intl'
import type { Locale } from '@/i18n'

function MyComponent() {
  const locale = useLocale() as Locale
  const { currency, phonePrefix, dateFormat, country } = useLocaleConfig()
  
  // Formatar telefone
  const formattedPhone = formatPhone('923456789', locale)
  
  // Formatar data
  const formattedDate = formatDate(new Date(), locale)
  
  return (
    <div>
      <p>Moeda: {currency}</p>
      <p>Telefone: {formattedPhone}</p>
      <p>Data: {formattedDate}</p>
      <p>País: {country}</p>
    </div>
  )
}`}
          </pre>
        </motion.div>
      </div>
    </div>
  )
}

