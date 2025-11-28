'use client'

import { motion } from 'framer-motion'
import { Bot, MessageSquare, Brain, BarChart3, CheckCircle, TrendingUp, Zap } from 'lucide-react'
import Link from 'next/link'

export default function AgentesIAPage() {
  const features = [
    {
      icon: MessageSquare,
      title: 'Chatbots Inteligentes',
      description: 'Assistentes virtuais que entendem contexto, aprendem com interações e fornecem respostas precisas 24/7.',
    },
    {
      icon: Brain,
      title: 'Assistentes Virtuais',
      description: 'Agentes de IA personalizados que auxiliam em tarefas complexas, desde atendimento até análise de dados.',
    },
    {
      icon: BarChart3,
      title: 'Análise Preditiva',
      description: 'Sistemas que preveem tendências, comportamentos e resultados usando machine learning avançado.',
    },
    {
      icon: Zap,
      title: 'Processamento de Linguagem Natural',
      description: 'Compreensão e geração de texto em português, adaptado ao contexto angolano e regional.',
    },
  ]

  const capabilities = [
    'Compreensão de múltiplos idiomas e dialetos',
    'Integração com sistemas CRM e ERP',
    'Aprendizado contínuo e melhoria automática',
    'Análise de sentimento em tempo real',
    'Personalização baseada em histórico do usuário',
    'Conformidade com LGPD e regulamentações',
  ]

  const useCases = [
    {
      title: 'Atendimento ao Cliente',
      description: 'Resolva 80% das consultas automaticamente, liberando sua equipe para casos complexos.',
      metrics: '80% de resolução automática',
    },
    {
      title: 'Vendas e Qualificação',
      description: 'Qualifique leads automaticamente e agende reuniões com potenciais clientes.',
      metrics: '3x mais leads qualificados',
    },
    {
      title: 'Suporte Técnico',
      description: 'Diagnostique problemas e forneça soluções instantâneas para usuários.',
      metrics: '90% de satisfação',
    },
    {
      title: 'Análise de Dados',
      description: 'Extraia insights de grandes volumes de dados e gere relatórios automáticos.',
      metrics: 'Redução de 70% no tempo de análise',
    },
  ]

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-50 to-secondary-50 section-padding">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-3xl mx-auto"
          >
            <div className="inline-block p-4 bg-purple-100 rounded-full mb-6">
              <Bot className="w-12 h-12 text-purple-600" />
            </div>
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Agentes de IA <span className="gradient-text">Personalizados</span>
            </h1>
            <p className="text-xl text-gray-600">
              Crie assistentes virtuais inteligentes que aprendem, adaptam-se e evoluem. 
              Transforme a experiência do cliente com IA conversacional de última geração.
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
            Desenvolvemos agentes de IA sob medida para suas necessidades específicas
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
                  <div className="w-14 h-14 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
                    <Icon className="w-7 h-7 text-purple-600" />
                  </div>
                  <h3 className="text-2xl font-bold mb-3">{feature.title}</h3>
                  <p className="text-gray-600">{feature.description}</p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Capabilities Section */}
      <section className="section-padding bg-gradient-to-br from-gray-50 to-purple-50">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-4xl font-bold mb-6">
                Capacidades <span className="gradient-text">Avançadas</span>
              </h2>
              <p className="text-lg text-gray-600 mb-8">
                Nossos agentes de IA são equipados com as mais modernas tecnologias de processamento de linguagem natural e machine learning.
              </p>
              <ul className="space-y-4">
                {capabilities.map((capability, index) => (
                  <motion.li
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    className="flex items-start space-x-3"
                  >
                    <CheckCircle className="w-6 h-6 text-purple-600 flex-shrink-0 mt-0.5" />
                    <span className="text-lg text-gray-700">{capability}</span>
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
                <Brain className="w-16 h-16 text-purple-600 mb-6" />
                <h3 className="text-2xl font-bold mb-4">Tecnologia de Ponta</h3>
                <div className="space-y-4">
                  <div className="p-4 bg-purple-50 rounded-lg">
                    <h4 className="font-semibold mb-2">GPT-4 & Claude Integration</h4>
                    <p className="text-gray-600 text-sm">Modelos de linguagem mais avançados do mercado</p>
                  </div>
                  <div className="p-4 bg-purple-50 rounded-lg">
                    <h4 className="font-semibold mb-2">Fine-tuning Personalizado</h4>
                    <p className="text-gray-600 text-sm">Treinamento específico para seu domínio e contexto</p>
                  </div>
                  <div className="p-4 bg-purple-50 rounded-lg">
                    <h4 className="font-semibold mb-2">RAG (Retrieval Augmented Generation)</h4>
                    <p className="text-gray-600 text-sm">Acesso a bases de conhecimento atualizadas</p>
                  </div>
                  <div className="p-4 bg-purple-50 rounded-lg">
                    <h4 className="font-semibold mb-2">Multi-modal</h4>
                    <p className="text-gray-600 text-sm">Processamento de texto, voz e imagens</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Use Cases Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <h2 className="text-4xl font-bold text-center mb-4">
            Casos de <span className="gradient-text">Uso</span>
          </h2>
          <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
            Aplicações práticas que geram resultados reais para empresas em Angola
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {useCases.map((useCase, index) => (
              <motion.div
                key={useCase.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-gradient-to-br from-primary-50 to-secondary-50 rounded-xl p-6 border border-primary-100"
              >
                <h3 className="text-xl font-bold mb-2">{useCase.title}</h3>
                <p className="text-gray-600 mb-4">{useCase.description}</p>
                <div className="flex items-center space-x-2 text-purple-600 font-semibold">
                  <TrendingUp className="w-5 h-5" />
                  <span className="text-sm">{useCase.metrics}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="section-padding bg-gradient-to-br from-gray-50 to-purple-50">
        <div className="container-custom">
          <h2 className="text-4xl font-bold text-center mb-12">
            Como <span className="gradient-text">Funciona</span>
          </h2>
          <div className="max-w-4xl mx-auto">
            <div className="space-y-8">
              {[
                { step: '1', title: 'Descoberta e Análise', desc: 'Entendemos suas necessidades, público-alvo e objetivos de negócio' },
                { step: '2', title: 'Design e Arquitetura', desc: 'Criamos a arquitetura do agente, fluxos de conversação e integrações' },
                { step: '3', title: 'Desenvolvimento e Treinamento', desc: 'Treinamos o modelo com seus dados e contexto específico' },
                { step: '4', title: 'Testes e Refinamento', desc: 'Validamos com usuários reais e ajustamos baseado em feedback' },
                { step: '5', title: 'Deploy e Monitoramento', desc: 'Implementação completa com monitoramento contínuo e melhorias' },
              ].map((item, index) => (
                <motion.div
                  key={item.step}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="flex items-start space-x-6"
                >
                  <div className="w-12 h-12 bg-purple-600 text-white rounded-full flex items-center justify-center font-bold text-lg flex-shrink-0">
                    {item.step}
                  </div>
                  <div className="flex-1 pt-2">
                    <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                    <p className="text-gray-600">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-gradient-to-r from-primary-600 to-secondary-600 text-white">
        <div className="container-custom text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl font-bold mb-6">Pronto para Criar seu Agente de IA?</h2>
            <p className="text-xl mb-8 text-white/90">
              Agende uma consultoria gratuita e descubra como um agente personalizado pode transformar sua operação.
            </p>
            <Link href="/contato" className="inline-block bg-white text-purple-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-100 transition-colors shadow-xl">
              Solicitar Consultoria
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

