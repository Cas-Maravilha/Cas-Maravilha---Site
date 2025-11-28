'use client'

import { useEffect, useRef } from 'react'
import { useTranslations } from 'next-intl'
import { Link } from '@/lib/navigation'
import dynamic from 'next/dynamic'
import { motion as m, useInView } from 'framer-motion'
import { ArrowRight, Zap, Bot, TrendingUp, CheckCircle, Sparkles } from 'lucide-react'
import ServicePillar from '@/components/ServicePillar'
import TypewriterEffect from '@/components/TypewriterEffect'
import PainSelector from '@/components/PainSelector'
import TrustSignals from '@/components/TrustSignals'
import DataVisualizationSkeleton from '@/components/DataVisualizationSkeleton'
import SandboxSkeleton from '@/components/SandboxSkeleton'

// Lazy load componentes pesados para otimizar FCP (First Contentful Paint)
// DataVisualization: ssr: false para não bloquear renderização inicial
// Sandbox: ssr: false pois é componente interativo pesado
const DataVisualization = dynamic(() => import('@/components/DataVisualization'), {
  loading: () => <DataVisualizationSkeleton />,
  ssr: false, // Desabilitado para melhorar FCP - componente pesado no hero
})

const Sandbox = dynamic(() => import('@/components/Sandbox'), {
  loading: () => <SandboxSkeleton />,
  ssr: false, // Componente interativo pesado, não precisa de SSR
})

