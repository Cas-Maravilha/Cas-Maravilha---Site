'use client'

import { motion } from 'framer-motion'
import dynamic from 'next/dynamic'
import { Zap, Workflow, Database, Shield, TrendingUp, CheckCircle, ArrowRight } from 'lucide-react'
import { useTranslations } from 'next-intl'
import { Link } from '@/lib/navigation'
import RelatedContent from '@/components/RelatedContent'
import ServiceHero from '@/components/ServiceHero'
import HowItWorks from '@/components/HowItWorks'
import Technologies from '@/components/Technologies'
import ServiceFAQ from '@/components/ServiceFAQ'
import CaseVideo from '@/components/CaseVideo'
import ComparisonTable from '@/components/ComparisonTable'
import ROICalculatorSkeleton from '@/components/ROICalculatorSkeleton'
import LiveDemoSkeleton from '@/components/LiveDemoSkeleton'

// Lazy load componentes pesados e interativos
const ROICalculator = dynamic(() => import('@/components/ROICalculator'), {
  loading: () => <ROICalculatorSkeleton />,
  ssr: false, // Calculadora interativa não precisa de SSR
})

const LiveDemo = dynamic(() => import('@/components/LiveDemo'), {
  loading: () => <LiveDemoSkeleton />,
  ssr: false, // Demo interativo não precisa de SSR
})

