'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Filter, TrendingUp, Users, Building, Zap, Bot, Search, ArrowRight } from 'lucide-react'
import { useTranslations } from 'next-intl'
import { Link } from '@/lib/navigation'

interface CaseStudy {
  id: string
  title: string
  industry: string
  solutionType: string
  challenge: string
  solution: string
  results: {
    metric: string
    value: string
  }[]
  image: string
}

const caseStudies: CaseStudy[] = [
  {
    id: '1',
    title: 'Automação de Processos Financeiros',
    industry: 'Financeiro',
    solutionType: 'Automação',
    challenge: 'Empresa financeira com processamento manual de mais de 10.000 transações mensais, gerando erros e atrasos.',
    solution: 'Implementamos RPA para automação completa do fluxo de processamento, integração com sistemas bancários e validação automática.',
    results: [
      { metric: 'Redução de Tempo', value: '85%' },
      { metric: 'Eliminação de Erros', value: '99.8%' },
      { metric: 'ROI', value: '320%' },
    ],
    image: '💰',
  },
  {
    id: '2',
    title: 'Chatbot Inteligente para E-commerce',
    industry: 'Varejo',
    solutionType: 'Agentes IA',
    challenge: 'E-commerce precisando escalar atendimento ao cliente sem aumentar custos operacionais.',
    solution: 'Desenvolvemos chatbot com IA conversacional que resolve 80% das consultas automaticamente, integrado ao CRM.',
    results: [
      { metric: 'Resolução Automática', value: '80%' },
      { metric: 'Satisfação do Cliente', value: '94%' },
      { metric: 'Redução de Custos', value: '60%' },
    ],
    image: '🛒',
  },
  {
    id: '3',
    title: 'Marketing Digital para Startup Tech',
    industry: 'Tecnologia',
    solutionType: 'Marketing',
    challenge: 'Startup precisando aumentar visibilidade e gerar leads qualificados com orçamento limitado.',
    solution: 'Estratégia de marketing digital com automação de campanhas, SEO com IA e remarketing inteligente.',
    results: [
      { metric: 'Aumento de Tráfego', value: '250%' },
      { metric: 'Leads Qualificados', value: '+180%' },
      { metric: 'ROAS', value: '5.2x' },
    ],
    image: '🚀',
  },
  {
    id: '4',
    title: 'Sistema CRM Personalizado',
    industry: 'Serviços',
    solutionType: 'Desenvolvimento',
    challenge: 'Empresa de serviços precisando de CRM adaptado ao seu modelo de negócio específico.',
    solution: 'Desenvolvimento de CRM SaaS personalizado com automação de vendas, relatórios avançados e integrações.',
    results: [
      { metric: 'Eficiência de Vendas', value: '+200%' },
      { metric: 'Tempo de Fechamento', value: '-45%' },
      { metric: 'Satisfação da Equipe', value: '96%' },
    ],
    image: '📊',
  },
  {
    id: '5',
    title: 'Automação de RH e Recrutamento',
    industry: 'Recursos Humanos',
    solutionType: 'Automação',
    challenge: 'Processo de recrutamento manual demorado, resultando em perda de candidatos qualificados.',
    solution: 'Automação completa do pipeline de recrutamento com triagem por IA, agendamento automático e onboarding.',
    results: [
      { metric: 'Tempo de Contratação', value: '-65%' },
      { metric: 'Candidatos Processados', value: '+300%' },
      { metric: 'Taxa de Conversão', value: '+120%' },
    ],
    image: '👥',
  },
  {
    id: '6',
    title: 'Assistente Virtual para Saúde',
    industry: 'Saúde',
    solutionType: 'Agentes IA',
    challenge: 'Clínica precisando otimizar agendamentos e fornecer informações básicas aos pacientes 24/7.',
    solution: 'Assistente virtual com IA que gerencia agendamentos, responde perguntas frequentes e qualifica pacientes.',
    results: [
      { metric: 'Agendamentos Automáticos', value: '75%' },
      { metric: 'Redução de No-shows', value: '-40%' },
      { metric: 'Satisfação do Paciente', value: '92%' },
    ],
    image: '🏥',
  },
]

