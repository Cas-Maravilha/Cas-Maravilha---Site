'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight, ArrowLeft, CheckCircle, AlertCircle, Send } from 'lucide-react'

interface FormStep {
  id: string
  title: string
  fields: FormField[]
  validation?: (data: Record<string, any>) => { isValid: boolean; errors: Record<string, string> }
}

interface FormField {
  name: string
  label: string
  type: 'text' | 'email' | 'tel' | 'select' | 'textarea'
  required?: boolean
  placeholder?: string
  options?: string[]
  autocomplete?: string
  validation?: (value: string) => string | null
}

interface MultiStepFormProps {
  steps: FormStep[]
  onSubmit: (data: Record<string, any>) => Promise<void>
  className?: string
}

/**
 * Formulário multi-step otimizado para mobile
 * 
 * Componente de formulário dividido em múltiplas etapas para melhorar
 * a experiência do usuário, especialmente em dispositivos móveis. Inclui
 * validação em tempo real, feedback visual e navegação intuitiva.
 * 
 * @component
 * @example
 * ```tsx
 * <MultiStepForm
 *   steps={[
 *     {
 *       id: 'personal',
 *       title: 'Informações Pessoais',
 *       fields: [
 *         { name: 'name', label: 'Nome', type: 'text', required: true },
 *         { name: 'email', label: 'Email', type: 'email', required: true }
 *       ]
 *     },
 *     {
 *       id: 'company',
 *       title: 'Informações da Empresa',
 *       fields: [
 *         { name: 'company', label: 'Empresa', type: 'text', required: true }
 *       ]
 *     }
 *   ]}
 *   onSubmit={async (data) => {
 *     await submitForm(data)
 *   }}
 * />
 * ```
 * 
 * @param {FormStep[]} steps - Array de etapas do formulário
 * @param {string} steps[].id - ID único da etapa
 * @param {string} steps[].title - Título da etapa
 * @param {FormField[]} steps[].fields - Campos da etapa
 * @param {Function} [steps[].validation] - Função de validação customizada para a etapa
 * @param {Function} onSubmit - Callback executado ao submeter o formulário completo
 * @param {string} [className=""] - Classes CSS adicionais
 * 
 * @returns {JSX.Element} Formulário multi-step com navegação e validação
 * 
 * @remarks
 * - Previne fadiga do usuário dividindo formulários longos
 * - Validação em tempo real com feedback imediato
 * - Erros explicativos e acessíveis
 * - Touch-friendly (botões mínimo 44x44px)
 * - Animações suaves entre etapas
 * - Indicador de progresso visual
 * - Suporta campos: text, email, tel, select, textarea
 * 
 * @features
 * - Validação por campo e por etapa
 * - Navegação anterior/próximo com validação
 * - Estado de submissão com feedback visual
 * - Mensagens de sucesso/erro
 * - Preservação de dados entre etapas
 */
