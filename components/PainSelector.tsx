'use client'

import { motion as m } from 'framer-motion'
import { Link } from '@/lib/navigation'
import { Clock, MessageSquare, Filter, ArrowRight, Zap, Bot, TrendingUp } from 'lucide-react'
import { useState } from 'react'

interface PainCard {
  id: string
  title: string
  icon: any
  hoverIcon: any
  description: string
  details: string[]
  href: string
  color: string
  gradient: string
  iconColor: string
}

const painCards: PainCard[] = [
  {
    id: 'processos-lentos',
    title: 'Processos Lentos',
    icon: Clock,
    hoverIcon: Zap,
    description: 'Tarefas manuais consumindo tempo da sua equipe',
    details: [
      'Processos repetitivos tomando horas',
      'Erros manuais custando dinheiro',
      'Equipe sobrecarregada com tarefas operacionais',
      'Falta de escalabilidade nos processos',
    ],
    href: '/servicos/automacao-ia',
    color: 'from-primary-600 to-secondary-500',
    gradient: 'from-primary-50 to-secondary-50',
    iconColor: 'text-primary-600',
  },
  {
    id: 'atendimento-sobrecarregado',
    title: 'Atendimento Sobrecarregado',
    icon: MessageSquare,
    hoverIcon: Bot,
    description: 'Equipe de atendimento não consegue dar conta',
    details: [
      'Clientes esperando muito tempo por resposta',
      'Equipe sobrecarregada com perguntas repetitivas',
      'Impossível escalar atendimento sem aumentar custos',
      'Satisfação do cliente em queda',
    ],
    href: '/servicos/agentes-ia',
    color: 'from-primary-500 to-secondary-400',
    gradient: 'from-primary-50 to-secondary-50',
    iconColor: 'text-primary-600',
  },
  {
    id: 'leads-desqualificados',
    title: 'Leads Desqualificados',
    icon: Filter,
    hoverIcon: TrendingUp,
    description: 'Muitos leads, poucas conversões reais',
    details: [
      'Gastando muito em marketing sem retorno',
      'Leads não qualificados consumindo tempo da equipe',
      'Taxa de conversão abaixo do esperado',
      'Dificuldade em identificar leads de qualidade',
    ],
    href: '/servicos/marketing-digital',
    color: 'from-secondary-500 to-tertiary-500',
    gradient: 'from-secondary-50 to-tertiary-50',
    iconColor: 'text-secondary-600',
  },
]

export default function PainSelector() {
  const [hoveredCard, setHoveredCard] = useState<string | null>(null)

  return (
    <section className="section-padding bg-gradient-to-br from-gray-50 to-white">
      <div className="container-custom">
        <m.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            O que está <span className="gradient-text">travando seu crescimento</span> hoje?
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Identifique sua maior dor e descubra como podemos resolver
          </p>
        </m.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {painCards.map((card, index) => {
            const Icon = card.icon
            const HoverIcon = card.hoverIcon
            const isHovered = hoveredCard === card.id

            return (
              <m.div
                key={card.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                onMouseEnter={() => setHoveredCard(card.id)}
                onMouseLeave={() => setHoveredCard(null)}
                className="group relative"
              >
                <Link href={card.href}>
                  <div
                    className={`relative h-full bg-gradient-to-br ${card.gradient} rounded-2xl p-8 border-2 border-transparent hover:border-gray-200 transition-all duration-300 overflow-hidden cursor-pointer`}
                  >
                    {/* Background Gradient on Hover */}
                    <m.div
                      className={`absolute inset-0 bg-gradient-to-br ${card.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}
                      initial={false}
                    />

                    {/* Icon Container */}
                    <div className="relative mb-6">
                      <div className={`w-20 h-20 rounded-2xl bg-white shadow-lg flex items-center justify-center transition-all duration-300 group-hover:scale-110 group-hover:rotate-6`}>
                        <m.div
                          animate={isHovered ? { scale: 0, rotate: -180 } : { scale: 1, rotate: 0 }}
                          transition={{ duration: 0.3 }}
                          className="absolute"
                        >
                          <Icon className={`w-10 h-10 ${card.iconColor}`} />
                        </m.div>
                        <m.div
                          initial={{ scale: 0, rotate: 180 }}
                          animate={isHovered ? { scale: 1, rotate: 0 } : { scale: 0, rotate: 180 }}
                          transition={{ duration: 0.3 }}
                          className="absolute"
                        >
                          <HoverIcon className={`w-10 h-10 ${card.iconColor}`} />
                        </m.div>
                      </div>
                      
                      {/* Breaking/Effect Animation */}
                      {isHovered && (
                        <m.div
                          initial={{ scale: 0, opacity: 0 }}
                          animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0.8, 0] }}
                          transition={{ duration: 0.6, repeat: Infinity }}
                          className={`absolute top-0 left-0 w-20 h-20 rounded-2xl bg-gradient-to-br ${card.color} opacity-30`}
                        />
                      )}
                    </div>

                    {/* Title */}
                    <h3 className="text-2xl font-bold mb-3 text-gray-900 group-hover:text-gray-900 transition-colors">
                      {card.title}
                    </h3>

                    {/* Description */}
                    <p className="text-gray-600 mb-6 leading-relaxed">
                      {card.description}
                    </p>

                    {/* Details (Revealed on Hover) */}
                    <m.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={isHovered ? { height: 'auto', opacity: 1 } : { height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <ul className="space-y-3 mb-6">
                        {card.details.map((detail, idx) => (
                          <m.li
                            key={idx}
                            initial={{ x: -20, opacity: 0 }}
                            animate={isHovered ? { x: 0, opacity: 1 } : { x: -20, opacity: 0 }}
                            transition={{ duration: 0.3, delay: idx * 0.05 }}
                            className="flex items-start space-x-2 text-sm text-gray-700"
                          >
                            <span className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${card.color} mt-2 flex-shrink-0`}></span>
                            <span>{detail}</span>
                          </m.li>
                        ))}
                      </ul>
                    </m.div>

                    {/* CTA */}
                    <div className="flex items-center space-x-2 mt-auto">
                      <span className={`font-semibold text-transparent bg-clip-text bg-gradient-to-r ${card.color} group-hover:translate-x-2 transition-transform duration-300 inline-block`}>
                        Descobrir Solução
                      </span>
                      <m.div
                        animate={isHovered ? { x: 8 } : { x: 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <ArrowRight className={`w-5 h-5 bg-gradient-to-r ${card.color} bg-clip-text text-transparent`} />
                      </m.div>
                    </div>

                    {/* Decorative Elements */}
                    <div className={`absolute -bottom-4 -right-4 w-32 h-32 bg-gradient-to-br ${card.color} rounded-full blur-3xl opacity-0 group-hover:opacity-20 transition-opacity duration-500`}></div>
                  </div>
                </Link>
              </m.div>
            )
          })}
        </div>

        {/* Bottom CTA */}
        <m.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-12"
        >
          <p className="text-gray-600 mb-4">
            Não encontrou sua dor específica?
          </p>
          <Link
            href="/contato"
            className="inline-flex items-center space-x-2 text-primary-600 hover:text-primary-700 font-semibold"
          >
            <span>Fale com nossos especialistas</span>
            <ArrowRight className="w-5 h-5" />
          </Link>
        </m.div>
      </div>
    </section>
  )
}

