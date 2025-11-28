'use client'

import { motion } from 'framer-motion'
import { TrendingUp, Search, BarChart3, Target, CheckCircle, Zap, Users } from 'lucide-react'
import Link from 'next/link'

export default function MarketingDigitalPage() {
  const features = [
    {
      icon: Target,
      title: 'Campanhas Automatizadas',
      description: 'Crie e gerencie campanhas de marketing multicanal com automação inteligente baseada em comportamento do cliente.',
    },
    {
      icon: Search,
      title: 'SEO com IA',
      description: 'Otimização de busca impulsionada por IA que analisa tendências, keywords e conteúdo para melhor ranking.',
    },
    {
      icon: BarChart3,
      title: 'Análise de Dados Avançada',
      description: 'Insights profundos sobre performance, comportamento do cliente e ROI com dashboards em tempo real.',
    },
    {
      icon: Users,
      title: 'Marketing de Conteúdo Inteligente',
      description: 'Geração e otimização de conteúdo personalizado usando IA para maximizar engajamento e conversão.',
    },
  ]

  const services = [
    'Gestão de campanhas Google Ads e Meta Ads',
    'Automação de email marketing com segmentação avançada',
    'SEO técnico e de conteúdo com IA',
    'Social media management automatizado',
    'Análise preditiva de comportamento do consumidor',
    'Personalização de experiência do usuário',
    'Remarketing inteligente',
    'Influencer marketing estratégico',
  ]

  const metrics = [
    { label: 'Aumento de Tráfego', value: '+250%', color: 'from-tertiary-500 to-tertiary-600' },
    { label: 'Taxa de Conversão', value: '+180%', color: 'from-primary-600 to-secondary-500' },
    { label: 'ROAS Médio', value: '4.5x', color: 'from-primary-500 to-secondary-400' },
    { label: 'Redução de CPC', value: '-40%', color: 'from-accent-500 to-accent-600' },
  ]

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-secondary-50 to-tertiary-50 section-padding">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-3xl mx-auto"
          >
            <div className="inline-block p-4 bg-green-100 rounded-full mb-6">
              <TrendingUp className="w-12 h-12 text-green-600" />
            </div>
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Marketing Digital <span className="gradient-text">Inteligente</span>
            </h1>
            <p className="text-xl text-gray-600">
              Potencialize suas campanhas com IA. Aumente ROI, otimize custos e alcance o público certo 
              no momento certo com estratégias de marketing digital automatizadas e inteligentes.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <h2 className="text-4xl font-bold text-center mb-4">
            Nossas <span className="gradient-text">Soluções</span>
          </h2>
          <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
            Marketing digital que combina criatividade humana com inteligência artificial
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon
              return (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="bg-gray-50 rounded-xl p-8 hover:shadow-lg transition-shadow"
                >
                  <div className="w-14 h-14 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                    <Icon className="w-7 h-7 text-green-600" />
                  </div>
                  <h3 className="text-2xl font-bold mb-3">{feature.title}</h3>
                  <p className="text-gray-600">{feature.description}</p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Services List Section */}
      <section className="section-padding bg-gradient-to-br from-gray-50 to-green-50">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-4xl font-bold mb-6">
                Serviços <span className="gradient-text">Completos</span>
              </h2>
              <p className="text-lg text-gray-600 mb-8">
                Oferecemos um portfólio completo de serviços de marketing digital, todos otimizados com IA.
              </p>
              <ul className="grid grid-cols-1 gap-4">
                {services.map((service, index) => (
                  <motion.li
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    className="flex items-start space-x-3"
                  >
                    <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" />
                    <span className="text-lg text-gray-700">{service}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8 }}
              className="grid grid-cols-2 gap-4"
            >
              {metrics.map((metric, index) => (
                <motion.div
                  key={metric.label}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className={`bg-gradient-to-br ${metric.color} rounded-xl p-6 text-white`}
                >
                  <div className="text-sm font-medium mb-2 opacity-90">{metric.label}</div>
                  <div className="text-4xl font-bold">{metric.value}</div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <h2 className="text-4xl font-bold text-center mb-12">
            Nossa <span className="gradient-text">Metodologia</span>
          </h2>
          <div className="max-w-5xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  icon: Zap,
                  title: 'Análise e Estratégia',
                  desc: 'Auditoria completa, análise de concorrência e definição de estratégia personalizada',
                },
                {
                  icon: Target,
                  title: 'Implementação',
                  desc: 'Execução de campanhas, criação de conteúdo e configuração de automações',
                },
                {
                  icon: BarChart3,
                  title: 'Otimização Contínua',
                  desc: 'Monitoramento em tempo real, A/B testing e ajustes baseados em dados',
                },
              ].map((step, index) => {
                const Icon = step.icon
                return (
                  <motion.div
                    key={step.title}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.6, delay: index * 0.2 }}
                    className="text-center"
                  >
                    <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Icon className="w-8 h-8 text-green-600" />
                    </div>
                    <h3 className="text-xl font-bold mb-3">{step.title}</h3>
                    <p className="text-gray-600">{step.desc}</p>
                  </motion.div>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Tools Section */}
      <section className="section-padding bg-gradient-to-br from-gray-50 to-green-50">
        <div className="container-custom">
          <h2 className="text-4xl font-bold text-center mb-12">
            Tecnologias e <span className="gradient-text">Ferramentas</span>
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              'Google Analytics 4',
              'Google Ads',
              'Meta Business Suite',
              'HubSpot',
              'SEMrush',
              'Ahrefs',
              'Mailchimp',
              'Hootsuite',
            ].map((tool, index) => (
              <motion.div
                key={tool}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white rounded-lg p-6 text-center shadow-md hover:shadow-lg transition-shadow"
              >
                <div className="font-semibold text-gray-800">{tool}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-gradient-to-r from-secondary-600 to-tertiary-600 text-white">
        <div className="container-custom text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl font-bold mb-6">Pronto para Acelerar seu Marketing?</h2>
            <p className="text-xl mb-8 text-white/90">
              Agende uma consultoria gratuita e descubra como o marketing digital inteligente pode transformar seus resultados.
            </p>
            <Link href="/contato" className="inline-block bg-white text-green-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-100 transition-colors shadow-xl">
              Solicitar Consultoria
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