export default function MultiStepForm({ steps, onSubmit, className = '' }: MultiStepFormProps) {
  const [currentStep, setCurrentStep] = useState(0)
  const [formData, setFormData] = useState<Record<string, any>>({})
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle')

  const currentStepData = steps[currentStep]
  const isFirstStep = currentStep === 0
  const isLastStep = currentStep === steps.length - 1

  const validateField = (name: string, value: string): string | null => {
    const field = currentStepData.fields.find((f) => f.name === name)
    if (!field) return null

    // Validação required
    if (field.required && !value.trim()) {
      return `${field.label} é obrigatório`
    }

    // Validação customizada
    if (field.validation) {
      return field.validation(value)
    }

    // Validações padrão por tipo
    if (field.type === 'email' && value) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
      if (!emailRegex.test(value)) {
        return 'Email inválido'
      }
    }

    if (field.type === 'tel' && value) {
      const phoneRegex = /^[\d\s\-\+\(\)]+$/
      if (!phoneRegex.test(value)) {
        return 'Telefone inválido'
      }
    }

    return null
  }

  const handleChange = (name: string, value: string) => {
    setFormData({ ...formData, [name]: value })
    
    // Validação em tempo real
    const error = validateField(name, value)
    if (error) {
      setErrors({ ...errors, [name]: error })
    } else {
      const newErrors = { ...errors }
      delete newErrors[name]
      setErrors(newErrors)
    }
  }

  const validateStep = (): boolean => {
    const stepErrors: Record<string, string> = {}
    
    currentStepData.fields.forEach((field) => {
      const value = formData[field.name] || ''
      const error = validateField(field.name, value)
      if (error) {
        stepErrors[field.name] = error
      }
    })

    // Validação customizada do step
    if (currentStepData.validation) {
      const { errors: customErrors } = currentStepData.validation(formData)
      Object.assign(stepErrors, customErrors)
    }

    setErrors(stepErrors)
    return Object.keys(stepErrors).length === 0
  }

  const handleNext = () => {
    if (validateStep()) {
      setCurrentStep((prev) => Math.min(prev + 1, steps.length - 1))
    }
  }

  const handlePrevious = () => {
    setCurrentStep((prev) => Math.max(prev - 1, 0))
  }

  const handleSubmit = async () => {
    if (!validateStep()) return

    setIsSubmitting(true)
    setSubmitStatus('idle')

    try {
      await onSubmit(formData)
      setSubmitStatus('success')
    } catch (error) {
      setSubmitStatus('error')
    } finally {
      setIsSubmitting(false)
    }
  }

  const progress = ((currentStep + 1) / steps.length) * 100

  return (
    <div className={`bg-white rounded-xl shadow-lg p-6 md:p-8 ${className}`}>
      {/* Progress Bar */}
      <div className="mb-8">
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm font-semibold text-gray-700">
            Passo {currentStep + 1} de {steps.length}
          </span>
          <span className="text-sm text-gray-500">{Math.round(progress)}%</span>
        </div>
        <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.3 }}
            className="h-full bg-gradient-to-r from-primary-600 to-secondary-500"
          />
        </div>
      </div>

      {/* Step Title */}
      <h2 className="text-2xl md:text-3xl font-bold mb-6">{currentStepData.title}</h2>

      {/* Form Fields */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentStep}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3 }}
          className="space-y-6"
        >
          {currentStepData.fields.map((field) => (
            <div key={field.name}>
              <label
                htmlFor={field.name}
                className="block text-sm font-semibold text-gray-700 mb-2"
              >
                {field.label}
                {field.required && <span className="text-red-500 ml-1">*</span>}
              </label>

              {field.type === 'textarea' ? (
                <textarea
                  id={field.name}
                  name={field.name}
                  required={field.required}
                  value={formData[field.name] || ''}
                  onChange={(e) => handleChange(field.name, e.target.value)}
                  placeholder={field.placeholder}
                  rows={4}
                  className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary-600 focus:border-transparent transition-all min-h-[44px] ${
                    errors[field.name] ? 'border-red-500' : 'border-gray-300'
                  }`}
                />
              ) : field.type === 'select' ? (
                <select
                  id={field.name}
                  name={field.name}
                  required={field.required}
                  value={formData[field.name] || ''}
                  onChange={(e) => handleChange(field.name, e.target.value)}
                  className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary-600 focus:border-transparent transition-all min-h-[44px] ${
                    errors[field.name] ? 'border-red-500' : 'border-gray-300'
                  }`}
                >
                  <option value="">{field.placeholder || 'Selecione...'}</option>
                  {field.options?.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              ) : (
                <input
                  type={field.type}
                  id={field.name}
                  name={field.name}
                  required={field.required}
                  value={formData[field.name] || ''}
                  onChange={(e) => handleChange(field.name, e.target.value)}
                  placeholder={field.placeholder}
                  autoComplete={field.autocomplete}
                  className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary-600 focus:border-transparent transition-all min-h-[44px] ${
                    errors[field.name] ? 'border-red-500' : 'border-gray-300'
                  }`}
                />
              )}

              {/* Error Message */}
              {errors[field.name] && (
                <motion.div
                  initial={{ opacity: 0, y: -5 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-2 flex items-center space-x-1 text-sm text-red-600"
                >
                  <AlertCircle className="w-4 h-4" />
                  <span>{errors[field.name]}</span>
                </motion.div>
              )}
            </div>
          ))}
        </motion.div>
      </AnimatePresence>

      {/* Status Messages */}
      <AnimatePresence>
        {submitStatus === 'success' && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="mt-6 p-4 bg-green-50 border border-green-200 rounded-lg flex items-center space-x-2"
          >
            <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0" />
            <span className="text-green-800">
              Formulário enviado com sucesso! Entraremos em contato em breve.
            </span>
          </motion.div>
        )}

        {submitStatus === 'error' && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="mt-6 p-4 bg-red-50 border border-red-200 rounded-lg flex items-center space-x-2"
          >
            <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0" />
            <span className="text-red-800">
              Erro ao enviar formulário. Tente novamente.
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Navigation Buttons */}
      <div className="flex justify-between items-center mt-8 pt-6 border-t border-gray-200">
        <button
          type="button"
          onClick={handlePrevious}
          disabled={isFirstStep}
          className={`flex items-center space-x-2 px-6 py-3 rounded-lg font-semibold transition-all min-h-[44px] min-w-[44px] ${
            isFirstStep
              ? 'opacity-50 cursor-not-allowed text-gray-400'
              : 'text-gray-700 hover:bg-gray-100'
          }`}
        >
          <ArrowLeft className="w-5 h-5" />
          <span className="hidden sm:inline">Anterior</span>
        </button>

        {isLastStep ? (
          <button
            type="button"
            onClick={handleSubmit}
            disabled={isSubmitting || Object.keys(errors).length > 0}
            className="flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-primary-600 to-secondary-500 text-white rounded-lg font-semibold hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed min-h-[44px]"
          >
            {isSubmitting ? (
              <>
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                <span>Enviando...</span>
              </>
            ) : (
              <>
                <span>Enviar</span>
                <Send className="w-5 h-5" />
              </>
            )}
          </button>
        ) : (
          <button
            type="button"
            onClick={handleNext}
            disabled={Object.keys(errors).length > 0}
            className="flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-primary-600 to-secondary-500 text-white rounded-lg font-semibold hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed min-h-[44px]"
          >
            <span>Próximo</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        )}
      </div>
    </div>
  )
}

