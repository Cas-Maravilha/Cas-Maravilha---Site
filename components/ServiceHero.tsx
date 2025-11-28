'use client'

import { m } from 'framer-motion'
import { LucideIcon } from 'lucide-react'

interface ServiceHeroProps {
  icon: LucideIcon
  title: string
  problem: string
  solution: string
  gradient?: string
}

/**
 * Hero section para páginas de serviços
 * 
 * Componente hero que apresenta um serviço conectando o problema específico
 * do cliente à solução oferecida. Usa animações suaves e design visual
 * impactante para capturar atenção.
 * 
 * @component
 * @example
 * ```tsx
 * <ServiceHero
 *   icon={Zap}
 *   title="Automação de Processos com IA"
 *   problem="Seus colaboradores gastam 20 horas semanais em tarefas repetitivas?"
 *   solution="Transforme processos manuais em operações automatizadas inteligentes..."
 *   gradient="from-primary-600 to-secondary-500"
 * />
 * ```
 * 
 * @param {LucideIcon} icon - Ícone do serviço (do lucide-react)
 * @param {string} title - Título principal do serviço
 * @param {string} problem - Problema específico do cliente (pergunta direta)
 * @param {string} solution - Descrição da solução oferecida
 * @param {string} [gradient="from-primary-600 to-secondary-500"] - Classes de gradiente Tailwind para o ícone
 * 
 * @returns {JSX.Element} Hero section com problema, solução e ícone animado
 * 
 * @remarks
 * - Foca em conectar dor imediata à solução
 * - Animações de entrada suaves com Framer Motion
 * - Badge "💡 Temos a solução" para destaque
 * - Design responsivo com tipografia escalável
 * - Background com gradiente sutil
 */
export default function ServiceHero({ 
  icon: Icon, 
  title, 
  problem, 
  solution,
  gradient = 'from-primary-600 to-secondary-500'
}: ServiceHeroProps) {
  return (
    <section className={`bg-gradient-to-br from-primary-50 to-secondary-50 section-padding`}>
      <div className="container-custom">
        <m.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-4xl mx-auto"
        >
          <div className="inline-block mb-6">
            <div className={`w-16 h-16 bg-gradient-to-r ${gradient} rounded-full flex items-center justify-center shadow-lg`}>
              <Icon className="w-8 h-8 text-white" />
            </div>
          </div>
          
          {/* Problema Específico */}
          <m.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mb-8"
          >
            <p className="text-xl md:text-2xl font-medium text-gray-700 mb-4">
              {problem}
            </p>
            <div className="inline-block px-6 py-3 bg-accent-100 text-accent-700 rounded-full font-semibold">
              💡 Temos a solução
            </div>
          </m.div>

          <h1 className="headline-1 mb-6 text-gray-900">
            {title}
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            {solution}
          </p>
        </m.div>
      </div>
    </section>
  )
}

