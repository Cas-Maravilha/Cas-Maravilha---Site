'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Play, Pause, RefreshCw, Zap, BarChart3, Workflow, MessageSquare } from 'lucide-react'

interface LiveDemoProps {
  type: 'chatbot' | 'dashboard' | 'workflow'
  title?: string
  description?: string
}

/**
 * Demonstração interativa ao vivo
 * 
 * Componente que exibe demonstrações interativas de diferentes tipos de soluções:
 * chatbot, dashboard de analytics ou workflow de automação. Permite controlar
 * a reprodução e visualizar o funcionamento em tempo real.
 * 
 * @component
 * @example
 * ```tsx
 * <LiveDemo
 *   type="chatbot"
 *   title="Chatbot Funcional"
 *   description="Experimente nosso chatbot inteligente em ação"
 * />
 * 
 * <LiveDemo
 *   type="dashboard"
 *   title="Dashboard de Analytics"
 *   description="Visualize métricas em tempo real"
 * />
 * 
 * <LiveDemo
 *   type="workflow"
 *   title="Workflow de Automação"
 *   description="Veja como processos são automatizados"
 * />
 * ```
 * 
 * @param {'chatbot' | 'dashboard' | 'workflow'} type - Tipo de demonstração
 * @param {string} [title] - Título customizado (usa padrão se não fornecido)
 * @param {string} [description] - Descrição customizada (usa padrão se não fornecido)
 * 
 * @returns {JSX.Element} Demonstração interativa com controles de reprodução
 * 
 * @remarks
 * - Demonstrações pré-configuradas para cada tipo
 * - Controles: Play, Pause, Reset
 * - Animações sequenciais para chatbot e workflow
 * - Métricas dinâmicas para dashboard
 * - Visualização passo-a-passo com delays realistas
 * - Design responsivo e acessível
 * 
 * @demoTypes
 * - **chatbot**: Conversa simulada entre usuário e bot
 * - **dashboard**: Métricas e gráficos de analytics
 * - **workflow**: Processo de automação passo-a-passo
 */
