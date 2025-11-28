'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronRight, CheckCircle, ArrowRight } from 'lucide-react'

interface Step {
  id: string
  title: string
  description: string
  details: string[]
  icon?: React.ReactNode
}

interface HowItWorksProps {
  title?: string
  steps: Step[]
  beforeLabel?: string
  afterLabel?: string
}

/**
 * Visualização passo-a-passo interativa do processo
 * 
 * Componente que mostra a transformação de um processo manual em automação,
 * com visualização timeline interativa. Permite expandir cada passo para
 * ver detalhes adicionais.
 * 
 * @component
 * @example
 * ```tsx
 * <HowItWorks
 *   title="Como Funciona"
 *   steps={[
 *     {
 *       id: '1',
 *       title: 'Análise',
 *       description: 'Analisamos seus processos atuais',
 *       details: ['Mapeamento completo', 'Identificação de gargalos']
 *     },
 *     {
 *       id: '2',
 *       title: 'Automação',
 *       description: 'Criamos a solução automatizada',
 *       details: ['Desenvolvimento customizado', 'Testes rigorosos']
 *     }
 *   ]}
 *   beforeLabel="Processo Manual"
 *   afterLabel="Resultados"
 * />
 * ```
 * 
 * @param {string} [title="Como Funciona"] - Título da seção
 * @param {Step[]} steps - Array de passos do processo
 * @param {string} steps[].id - ID único do passo
 * @param {string} steps[].title - Título do passo
 * @param {string} steps[].description - Descrição breve do passo
 * @param {string[]} steps[].details - Lista de detalhes adicionais
 * @param {React.ReactNode} [steps[].icon] - Ícone opcional do passo
 * @param {string} [beforeLabel="Processo Manual"] - Label para estado inicial
 * @param {string} [afterLabel="Resultados"] - Label para estado final
 * 
 * @returns {JSX.Element} Timeline interativa com processo manual → automação → resultados
 * 
 * @remarks
 * - Layout em 3 colunas: Antes → Automação → Depois
 * - Passos são clicáveis e expansíveis
 * - Animações suaves ao expandir/colapsar
 * - Linha de conexão visual entre estados
 * - Descrição expandida aparece abaixo quando um passo é selecionado
 * - Design responsivo com grid adaptativo
 */
export default function HowItWorks({ 
  title = 'Como Funciona',
  steps,
  beforeLabel = 'Processo Manual',
  afterLabel = 'Resultados'
}: HowItWorksProps) {
  const [activeStep, setActiveStep] = useState<string | null>(null)
  const [expandedStep, setExpandedStep] = useState<string | null>(null)

  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <h2 className="headline-2 text-center mb-12 text-gray-900">
          {title}
        </h2>

        {/* Timeline Visual */}
        <div className="relative mb-16">
          {/* Linha de conexão */}
          <div className="absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-primary-200 via-secondary-200 to-tertiary-200 transform -translate-y-1/2 hidden md:block" />
          
          <div className="relative grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Antes - Processo Manual */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="bg-gray-100 rounded-2xl p-6 border-2 border-dashed border-gray-300">
                <div className="text-center">
                  <div className="w-16 h-16 bg-gray-400 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl">📋</span>
                  </div>
                  <h3 className="font-bold text-lg mb-2 text-gray-700">{beforeLabel}</h3>
                  <p className="text-sm text-gray-600">Tarefas repetitivas e manuais</p>
                </div>
              </div>
            </motion.div>

            {/* Meio - Automação (Steps) */}
            <div className="relative">
              <div className="bg-gradient-to-br from-primary-50 to-secondary-50 rounded-2xl p-6 border-2 border-primary-200">
                <h3 className="font-bold text-lg mb-4 text-center text-primary-700">Automação</h3>
                <div className="space-y-3">
                  {steps.map((step, index) => (
                    <motion.button
                      key={step.id}
                      onClick={() => {
                        setActiveStep(step.id)
                        setExpandedStep(expandedStep === step.id ? null : step.id)
                      }}
                      className={`w-full text-left p-3 rounded-lg transition-all ${
                        activeStep === step.id
                          ? 'bg-primary-600 text-white shadow-lg'
                          : 'bg-white hover:bg-primary-50 border border-primary-200'
                      }`}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          <span className="font-semibold text-sm">
                            {index + 1}. {step.title}
                          </span>
                        </div>
                        <ChevronRight 
                          className={`w-4 h-4 transition-transform ${
                            expandedStep === step.id ? 'rotate-90' : ''
                          }`}
                        />
                      </div>
                      
                      <AnimatePresence>
                        {expandedStep === step.id && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="mt-3 pt-3 border-t border-primary-200"
                          >
                            <p className="text-sm mb-2">{step.description}</p>
                            {step.details.length > 0 && (
                              <ul className="space-y-1">
                                {step.details.map((detail, i) => (
                                  <li key={i} className="text-xs flex items-start space-x-2">
                                    <CheckCircle className="w-3 h-3 mt-0.5 flex-shrink-0" />
                                    <span>{detail}</span>
                                  </li>
                                ))}
                              </ul>
                            )}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.button>
                  ))}
                </div>
              </div>
            </div>

            {/* Depois - Resultados */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="bg-gradient-to-br from-tertiary-100 to-tertiary-50 rounded-2xl p-6 border-2 border-tertiary-300">
                <div className="text-center">
                  <div className="w-16 h-16 bg-tertiary-500 rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckCircle className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="font-bold text-lg mb-2 text-tertiary-700">{afterLabel}</h3>
                  <p className="text-sm text-gray-600">Eficiência e economia comprovadas</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Descrição Expandida dos Steps */}
        <AnimatePresence>
          {expandedStep && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              className="mt-8 bg-gradient-to-br from-primary-50 to-secondary-50 rounded-2xl p-8 border border-primary-200"
            >
              {steps
                .filter(step => step.id === expandedStep)
                .map(step => (
                  <div key={step.id}>
                    <h3 className="text-2xl font-bold mb-4 text-primary-700">{step.title}</h3>
                    <p className="text-gray-700 mb-4 leading-relaxed">{step.description}</p>
                    {step.details.length > 0 && (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {step.details.map((detail, i) => (
                          <div key={i} className="flex items-start space-x-2">
                            <CheckCircle className="w-5 h-5 text-tertiary-500 mt-0.5 flex-shrink-0" />
                            <span className="text-gray-700">{detail}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}

