'use client'

import { motion } from 'framer-motion'
import { CheckCircle, XCircle, TrendingUp, Clock, DollarSign, AlertCircle, Smile } from 'lucide-react'
import { useCurrency } from '@/hooks/useCurrency'

interface Metric {
  label: string
  traditional: string | number
  automated: string | number
  improvement?: string
  icon?: 'time' | 'cost' | 'error' | 'satisfaction'
}

interface ComparisonTableProps {
  title?: string
  description?: string
  metrics: Metric[]
  traditionalLabel?: string
  automatedLabel?: string
}

export default function ComparisonTable({
  title = 'Processo Tradicional vs Automatizado',
  description,
  metrics,
  traditionalLabel = 'Processo Tradicional',
  automatedLabel = 'Processo Automatizado'
}: ComparisonTableProps) {
  const { format, isLoaded } = useCurrency()

  const getIcon = (icon?: string) => {
    switch (icon) {
      case 'time':
        return <Clock className="w-5 h-5" />
      case 'cost':
        return <DollarSign className="w-5 h-5" />
      case 'error':
        return <AlertCircle className="w-5 h-5" />
      case 'satisfaction':
        return <Smile className="w-5 h-5" />
      default:
        return <TrendingUp className="w-5 h-5" />
    }
  }

  const formatValue = (value: string | number, isMonetary: boolean = false): string => {
    if (typeof value === 'number') {
      // Se for valor monetário e hook estiver carregado, usar formatação de moeda
      if (isMonetary && isLoaded) {
        // Assumir que valores monetários estão em AOA e converter
        return format(value)
      }
      return value.toLocaleString('pt-AO')
    }
    return value
  }

  // Detectar se uma métrica é monetária (tem ícone de custo)
  const isMonetaryMetric = (icon?: string) => icon === 'cost'

  return (
    <section className="section-padding bg-gray-50">
      <div className="container-custom">
        <div className="text-center mb-12">
          <h2 className="headline-2 mb-4 text-gray-900">{title}</h2>
          {description && (
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">{description}</p>
          )}
        </div>

        <div className="max-w-5xl mx-auto">
          <div className="bg-white rounded-2xl shadow-2xl overflow-hidden border-2 border-gray-200">
            {/* Header */}
            <div className="grid grid-cols-3 gap-4 bg-gradient-to-r from-gray-100 to-gray-50 p-6 border-b-2 border-gray-200">
              <div className="font-bold text-gray-900">Métrica</div>
              <div className="text-center font-bold text-red-600">{traditionalLabel}</div>
              <div className="text-center font-bold text-tertiary-600">{automatedLabel}</div>
            </div>

            {/* Rows */}
            <div className="divide-y divide-gray-200">
              {metrics.map((metric, index) => {
                const isImprovement = metric.improvement && !metric.improvement.startsWith('-')
                
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="grid grid-cols-3 gap-4 p-6 hover:bg-gray-50 transition-colors"
                  >
                    {/* Label */}
                    <div className="flex items-center space-x-3">
                      {metric.icon && (
                        <div className="text-primary-600">
                          {getIcon(metric.icon)}
                        </div>
                      )}
                      <span className="font-semibold text-gray-900">{metric.label}</span>
                    </div>

                    {/* Traditional */}
                    <div className="flex items-center justify-center">
                      <div className="flex flex-col items-center">
                        <div className="text-lg font-bold text-red-600">
                          {formatValue(metric.traditional, isMonetaryMetric(metric.icon))}
                        </div>
                        <XCircle className="w-5 h-5 text-red-400 mt-1" />
                      </div>
                    </div>

                    {/* Automated */}
                    <div className="flex items-center justify-center">
                      <div className="flex flex-col items-center">
                        <div className="text-lg font-bold text-tertiary-600">
                          {formatValue(metric.automated, isMonetaryMetric(metric.icon))}
                        </div>
                        {metric.improvement && (
                          <div className={`flex items-center space-x-1 mt-1 ${
                            isImprovement ? 'text-tertiary-600' : 'text-accent-600'
                          }`}>
                            <TrendingUp className="w-4 h-4" />
                            <span className="text-xs font-semibold">{metric.improvement}</span>
                          </div>
                        )}
                        <CheckCircle className="w-5 h-5 text-tertiary-500 mt-1" />
                      </div>
                    </div>
                  </motion.div>
                )
              })}
            </div>

            {/* Footer Summary */}
            <div className="bg-gradient-to-r from-primary-50 to-secondary-50 p-6 border-t-2 border-primary-200">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-bold text-lg text-gray-900 mb-2">Resultado Final</h3>
                  <p className="text-gray-700">
                    O processo automatizado oferece melhorias significativas em todas as métricas,
                    resultando em maior eficiência, economia e satisfação.
                  </p>
                </div>
                <div className="text-right">
                  <div className="text-3xl font-bold text-tertiary-600 mb-1">
                    {metrics.filter(m => m.improvement).length}/{metrics.length}
                  </div>
                  <div className="text-sm text-gray-600">Métricas Melhoradas</div>
                </div>
              </div>
            </div>
          </div>

          {/* Visual Comparison Bars */}
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
            {metrics.slice(0, 4).map((metric, index) => {
              const traditionalNum = typeof metric.traditional === 'number' 
                ? metric.traditional 
                : parseFloat(String(metric.traditional).replace(/[^\d.]/g, '')) || 100
              const automatedNum = typeof metric.automated === 'number'
                ? metric.automated
                : parseFloat(String(metric.automated).replace(/[^\d.]/g, '')) || 50
              
              const maxValue = Math.max(traditionalNum, automatedNum)
              const traditionalPercent = (traditionalNum / maxValue) * 100
              const automatedPercent = (automatedNum / maxValue) * 100

              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white rounded-xl p-6 border-2 border-gray-200"
                >
                  <h4 className="font-bold mb-4 text-gray-900">{metric.label}</h4>
                  <div className="space-y-3">
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-red-600 font-semibold">{traditionalLabel}</span>
                        <span className="text-gray-600">{formatValue(metric.traditional, isMonetaryMetric(metric.icon))}</span>
                      </div>
                      <div className="h-4 bg-gray-200 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${traditionalPercent}%` }}
                          viewport={{ once: true }}
                          transition={{ delay: index * 0.1 + 0.3, duration: 0.8 }}
                          className="h-full bg-gradient-to-r from-red-400 to-red-600"
                        />
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-tertiary-600 font-semibold">{automatedLabel}</span>
                        <span className="text-gray-600">{formatValue(metric.automated, isMonetaryMetric(metric.icon))}</span>
                      </div>
                      <div className="h-4 bg-gray-200 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${automatedPercent}%` }}
                          viewport={{ once: true }}
                          transition={{ delay: index * 0.1 + 0.5, duration: 0.8 }}
                          className="h-full bg-gradient-to-r from-tertiary-400 to-tertiary-600"
                        />
                      </div>
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