export default function Home() {
  const t = useTranslations('home')
  const heroRef = useRef(null)
  const heroInView = useInView(heroRef, { once: true, amount: 0.3 })

  const services = [
    {
      icon: Zap,
      title: t('services.automation.title'),
      description: t('services.automation.description'),
      href: '/servicos/automacao-ia',
      color: 'from-primary-600 to-secondary-500',
    },
    {
      icon: Bot,
      title: t('services.agents.title'),
      description: t('services.agents.description'),
      href: '/servicos/agentes-ia',
      color: 'from-primary-500 to-secondary-400',
    },
    {
      icon: TrendingUp,
      title: t('services.marketing.title'),
      description: t('services.marketing.description'),
      href: '/servicos/marketing-digital',
      color: 'from-secondary-500 to-tertiary-500',
    },
  ]

  const benefits = [
    t('benefits.items.cost'),
    t('benefits.items.productivity'),
    t('benefits.items.accuracy'),
    t('benefits.items.roi'),
  ]

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section
        ref={heroRef}
        className="relative min-h-[90vh] flex items-center overflow-hidden bg-gradient-to-br from-primary-50 via-white to-accent-50"
      >
        <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
        
        <div className="container-custom relative z-10 py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Texto - Lado Esquerdo */}
            <m.div
              initial={{ opacity: 0, x: -50 }}
              animate={heroInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8 }}
              className="space-y-6"
            >
              <m.h1
                initial={{ opacity: 0, y: 20 }}
                animate={heroInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight"
              >
                <span className="text-gray-900">
                  {t('hero.title')}{' '}
                </span>
                <TypewriterEffect
                  words={['Automação', 'Inteligência', 'Velocidade', 'CASMARAVILHA']}
                  baseText=""
                  speed={150}
                />
                <span className="text-gray-900">.</span>
              </m.h1>
              
              <m.h2
                initial={{ opacity: 0, y: 20 }}
                animate={heroInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="text-xl md:text-2xl text-gray-600 font-normal leading-relaxed"
              >
                {t('hero.subtitle')}
              </m.h2>
              
              <m.div
                initial={{ opacity: 0, y: 20 }}
                animate={heroInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.6 }}
                className="flex flex-col sm:flex-row gap-4 pt-4"
              >
                <Link 
                  href="/contato" 
                  className="relative px-8 py-4 rounded-lg font-bold text-lg text-white overflow-hidden group shadow-2xl"
                  style={{
                    background: 'linear-gradient(135deg, #8B5CF6 0%, #06B6D4 100%)',
                  }}
                >
                  <span className="relative z-10 flex items-center justify-center space-x-2">
                    <Sparkles className="w-5 h-5" />
                    <span>{t('hero.cta.primary')}</span>
                    <ArrowRight className="w-5 h-5" />
                  </span>
                  <m.div
                    className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-violet-500 opacity-0 group-hover:opacity-100 transition-opacity"
                    initial={false}
                  />
                </Link>
                
                <a 
                  href="#prova-social" 
                  className="btn-secondary text-lg px-8 py-4 border-2 flex items-center justify-center space-x-2"
                >
                  <span>{t('hero.cta.secondary')}</span>
                  <ArrowRight className="w-5 h-5" />
                </a>
              </m.div>

              <m.div
                initial={{ opacity: 0, y: 20 }}
                animate={heroInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.8 }}
                className="flex items-center space-x-6 pt-4 text-sm"
              >
                <div className="text-center">
                  <div className="text-2xl font-bold bg-gradient-to-r from-primary-600 to-secondary-500 bg-clip-text text-transparent">
                    50+
                  </div>
                  <div className="text-gray-600">{t('hero.stats.projects')}</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold bg-gradient-to-r from-primary-600 to-secondary-500 bg-clip-text text-transparent">
                    98%
                  </div>
                  <div className="text-gray-600">{t('hero.stats.satisfaction')}</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold bg-gradient-to-r from-primary-600 to-secondary-500 bg-clip-text text-transparent">
                    -60%
                  </div>
                  <div className="text-gray-600">{t('hero.stats.costs')}</div>
                </div>
              </m.div>
            </m.div>

            {/* Visual - Lado Direito */}
            <m.div
              initial={{ opacity: 0, x: 50 }}
              animate={heroInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="relative"
            >
              <div className="relative bg-gradient-to-br from-primary-50 to-secondary-50 rounded-2xl p-8 border border-primary-100/50 shadow-2xl">
                <DataVisualization />
              </div>
              
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-gradient-to-br from-primary-400 to-secondary-400 rounded-full blur-2xl opacity-30 animate-pulse"></div>
              <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-gradient-to-br from-cyan-400 to-violet-400 rounded-full blur-2xl opacity-20 animate-pulse" style={{ animationDelay: '1s' }}></div>
            </m.div>
          </div>
        </div>

        <div className="absolute top-20 left-10 w-72 h-72 bg-primary-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob"></div>
        <div className="absolute top-40 right-10 w-72 h-72 bg-accent-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-8 left-1/2 w-72 h-72 bg-green-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-4000"></div>
      </section>

      <PainSelector />
      <Sandbox />
      <TrustSignals />

      {/* Services Section */}
      <section id="prova-social" data-testid="services" className="section-padding bg-white scroll-mt-20">
        <div className="container-custom">
          <m.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              {t('services.title')}
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              {t('services.subtitle')}
            </p>
          </m.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <ServicePillar key={service.href} service={service} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="section-padding bg-gradient-to-br from-gray-50 to-primary-50">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <m.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                {t('benefits.title')}
              </h2>
              <p className="text-xl text-gray-600 mb-8">
                {t('benefits.subtitle')}
              </p>
              <ul className="space-y-4">
                {benefits.map((benefit, index) => (
                  <m.li
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    className="flex items-start space-x-3"
                  >
                    <CheckCircle className="w-6 h-6 text-primary-600 flex-shrink-0 mt-0.5" />
                    <span className="text-lg text-gray-700">{benefit}</span>
                  </m.li>
                ))}
              </ul>
            </m.div>

            <m.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="bg-white rounded-2xl shadow-2xl p-8 border border-gray-100">
                <div className="space-y-6">
                  <div className="flex items-center justify-between p-4 bg-primary-50 rounded-lg">
                    <span className="text-gray-700 font-semibold">Eficiência Operacional</span>
                    <span className="text-3xl font-bold text-primary-600">+300%</span>
                  </div>
                  <div className="flex items-center justify-between p-4 bg-accent-50 rounded-lg">
                    <span className="text-gray-700 font-semibold">Redução de Custos</span>
                    <span className="text-3xl font-bold text-accent-600">-60%</span>
                  </div>
                  <div className="flex items-center justify-between p-4 bg-green-50 rounded-lg">
                    <span className="text-gray-700 font-semibold">Precisão</span>
                    <span className="text-3xl font-bold text-green-600">99.9%</span>
                  </div>
                  <div className="flex items-center justify-between p-4 bg-purple-50 rounded-lg">
                    <span className="text-gray-700 font-semibold">Satisfação do Cliente</span>
                    <span className="text-3xl font-bold text-purple-600">98%</span>
                  </div>
                </div>
              </div>
            </m.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-gradient-to-r from-primary-600 to-accent-600 text-white">
        <div className="container-custom text-center">
          <m.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              {t('cta.title')}
            </h2>
            <p className="text-xl mb-8 text-white/90 max-w-2xl mx-auto">
              {t('cta.subtitle')}
            </p>
            <Link href="/contato" className="inline-block bg-white text-primary-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-100 transition-colors shadow-xl">
              {t('cta.button')}
            </Link>
          </m.div>
        </div>
      </section>
    </div>
  )
}