const industries = ['Todos', 'Financeiro', 'Varejo', 'Tecnologia', 'Serviços', 'Recursos Humanos', 'Saúde']
const solutionTypes = ['Todos', 'Automação', 'Agentes IA', 'Marketing', 'Desenvolvimento']

export default function CasosPage() {
  const t = useTranslations('cases')
  const [selectedIndustry, setSelectedIndustry] = useState('Todos')
  const [selectedSolutionType, setSelectedSolutionType] = useState('Todos')
  const [searchQuery, setSearchQuery] = useState('')

  const filteredCases = caseStudies.filter((caseStudy) => {
    const matchesIndustry = selectedIndustry === 'Todos' || caseStudy.industry === selectedIndustry
    const matchesSolutionType = selectedSolutionType === 'Todos' || caseStudy.solutionType === selectedSolutionType
    const matchesSearch =
      searchQuery === '' ||
      caseStudy.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      caseStudy.challenge.toLowerCase().includes(searchQuery.toLowerCase()) ||
      caseStudy.solution.toLowerCase().includes(searchQuery.toLowerCase())

    return matchesIndustry && matchesSolutionType && matchesSearch
  })

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-50 to-accent-50 section-padding">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-3xl mx-auto"
          >
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              {t('hero.title')} <span className="gradient-text">{t('hero.titleHighlight')}</span>
            </h1>
            <p className="text-xl text-gray-600">
              {t('hero.subtitle')}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filters Section */}
      <section className="section-padding bg-white border-b border-gray-200">
        <div className="container-custom">
          {/* Search Bar */}
          <div className="mb-8">
            <div className="relative max-w-2xl mx-auto">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder={t('filters.search')}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-600 focus:border-transparent"
              />
            </div>
          </div>

          {/* Filters */}
          <div className="flex flex-wrap gap-4 justify-center">
            <div className="flex items-center space-x-2">
              <Filter className="w-5 h-5 text-gray-600" />
              <span className="font-semibold text-gray-700">{t('filters.filterBy')}</span>
            </div>

            {/* Industry Filter */}
            <div className="flex items-center space-x-2">
              <Building className="w-4 h-4 text-gray-500" />
              <select
                value={selectedIndustry}
                onChange={(e) => setSelectedIndustry(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-600 focus:border-transparent"
              >
                {industries.map((industry) => (
                  <option key={industry} value={industry}>
                    {industry}
                  </option>
                ))}
              </select>
            </div>

            {/* Solution Type Filter */}
            <div className="flex items-center space-x-2">
              <Zap className="w-4 h-4 text-gray-500" />
              <select
                value={selectedSolutionType}
                onChange={(e) => setSelectedSolutionType(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-600 focus:border-transparent"
              >
                {solutionTypes.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Results Count */}
          <div className="mt-6 text-center text-gray-600">
            {filteredCases.length} {filteredCases.length !== 1 ? t('filters.resultsPlural') : t('filters.results')}
          </div>
        </div>
      </section>

      {/* Case Studies Grid */}
      <section className="section-padding bg-gradient-to-br from-gray-50 to-primary-50">
        <div className="container-custom">
          <AnimatePresence mode="wait">
            {filteredCases.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredCases.map((caseStudy, index) => (
                  <motion.div
                    key={caseStudy.id}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -30 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow overflow-hidden"
                  >
                    {/* Header */}
                    <div className="p-6 bg-gradient-to-br from-primary-50 to-accent-50">
                      <div className="text-5xl mb-4">{caseStudy.image}</div>
                      <div className="flex items-center space-x-2 mb-2">
                        <span className="px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-sm font-semibold">
                          {caseStudy.industry}
                        </span>
                        <span className="px-3 py-1 bg-accent-100 text-accent-700 rounded-full text-sm font-semibold">
                          {caseStudy.solutionType}
                        </span>
                      </div>
                      <h3 className="text-2xl font-bold mb-2">{caseStudy.title}</h3>
                    </div>

                    {/* Content */}
                    <div className="p-6">
                      <div className="mb-4">
                        <h4 className="font-semibold text-gray-900 mb-2">{t('challenge')}</h4>
                        <p className="text-gray-600 text-sm">{caseStudy.challenge}</p>
                      </div>

                      <div className="mb-4">
                        <h4 className="font-semibold text-gray-900 mb-2">{t('solution')}</h4>
                        <p className="text-gray-600 text-sm">{caseStudy.solution}</p>
                      </div>

                      {/* Results */}
                      <div className="border-t border-gray-200 pt-4 mt-4">
                        <h4 className="font-semibold text-gray-900 mb-3 flex items-center">
                          <TrendingUp className="w-4 h-4 mr-2 text-primary-600" />
                          {t('results')}
                        </h4>
                        <div className="grid grid-cols-3 gap-3">
                          {caseStudy.results.map((result, idx) => (
                            <div key={idx} className="text-center">
                              <div className="text-2xl font-bold text-primary-600">{result.value}</div>
                              <div className="text-xs text-gray-600 mt-1">{result.metric}</div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="text-center py-12"
              >
                <p className="text-xl text-gray-600">{t('noResults')}</p>
                <button
                  onClick={() => {
                    setSelectedIndustry('Todos')
                    setSelectedSolutionType('Todos')
                    setSearchQuery('')
                  }}
                  className="mt-4 text-primary-600 hover:text-primary-700 font-semibold"
                >
                  {t('filters.clear')}
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* Related Services Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold mb-4">
              {t('related.title')} <span className="gradient-text">{t('related.titleHighlight')}</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              {t('related.subtitle')}
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {[
              {
                title: 'Automação de Processos com IA',
                description: 'RPA, workflows inteligentes e integração de sistemas',
                href: '/servicos/automacao-ia',
                color: 'from-primary-600 to-secondary-500',
              },
              {
                title: 'Agentes de IA Personalizados',
                description: 'Chatbots inteligentes e assistentes virtuais',
                href: '/servicos/agentes-ia',
                color: 'from-primary-500 to-secondary-400',
              },
              {
                title: 'Marketing Digital Inteligente',
                description: 'Campanhas automatizadas e SEO com IA',
                href: '/servicos/marketing-digital',
                color: 'from-secondary-500 to-tertiary-500',
              },
            ].map((service, index) => (
              <motion.div
                key={service.href}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Link
                  href={service.href}
                  className="block bg-gradient-to-br from-gray-50 to-white rounded-xl p-6 border-2 border-gray-200 hover:border-primary-300 transition-all duration-300 hover:shadow-lg group"
                >
                  <div className={`w-12 h-12 bg-gradient-to-br ${service.color} rounded-lg mb-4`}></div>
                  <h3 className="text-xl font-bold mb-2 group-hover:text-primary-600 transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 mb-4">{service.description}</p>
                  <div className="flex items-center text-primary-600 font-semibold group-hover:translate-x-2 transition-transform">
                    <span>{t('related.learnMore')}</span>
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-gradient-to-r from-primary-600 to-accent-600 text-white">
        <div className="container-custom text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl font-bold mb-6">{t('cta.title')}</h2>
            <p className="text-xl mb-8 text-white/90">
              {t('cta.subtitle')}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contato" className="inline-block bg-white text-primary-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-100 transition-colors shadow-xl">
                {t('cta.contact')}
              </Link>
              <Link href="/blog" className="inline-block bg-white/10 text-white border-2 border-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-white/20 transition-colors">
                {t('cta.blog')}
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