export default function AutomacaoIAPage() {
  const t = useTranslations('services.automacaoIA')
  const features = [
    {
      icon: Workflow,
      title: 'RPA (Robotic Process Automation)',
      description: 'Automatize tarefas repetitivas com bots inteligentes que trabalham 24/7 sem erros.',
    },
    {
      icon: Database,
      title: 'Integração de Sistemas',
      description: 'Conecte seus sistemas existentes de forma inteligente e automatizada.',
    },
    {
      icon: Zap,
      title: 'Workflows Inteligentes',
      description: 'Crie fluxos de trabalho otimizados com decisões baseadas em IA.',
    },
    {
      icon: Shield,
      title: 'Segurança e Compliance',
      description: 'Garantimos segurança total e conformidade com regulamentações.',
    },
  ]

  const benefits = [
    'Redução de 60-80% no tempo de processamento',
    'Eliminação de erros manuais',
    'Economia de até 50% em custos operacionais',
    'Escalabilidade ilimitada',
    'ROI em menos de 6 meses',
  ]

  // Dados para HowItWorks
  const howItWorksSteps = [
    {
      id: 'analise',
      title: 'Análise e Mapeamento',
      description: 'Identificamos processos candidatos à automação, analisando fluxos atuais e oportunidades de otimização.',
      details: [
        'Mapeamento completo de processos',
        'Identificação de gargalos',
        'Análise de ROI potencial',
        'Documentação técnica detalhada'
      ]
    },
    {
      id: 'desenvolvimento',
      title: 'Desenvolvimento',
      description: 'Criamos soluções personalizadas usando as melhores tecnologias de automação e IA.',
      details: [
        'Desenvolvimento de bots RPA',
        'Integração com sistemas existentes',
        'Workflows inteligentes com IA',
        'Testes e validação contínua'
      ]
    },
    {
      id: 'implementacao',
      title: 'Implementação',
      description: 'Deploy gradual com monitoramento e ajustes em tempo real para garantir sucesso.',
      details: [
        'Deploy em ambiente controlado',
        'Treinamento da equipe',
        'Monitoramento 24/7',
        'Ajustes e otimizações'
      ]
    },
    {
      id: 'resultados',
      title: 'Resultados',
      description: 'Economia comprovada, aumento de produtividade e liberação da equipe para tarefas estratégicas.',
      details: [
        'Redução de 60-80% no tempo',
        'Eliminação de erros manuais',
        'ROI em menos de 6 meses',
        'Escalabilidade ilimitada'
      ]
    }
  ]

  // Tecnologias utilizadas
  const technologies = [
    {
      name: 'n8n',
      description: 'Plataforma de automação de workflows open-source',
      role: 'Orquestração de processos e integrações',
      category: 'Automação'
    },
    {
      name: 'Make',
      description: 'Plataforma de automação visual (anteriormente Integromat)',
      role: 'Integração de sistemas e automação de tarefas',
      category: 'Automação'
    },
    {
      name: 'TensorFlow',
      description: 'Framework de machine learning do Google',
      role: 'Modelos de IA para decisões inteligentes',
      category: 'IA/ML'
    },
    {
      name: 'LangChain',
      description: 'Framework para desenvolvimento de aplicações com LLMs',
      role: 'Agentes de IA e processamento de linguagem natural',
      category: 'IA/ML'
    },
    {
      name: 'UiPath',
      description: 'Plataforma líder em RPA (Robotic Process Automation)',
      role: 'Automação de processos repetitivos',
      category: 'RPA'
    },
    {
      name: 'Zapier',
      description: 'Plataforma de automação de integrações',
      role: 'Conectores entre aplicações',
      category: 'Automação'
    }
  ]

  // FAQs
  const faqs = [
    {
      question: 'Quanto custa implementar automação?',
      answer: 'O investimento varia conforme a complexidade e escopo do projeto. Oferecemos consultoria gratuita para avaliar seu caso específico e apresentar uma proposta personalizada. Geralmente, o ROI é alcançado em menos de 6 meses.',
      category: 'Custo'
    },
    {
      question: 'Quanto tempo leva para implementar?',
      answer: 'Depende da complexidade do processo. Projetos simples podem ser implementados em 2-4 semanas, enquanto soluções mais complexas podem levar 2-3 meses. Trabalhamos com metodologia ágil, entregando valor incremental.',
      category: 'Implementação'
    },
    {
      question: 'Funciona com meus sistemas existentes?',
      answer: 'Sim! Nossas soluções são projetadas para integrar com sistemas existentes através de APIs, webhooks e conectores. Trabalhamos com ERP, CRM, bancos de dados e praticamente qualquer sistema moderno.',
      category: 'Integração'
    },
    {
      question: 'E se precisar de suporte após a implementação?',
      answer: 'Oferecemos suporte contínuo pós-implementação, incluindo monitoramento, manutenção e atualizações. Temos planos de suporte que incluem SLA garantido e equipe dedicada.',
      category: 'Suporte'
    },
    {
      question: 'A automação vai substituir minha equipe?',
      answer: 'Não. A automação libera sua equipe de tarefas repetitivas para focar em atividades estratégicas e de maior valor. Isso aumenta a satisfação dos colaboradores e a produtividade geral.',
      category: 'Recursos Humanos'
    },
    {
      question: 'É seguro? Meus dados estão protegidos?',
      answer: 'Absolutamente. Seguimos as melhores práticas de segurança, incluindo criptografia, controle de acesso e conformidade com LGPD. Todos os dados são processados de forma segura e auditável.',
      category: 'Segurança'
    }
  ]

  return (
    <div className="pt-20">
      {/* Hero com Problema Específico */}
      <ServiceHero
        icon={Zap}
        title={t('title')}
        problem={t('problem')}
        solution={t('solution')}
        gradient="from-primary-600 to-secondary-500"
      />

      {/* Como Funciona - Visualização Passo-a-Passo */}
      <HowItWorks
        title="Como Funciona"
        steps={howItWorksSteps}
        beforeLabel="Processo Manual"
        afterLabel="Resultados"
      />

      {/* Features Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <h2 className="headline-2 text-center mb-12 text-gray-900">
            Nossas <span className="gradient-text">Soluções</span>
          </h2>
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
                  <div className="w-14 h-14 bg-primary-100 rounded-lg flex items-center justify-center mb-4">
                    <Icon className="w-7 h-7 text-primary-600" />
                  </div>
                  <h3 className="text-2xl font-bold mb-3">{feature.title}</h3>
                  <p className="text-gray-600">{feature.description}</p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Tecnologias Utilizadas */}
      <Technologies
        title="Tecnologias Utilizadas"
        technologies={technologies}
        columns={3}
      />

      {/* Comparativo Visual - Tradicional vs Automatizado */}
      <ComparisonTable
        title="Processo Tradicional vs Automatizado"
        description="Veja a diferença real entre processos manuais e automatizados"
        traditionalLabel="Processo Manual"
        automatedLabel="Processo Automatizado"
        metrics={[
          {
            label: 'Tempo de Processamento',
            traditional: '8 horas',
            automated: '15 minutos',
            improvement: '-96%',
            icon: 'time'
          },
          {
            label: 'Custo por Processo',
            traditional: 'AOA 2,500',
            automated: 'AOA 150',
            improvement: '-94%',
            icon: 'cost'
          },
          {
            label: 'Taxa de Erro',
            traditional: '12%',
            automated: '0.2%',
            improvement: '-98%',
            icon: 'error'
          },
          {
            label: 'Satisfação do Cliente',
            traditional: '65%',
            automated: '95%',
            improvement: '+46%',
            icon: 'satisfaction'
          },
          {
            label: 'Processos por Dia',
            traditional: '10',
            automated: '200',
            improvement: '+1900%',
            icon: 'time'
          },
          {
            label: 'Disponibilidade',
            traditional: '8h/dia',
            automated: '24/7',
            improvement: '+200%',
            icon: 'time'
          }
        ]}
      />

      {/* Demo ao Vivo - Workflow */}
      <LiveDemo
        type="workflow"
        title="Workflow em Ação"
        description="Veja como dados são processados automaticamente em tempo real"
      />

      {/* Demo ao Vivo - Dashboard */}
      <LiveDemo
        type="dashboard"
        title="Dashboard de Analytics"
        description="Visualize métricas e resultados em tempo real"
      />

      {/* Vídeo de Case Real */}
      <CaseVideo
        title="Case: Automação de Processos Financeiros"
        videoUrl="/videos/case-financeiro.mp4"
        thumbnail="/images/case-financeiro-thumb.jpg"
        duration="1:30"
        beforeAfter={{
          before: 'Processo manual levava 2 dias para processar 50 transações, com 8% de erro e custo de AOA 5,000 por processo.',
          after: 'Processo automatizado processa 500 transações em 2 horas, com 0.1% de erro e custo de AOA 200 por processo.'
        }}
        testimonial={{
          name: 'Maria Silva',
          role: 'Diretora Financeira',
          company: 'Empresa XYZ',
          quote: 'A automação transformou completamente nosso departamento financeiro. Reduzimos custos em 90% e aumentamos a precisão drasticamente.'
        }}
        results={[
          { label: 'Redução de Tempo', value: '-96%' },
          { label: 'Redução de Custos', value: '-94%' },
          { label: 'Redução de Erros', value: '-98%' },
          { label: 'Aumento de Volume', value: '+900%' },
          { label: 'ROI', value: '4.2x em 6 meses' }
        ]}
        transcript="Neste vídeo, mostramos como a empresa XYZ transformou seus processos financeiros com automação. Antes, o processo manual levava dois dias para processar 50 transações, com uma taxa de erro de 8% e um custo de AOA 5.000 por processo. Após a implementação da automação, o mesmo processo agora processa 500 transações em apenas duas horas, com uma taxa de erro de apenas 0,1% e um custo de AOA 200 por processo. A diretora financeira Maria Silva comenta: 'A automação transformou completamente nosso departamento financeiro. Reduzimos custos em 90% e aumentamos a precisão drasticamente.' Os resultados incluem redução de tempo de 96%, redução de custos de 94%, redução de erros de 98%, aumento de volume de 900% e um ROI de 4,2 vezes em apenas 6 meses."
        downloadTranscript={true}
      />

      {/* Calculadora de ROI */}
      <ROICalculator
        title="Calcule seu ROI com Automação"
        defaultValues={{
          hoursPerWeek: 20,
          costPerHour: 50,
          volume: 100,
          reductionPercentage: 70
        }}
        customLabels={{
          hoursLabel: 'Horas gastas por semana em tarefas repetitivas',
          costLabel: 'Custo médio por hora (colaborador)',
          volumeLabel: 'Volume de processos/mês',
          reductionLabel: 'Redução esperada com automação'
        }}
      />

      {/* Benefits Section */}
      <section className="section-padding bg-gradient-to-br from-gray-50 to-primary-50">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-4xl font-bold mb-6">
                Benefícios <span className="gradient-text">Comprovados</span>
              </h2>
              <p className="text-lg text-gray-600 mb-8">
                Nossas soluções de automação geram resultados mensuráveis e transformadores.
              </p>
              <ul className="space-y-4">
                {benefits.map((benefit, index) => (
                  <motion.li
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    className="flex items-start space-x-3"
                  >
                    <CheckCircle className="w-6 h-6 text-primary-600 flex-shrink-0 mt-0.5" />
                    <span className="text-lg text-gray-700">{benefit}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="bg-white rounded-2xl shadow-2xl p-8">
                <TrendingUp className="w-16 h-16 text-primary-600 mb-6" />
                <h3 className="text-2xl font-bold mb-4">Processo de Implementação</h3>
                <div className="space-y-4">
                  <div className="flex items-start space-x-4">
                    <div className="w-8 h-8 bg-primary-600 text-white rounded-full flex items-center justify-center font-bold flex-shrink-0">1</div>
                    <div>
                      <h4 className="font-semibold mb-1">Análise e Mapeamento</h4>
                      <p className="text-gray-600">Identificamos processos candidatos à automação</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-4">
                    <div className="w-8 h-8 bg-primary-600 text-white rounded-full flex items-center justify-center font-bold flex-shrink-0">2</div>
                    <div>
                      <h4 className="font-semibold mb-1">Desenvolvimento</h4>
                      <p className="text-gray-600">Criamos soluções personalizadas para seu negócio</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-4">
                    <div className="w-8 h-8 bg-primary-600 text-white rounded-full flex items-center justify-center font-bold flex-shrink-0">3</div>
                    <div>
                      <h4 className="font-semibold mb-1">Testes e Validação</h4>
                      <p className="text-gray-600">Garantimos qualidade e performance</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-4">
                    <div className="w-8 h-8 bg-primary-600 text-white rounded-full flex items-center justify-center font-bold flex-shrink-0">4</div>
                    <div>
                      <h4 className="font-semibold mb-1">Implementação e Suporte</h4>
                      <p className="text-gray-600">Deploy completo com acompanhamento contínuo</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Related Cases Section */}
      <RelatedContent
        type="cases"
        items={[
          {
            title: 'Automação de Processos Financeiros',
            href: '/casos?solutionType=Automação',
            description: 'Empresa financeira reduziu 85% do tempo de processamento com RPA',
          },
          {
            title: 'Automação de RH e Recrutamento',
            href: '/casos?solutionType=Automação',
            description: 'Processo de recrutamento 65% mais rápido com automação inteligente',
          },
        ]}
      />

      {/* Next Steps Section */}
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
              Próximos <span className="gradient-text">Passos</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Siga este caminho para transformar seus processos com automação
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {[
              {
                step: '1',
                title: 'Veja Casos de Sucesso',
                description: 'Descubra como outras empresas alcançaram resultados com automação',
                href: '/casos?solutionType=Automação',
                color: 'from-primary-600 to-secondary-500',
              },
              {
                step: '2',
                title: 'Leia Nossos Artigos',
                description: 'Aprenda sobre tendências e melhores práticas de automação com IA',
                href: '/blog?category=IA & Automação',
                color: 'from-primary-500 to-secondary-400',
              },
              {
                step: '3',
                title: 'Fale Conosco',
                description: 'Agende uma consultoria gratuita e descubra o potencial do seu negócio',
                href: '/contato',
                color: 'from-secondary-500 to-tertiary-500',
              },
            ].map((item, index) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="relative"
              >
                <Link
                  href={item.href}
                  className="block bg-gradient-to-br from-gray-50 to-white rounded-xl p-6 border-2 border-gray-200 hover:border-primary-300 transition-all duration-300 hover:shadow-lg group"
                >
                  <div className={`w-12 h-12 bg-gradient-to-br ${item.color} rounded-lg flex items-center justify-center mb-4 text-white font-bold text-xl`}>
                    {item.step}
                  </div>
                  <h3 className="text-xl font-bold mb-2 group-hover:text-primary-600 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-gray-600 mb-4">{item.description}</p>
                  <div className="flex items-center text-primary-600 font-semibold group-hover:translate-x-2 transition-transform">
                    <span>Começar</span>
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ - Antecipando Objeções */}
      <ServiceFAQ
        title="Perguntas Frequentes"
        faqs={faqs}
        categories={['Custo', 'Implementação', 'Integração', 'Suporte', 'Recursos Humanos', 'Segurança']}
      />

      {/* CTA Section */}
      <section className="section-padding bg-gradient-to-r from-primary-600 to-secondary-600 text-white">
        <div className="container-custom text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="headline-2 mb-6 text-white">Pronto para Automatizar seus Processos?</h2>
            <p className="text-xl mb-8 text-white/90">
              Agende uma consultoria gratuita e descubra o potencial de automação do seu negócio.
            </p>
            <Link href="/contato" className="inline-block bg-white text-primary-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-100 transition-colors shadow-xl">
              Solicitar Consultoria
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

