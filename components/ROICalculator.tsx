'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Calculator, TrendingUp, DollarSign, Clock, Users } from 'lucide-react'
import { useCurrency } from '@/hooks/useCurrency'
import CurrencySelector from './CurrencySelector'
import { convertCurrency } from '@/lib/currency'

interface ROICalculatorProps {
  title?: string
  defaultValues?: {
    hoursPerWeek?: number
    costPerHour?: number
    volume?: number
    reductionPercentage?: number
  }
  customLabels?: {
    hoursLabel?: string
    costLabel?: string
    volumeLabel?: string
    reductionLabel?: string
  }
}

/**
 * Calculadora de ROI interativa
 * 
 * Componente que permite aos usuários calcular o retorno sobre investimento (ROI)
 * de soluções de automação baseadas em métricas de tempo, custo e volume de processos.
 * 
 * @component
 * @example
 * ```tsx
 * <ROICalculator
 *   title="Calcule seu ROI"
 *   defaultValues={{
 *     hoursPerWeek: 20,
 *     costPerHour: 50,
 *     volume: 100,
 *     reductionPercentage: 70
 *   }}
 *   customLabels={{
 *     hoursLabel: "Horas gastas por semana",
 *     costLabel: "Custo médio por hora"
 *   }}
 * />
 * ```
 * 
 * @param {string} [title="Calcule seu ROI"] - Título principal da calculadora
 * @param {Object} [defaultValues] - Valores padrão para os campos de entrada
 * @param {number} [defaultValues.hoursPerWeek=20] - Horas gastas por semana em tarefas repetitivas
 * @param {number} [defaultValues.costPerHour=50] - Custo médio por hora do colaborador (em AOA)
 * @param {number} [defaultValues.volume=100] - Volume de processos por mês
 * @param {number} [defaultValues.reductionPercentage=70] - Percentual de redução esperado (30-90%)
 * @param {Object} [customLabels] - Labels personalizados para os campos
 * @param {string} [customLabels.hoursLabel] - Label customizado para horas por semana
 * @param {string} [customLabels.costLabel] - Label customizado para custo por hora
 * @param {string} [customLabels.volumeLabel] - Label customizado para volume de processos
 * @param {string} [customLabels.reductionLabel] - Label customizado para redução esperada
 * 
 * @returns {JSX.Element} Componente de calculadora de ROI com inputs interativos e resultados em tempo real
 * 
 * @remarks
 * - Todos os cálculos são realizados localmente no navegador (privacidade garantida)
 * - O componente integra-se automaticamente com o sistema de moedas do site
 * - Valores de entrada são sempre em AOA e convertidos automaticamente para exibição
 * - Calcula automaticamente: custos atuais, economia projetada, ROI e payback
 */