export default function LiveDemo({ 
  type, 
  title,
  description 
}: LiveDemoProps) {
  const [isRunning, setIsRunning] = useState(false)
  const [currentStep, setCurrentStep] = useState(0)

  const demos = {
    chatbot: {
      title: title || 'Chatbot Funcional',
      description: description || 'Experimente nosso chatbot inteligente em ação',
      steps: [
        { message: 'Olá! Como posso ajudar você hoje?', sender: 'bot' },
        { message: 'Quero saber sobre automação de processos', sender: 'user' },
        { message: 'Excelente! Nossa solução de automação pode reduzir até 80% do tempo gasto em tarefas repetitivas. Gostaria de saber mais sobre algum processo específico?', sender: 'bot' },
        { message: 'Sim, processos de RH', sender: 'user' },
        { message: 'Perfeito! Para processos de RH, oferecemos automação de recrutamento, onboarding, folha de pagamento e muito mais. Posso agendar uma consultoria gratuita?', sender: 'bot' },
      ]
    },
    dashboard: {
      title: title || 'Dashboard de Analytics',
      description: description || 'Visualize métricas em tempo real',
      metrics: [
        { label: 'Processos Automatizados', value: '1,247', change: '+23%', trend: 'up' },
        { label: 'Tempo Economizado', value: '342h', change: '+18%', trend: 'up' },
        { label: 'Taxa de Erro', value: '0.2%', change: '-85%', trend: 'down' },
        { label: 'ROI', value: '4.2x', change: '+15%', trend: 'up' },
      ],
      chartData: [
        { month: 'Jan', value: 45 },
        { month: 'Fev', value: 52 },
        { month: 'Mar', value: 48 },
        { month: 'Abr', value: 61 },
        { month: 'Mai', value: 67 },
        { month: 'Jun', value: 73 },
      ]
    },
    workflow: {
      title: title || 'Workflow em Ação',
      description: description || 'Veja como dados são processados automaticamente',
      steps: [
        { name: 'Recebimento', status: 'completed', time: '0.5s' },
        { name: 'Validação', status: 'completed', time: '1.2s' },
        { name: 'Processamento', status: 'processing', time: '2.1s' },
        { name: 'Notificação', status: 'pending', time: '-' },
        { name: 'Finalização', status: 'pending', time: '-' },
      ]
    }
  }

  const demo = demos[type]

  const handleStart = () => {
    setIsRunning(true)
    if (type === 'chatbot' && 'steps' in demo) {
      let step = 0
      const interval = setInterval(() => {
        step++
        if (step < demo.steps.length) {
          setCurrentStep(step)
        } else {
          clearInterval(interval)
          setIsRunning(false)
        }
      }, 2000)
    } else if (type === 'workflow' && 'steps' in demo) {
      let step = 0
      const interval = setInterval(() => {
        step++
        if (step < demo.steps.length) {
          setCurrentStep(step)
        } else {
          clearInterval(interval)
          setIsRunning(false)
        }
      }, 1500)
    }
  }

  const handleReset = () => {
    setIsRunning(false)
    setCurrentStep(0)
  }

  return (
    <section className="section-padding bg-gradient-to-br from-primary-50 to-secondary-50">
      <div className="container-custom">
        <div className="text-center mb-8">
          <h2 className="headline-2 mb-4 text-gray-900">{demo.title}</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">{demo.description}</p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-2xl shadow-2xl p-8 border-2 border-primary-200">
            {/* Chatbot Demo */}
            {type === 'chatbot' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center space-x-2">
                    <MessageSquare className="w-6 h-6 text-primary-600" />
                    <span className="font-semibold text-gray-900">Chatbot IA</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-tertiary-500 rounded-full animate-pulse"></div>
                    <span className="text-sm text-gray-600">Online</span>
                  </div>
                </div>
                
                <div className="bg-gray-50 rounded-xl p-6 min-h-[400px] space-y-4">
                  <AnimatePresence>
                    {type === 'chatbot' && 'steps' in demo && (demo.steps as Array<{ message: string; sender: string }>).slice(0, currentStep + 1).map((step, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className={`flex ${step.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                      >
                        <div className={`max-w-[80%] rounded-2xl px-4 py-3 ${
                          step.sender === 'user' 
                            ? 'bg-primary-600 text-white' 
                            : 'bg-white border-2 border-gray-200 text-gray-900'
                        }`}>
                          <p className="text-sm">{step.message}</p>
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>

                <div className="flex items-center justify-center space-x-4 mt-6">
                  {!isRunning ? (
                    <button
                      onClick={handleStart}
                      className="btn-primary flex items-center space-x-2"
                    >
                      <Play className="w-5 h-5" />
                      <span>Iniciar Demo</span>
                    </button>
                  ) : (
                    <button
                      onClick={handleReset}
                      className="btn-secondary flex items-center space-x-2"
                    >
                      <RefreshCw className="w-5 h-5" />
                      <span>Reiniciar</span>
                    </button>
                  )}
                </div>
              </div>
            )}

            {/* Dashboard Demo */}
            {type === 'dashboard' && (
              <div className="space-y-6">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {type === 'dashboard' && 'metrics' in demo && demo.metrics.map((metric, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: index * 0.1 }}
                      className="bg-gradient-to-br from-primary-50 to-secondary-50 rounded-xl p-4 border border-primary-200"
                    >
                      <div className="text-sm text-gray-600 mb-1">{metric.label}</div>
                      <div className="text-2xl font-bold text-gray-900 mb-1">{metric.value}</div>
                      <div className={`text-xs font-semibold flex items-center space-x-1 ${
                        metric.trend === 'up' ? 'text-tertiary-600' : 'text-accent-600'
                      }`}>
                        <span>{metric.change}</span>
                        <BarChart3 className="w-3 h-3" />
                      </div>
                    </motion.div>
                  ))}
                </div>

                <div className="bg-gray-50 rounded-xl p-6">
                  <h3 className="font-bold mb-4 text-gray-900">Evolução Mensal</h3>
                  <div className="flex items-end justify-between h-48 space-x-2">
                    {type === 'dashboard' && 'chartData' in demo && demo.chartData.map((data, index) => (
                      <motion.div
                        key={index}
                        initial={{ height: 0 }}
                        animate={{ height: `${(data.value / 80) * 100}%` }}
                        transition={{ delay: index * 0.1, duration: 0.5 }}
                        className="flex-1 bg-gradient-to-t from-primary-600 to-secondary-500 rounded-t-lg flex flex-col items-center justify-end pb-2"
                      >
                        <span className="text-xs text-white font-semibold mb-1">{data.value}</span>
                        <span className="text-xs text-gray-600">{data.month}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Workflow Demo */}
            {type === 'workflow' && (
              <div className="space-y-6">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center space-x-2">
                    <Workflow className="w-6 h-6 text-primary-600" />
                    <span className="font-semibold text-gray-900">Processamento Automatizado</span>
                  </div>
                  {!isRunning ? (
                    <button
                      onClick={handleStart}
                      className="btn-primary flex items-center space-x-2"
                    >
                      <Play className="w-5 h-5" />
                      <span>Iniciar Processo</span>
                    </button>
                  ) : (
                    <button
                      onClick={handleReset}
                      className="btn-secondary flex items-center space-x-2"
                    >
                      <RefreshCw className="w-5 h-5" />
                      <span>Reiniciar</span>
                    </button>
                  )}
                </div>

                <div className="space-y-4">
                  {type === 'workflow' && 'steps' in demo && (demo.steps as Array<{ name: string; status: string; time: string }>).map((step, index) => {
                    const isActive = index <= currentStep
                    const isProcessing = step.status === 'processing' && isActive
                    
                    return (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0.5 }}
                        animate={{ 
                          opacity: isActive ? 1 : 0.5,
                          scale: isProcessing ? 1.02 : 1
                        }}
                        className={`flex items-center space-x-4 p-4 rounded-xl border-2 transition-all ${
                          isActive 
                            ? 'bg-primary-50 border-primary-300' 
                            : 'bg-gray-50 border-gray-200'
                        }`}
                      >
                        <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold ${
                          step.status === 'completed' 
                            ? 'bg-tertiary-500 text-white' 
                            : step.status === 'processing'
                            ? 'bg-secondary-500 text-white animate-pulse'
                            : 'bg-gray-300 text-gray-600'
                        }`}>
                          {step.status === 'completed' ? '✓' : index + 1}
                        </div>
                        <div className="flex-1">
                          <div className="font-semibold text-gray-900">{step.name}</div>
                          <div className="text-sm text-gray-600">Tempo: {step.time}</div>
                        </div>
                        {isProcessing && (
                          <Zap className="w-5 h-5 text-secondary-500 animate-pulse" />
                        )}
                      </motion.div>
                    )
                  })}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