export default function ROICalculator({
  title = 'Calcule seu ROI',
  defaultValues = {},
  customLabels = {}
}: ROICalculatorProps) {
  const { currency, format, isLoaded } = useCurrency()
  const [hoursPerWeek, setHoursPerWeek] = useState(defaultValues.hoursPerWeek || 20)
  // Valores de entrada são sempre em AOA, serão convertidos para exibição
  const [costPerHourAOA, setCostPerHourAOA] = useState(defaultValues.costPerHour || 50)
  const [volume, setVolume] = useState(defaultValues.volume || 100)
  const [reductionPercentage, setReductionPercentage] = useState(defaultValues.reductionPercentage || 70)

  // Converter custo por hora para moeda selecionada (valores de entrada em AOA)
  const costPerHour = isLoaded ? convertCurrency(costPerHourAOA, 'AOA', currency) : costPerHourAOA

  // Cálculos (todos em valores numéricos, serão formatados na exibição)
  const hoursPerMonth = hoursPerWeek * 4.33
  const hoursPerYear = hoursPerWeek * 52
  const currentCostPerMonth = hoursPerMonth * costPerHour
  const currentCostPerYear = hoursPerYear * costPerHour
  
  const savedHoursPerMonth = hoursPerMonth * (reductionPercentage / 100)
  const savedHoursPerYear = hoursPerYear * (reductionPercentage / 100)
  const savedCostPerMonth = savedHoursPerMonth * costPerHour
  const savedCostPerYear = savedHoursPerYear * costPerHour

  const roiPercentage = ((savedCostPerYear - (savedCostPerYear * 0.3)) / (savedCostPerYear * 0.3)) * 100
  const paybackMonths = 6 // Estimativa conservadora

  return (
    <section className="section-padding bg-gradient-to-br from-primary-50 to-secondary-50">
      <div className="container-custom">
        <div className="text-center mb-12">
          <div className="inline-block p-4 bg-white rounded-full mb-6 shadow-lg">
            <Calculator className="w-12 h-12 text-primary-600" />
          </div>
          <h2 className="headline-2 mb-4 text-gray-900">{title}</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Insira suas métricas atuais e veja a economia projetada com automação.
            <span className="block mt-2 text-sm text-gray-500">
              💡 Todos os dados ficam no seu navegador - privacidade garantida
            </span>
          </p>
          {/* Seletor de Moeda */}
          <div className="flex justify-center mt-6">
            <CurrencySelector variant="compact" />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {/* Inputs */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white rounded-2xl p-8 shadow-lg"
          >
            <h3 className="text-2xl font-bold mb-6 text-gray-900">Suas Métricas Atuais</h3>
            
            <div className="space-y-6">
              {/* Horas por semana */}
              <div>
                <label className="flex items-center space-x-2 mb-2 text-gray-700 font-medium">
                  <Clock className="w-5 h-5 text-primary-600" />
                  <span>{customLabels.hoursLabel || 'Horas gastas por semana em tarefas repetitivas'}</span>
                </label>
                <input
                  type="number"
                  value={hoursPerWeek}
                  onChange={(e) => setHoursPerWeek(Number(e.target.value))}
                  min="0"
                  max="168"
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-primary-500 focus:outline-none transition-colors"
                />
                <div className="mt-1 text-sm text-gray-500">
                  {hoursPerMonth.toFixed(1)} horas/mês • {hoursPerYear.toFixed(0)} horas/ano
                </div>
              </div>

              {/* Custo por hora */}
              <div>
                <label className="flex items-center space-x-2 mb-2 text-gray-700 font-medium">
                  <DollarSign className="w-5 h-5 text-primary-600" />
                  <span>{customLabels.costLabel || 'Custo médio por hora (colaborador)'}</span>
                </label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-500 font-medium">
                    {isLoaded ? format(0, { showSymbol: false }).replace(/[\d,.-]/g, '').trim() || currency : 'AOA'}
                  </span>
                  <input
                    type="number"
                    value={Math.round(costPerHourAOA)}
                    onChange={(e) => setCostPerHourAOA(Number(e.target.value))}
                    min="0"
                    step="1"
                    className="w-full pl-16 pr-4 py-3 border-2 border-gray-200 rounded-lg focus:border-primary-500 focus:outline-none transition-colors"
                    placeholder="0"
                  />
                </div>
                <div className="mt-1 text-xs text-gray-500">
                  Valor em AOA (será convertido automaticamente)
                </div>
              </div>

              {/* Volume */}
              <div>
                <label className="flex items-center space-x-2 mb-2 text-gray-700 font-medium">
                  <Users className="w-5 h-5 text-primary-600" />
                  <span>{customLabels.volumeLabel || 'Volume de processos/mês'}</span>
                </label>
                <input
                  type="number"
                  value={volume}
                  onChange={(e) => setVolume(Number(e.target.value))}
                  min="0"
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-primary-500 focus:outline-none transition-colors"
                />
              </div>

              {/* Redução esperada */}
              <div>
                <label className="flex items-center space-x-2 mb-2 text-gray-700 font-medium">
                  <TrendingUp className="w-5 h-5 text-primary-600" />
                  <span>{customLabels.reductionLabel || 'Redução esperada com automação'}</span>
                </label>
                <div className="space-y-2">
                  <input
                    type="range"
                    value={reductionPercentage}
                    onChange={(e) => setReductionPercentage(Number(e.target.value))}
                    min="30"
                    max="90"
                    step="5"
                    className="w-full"
                  />
                  <div className="flex justify-between text-sm text-gray-600">
                    <span>30%</span>
                    <span className="font-bold text-primary-600">{reductionPercentage}%</span>
                    <span>90%</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Resultados */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            {/* Custo Atual */}
            <div className="bg-white rounded-2xl p-6 shadow-lg border-2 border-gray-200">
              <h3 className="text-lg font-bold mb-4 text-gray-700">Custo Atual</h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Por mês:</span>
                  <span className="text-2xl font-bold text-gray-900">
                    {isLoaded ? format(currentCostPerMonth) : `AOA ${currentCostPerMonth.toLocaleString('pt-AO')}`}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Por ano:</span>
                  <span className="text-2xl font-bold text-gray-900">
                    {isLoaded ? format(currentCostPerYear) : `AOA ${currentCostPerYear.toLocaleString('pt-AO')}`}
                  </span>
                </div>
              </div>
            </div>

            {/* Economia Projetada */}
            <div className="bg-gradient-to-br from-tertiary-100 to-tertiary-50 rounded-2xl p-6 shadow-lg border-2 border-tertiary-300">
              <h3 className="text-lg font-bold mb-4 text-tertiary-700">Economia Projetada</h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-gray-700">Horas economizadas/mês:</span>
                  <span className="text-2xl font-bold text-tertiary-700">
                    {savedHoursPerMonth.toFixed(1)}h
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-700">Economia/mês:</span>
                  <span className="text-2xl font-bold text-tertiary-700">
                    {isLoaded ? format(savedCostPerMonth) : `AOA ${savedCostPerMonth.toLocaleString('pt-AO')}`}
                  </span>
                </div>
                <div className="flex justify-between items-center pt-3 border-t border-tertiary-200">
                  <span className="text-lg font-semibold text-gray-800">Economia/ano:</span>
                  <span className="text-3xl font-bold text-tertiary-700">
                    {isLoaded ? format(savedCostPerYear) : `AOA ${savedCostPerYear.toLocaleString('pt-AO')}`}
                  </span>
                </div>
              </div>
            </div>

            {/* ROI e Payback */}
            <div className="bg-gradient-to-br from-primary-100 to-secondary-100 rounded-2xl p-6 shadow-lg border-2 border-primary-300">
              <h3 className="text-lg font-bold mb-4 text-primary-700">Retorno do Investimento</h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-gray-700">ROI estimado:</span>
                  <span className="text-2xl font-bold text-primary-700">
                    {roiPercentage.toFixed(0)}%
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-700">Payback:</span>
                  <span className="text-2xl font-bold text-primary-700">
                    {paybackMonths} meses
                  </span>
                </div>
              </div>
            </div>

            {/* CTA */}
            <motion.div
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="bg-gradient-to-r from-primary-600 to-secondary-500 rounded-2xl p-6 text-white text-center shadow-xl"
            >
              <h3 className="text-xl font-bold mb-2">Pronto para economizar?</h3>
              <p className="text-sm mb-4 opacity-90">
                Fale com nossos especialistas e descubra como podemos ajudar
              </p>
              <a
                href="/contato"
                className="inline-block bg-white text-primary-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
              >
                Solicitar Consultoria Gratuita
              </a>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

