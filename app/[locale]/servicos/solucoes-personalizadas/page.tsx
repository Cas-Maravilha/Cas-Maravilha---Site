'use client'

import { motion } from 'framer-motion'
import { Code, Smartphone, Cloud, Database, CheckCircle, Settings, Shield } from 'lucide-react'
import Link from 'next/link'

export default function SolucoesPersonalizadasPage() {
  const solutions = [
    {
      icon: Smartphone,
      title: 'Aplicativos Mobile',
      description: 'Apps iOS e Android nativos ou cross-platform desenvolvidos com as melhores tecnologias do mercado.',
      features: ['React Native', 'Flutter', 'Swift/Kotlin', 'PWA'],
    },
    {
      icon: Cloud,
      title: 'SaaS Personalizado',
      description: 'Plataformas SaaS escaláveis e seguras, desde MVP até soluções enterprise completas.',
      features: ['Multi-tenant', 'API RESTful', 'Microserviços', 'Cloud-native'],
    },
    {
      icon: Database,
      title: 'Sistemas CRM/ERP',
      description: 'Sistemas de gestão personalizados que se adaptam ao seu modelo de negócio e processos.',
      features: ['Gestão de clientes', 'Automação de vendas', 'Relatórios avançados', 'Integrações'],
    },
    {
      icon: Settings,
      title: 'Integrações de Sistemas',
      description: 'Conecte seus sistemas existentes de forma inteligente e automatizada.',
      features: ['APIs customizadas', 'Webhooks', 'ETL/ELT', 'Sincronização em tempo real'],
    },
  ]

  const technologies = [
    { category: 'Frontend', items: ['React', 'Next.js', 'Vue.js', 'TypeScript', 'Tailwind CSS'] },
    { category: 'Backend', items: ['Node.js', 'Python', 'Java', 'Go', 'PHP'] },
    { category: 'Mobile', items: ['React Native', 'Flutter', 'Swift', 'Kotlin'] },
    { category: 'Cloud', items: ['AWS', 'Azure', 'Google Cloud', 'Docker', 'Kubernetes'] },
    { category: 'Database', items: ['PostgreSQL', 'MongoDB', 'Redis', 'MySQL'] },
    { category: 'IA/ML', items: ['TensorFlow', 'PyTorch', 'OpenAI API', 'LangChain'] },
  ]

  const process = [
    {
      step: '1',
      title: 'Descoberta',
      desc: 'Workshops e entrevistas para entender profundamente suas necessidades e objetivos',
    },
    {
      step: '2',
      title: 'Design e Arquitetura',
      desc: 'Criação de wireframes, protótipos e arquitetura técnica escalável',
    },
    {
      step: '3',
      title: 'Desenvolvimento Ágil',
      desc: 'Desenvolvimento iterativo com sprints, entregas frequentes e feedback contínuo',
    },
    {
      step: '4',
      title: 'Testes e QA',
      desc: 'Testes automatizados, QA manual e validação de performance e segurança',
    },
    {
      step: '5',
      title: 'Deploy e Suporte',
      desc: 'Deploy em produção, monitoramento 24/7 e suporte técnico contínuo',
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
            <div className="inline-block p-4 bg-blue-100 rounded-full mb-6">
              <Code className="w-12 h-12 text-blue-600" />
            </div>
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Desenvolvimento de <span className="gradient-text">Soluções Personalizadas</span>
            </h1>
            <p className="text-xl text-gray-600">
              Criamos aplicativos, sistemas e plataformas sob medida para suas necessidades específicas. 
              Do conceito à implementação, entregamos soluções escaláveis e de alta qualidade.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Solutions Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <h2 className="text-4xl font-bold text-center mb-4">
            Nossas <span className="gradient-text">Soluções</span>
          </h2>
          <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
            Desenvolvemos software personalizado para qualquer necessidade de negócio
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {solutions.map((solution, index) => {
              const Icon = solution.icon
              return (
                <motion.div
                  key={solution.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="bg-gray-50 rounded-xl p-8 hover:shadow-lg transition-shadow"
                >
                  <div className="w-14 h-14 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                    <Icon className="w-7 h-7 text-blue-600" />
                  </div>
                  <h3 className="text-2xl font-bold mb-3">{solution.title}</h3>
                  <p className="text-gray-600 mb-4">{solution.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {solution.features.map((feature, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Technologies Section */}
      <section className="section-padding bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="container-custom">
          <h2 className="text-4xl font-bold text-center mb-12">
            Stack <span className="gradient-text">Tecnológico</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {technologies.map((tech, index) => (
              <motion.div
                key={tech.category}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white rounded-xl p-6 shadow-md"
              >
                <h3 className="text-xl font-bold mb-4 text-gray-900">{tech.category}</h3>
                <ul className="space-y-2">
                  {tech.items.map((item, idx) => (
                    <li key={idx} className="flex items-center space-x-2">
                      <CheckCircle className="w-4 h-4 text-blue-600" />
                      <span className="text-gray-700">{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <h2 className="text-4xl font-bold text-center mb-12">
            Nosso <span className="gradient-text">Processo</span>
          </h2>
          <div className="max-w-4xl mx-auto">
            <div className="space-y-8">
              {process.map((item, index) => (
                <motion.div
                  key={item.step}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="flex items-start space-x-6"
                >
                  <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold text-lg flex-shrink-0">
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

      {/* Benefits Section */}
      <section className="section-padding bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-4xl font-bold mb-6">
                Por que Escolher <span className="gradient-text">Soluções Personalizadas?</span>
              </h2>
              <ul className="space-y-4">
                {[
                  'Adaptado 100% às suas necessidades específicas',
                  'Escalabilidade garantida para crescimento futuro',
                  'Integração perfeita com sistemas existentes',
                  'Controle total sobre funcionalidades e roadmap',
                  'Segurança e compliance personalizados',
                  'Suporte técnico dedicado e contínuo',
                ].map((benefit, index) => (
                  <motion.li
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    className="flex items-start space-x-3"
                  >
                    <CheckCircle className="w-6 h-6 text-blue-600 flex-shrink-0 mt-0.5" />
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
                <Shield className="w-16 h-16 text-blue-600 mb-6" />
                <h3 className="text-2xl font-bold mb-4">Garantias de Qualidade</h3>
                <div className="space-y-4">
                  <div className="p-4 bg-blue-50 rounded-lg">
                    <h4 className="font-semibold mb-2">Código Limpo e Documentado</h4>
                    <p className="text-gray-600 text-sm">Padrões de código profissional e documentação completa</p>
                  </div>
                  <div className="p-4 bg-blue-50 rounded-lg">
                    <h4 className="font-semibold mb-2">Testes Automatizados</h4>
                    <p className="text-gray-600 text-sm">Cobertura de testes unitários, integração e E2E</p>
                  </div>
                  <div className="p-4 bg-blue-50 rounded-lg">
                    <h4 className="font-semibold mb-2">Performance Otimizada</h4>
                    <p className="text-gray-600 text-sm">Otimização de velocidade, SEO e experiência do usuário</p>
                  </div>
                  <div className="p-4 bg-blue-50 rounded-lg">
                    <h4 className="font-semibold mb-2">Segurança Enterprise</h4>
                    <p className="text-gray-600 text-sm">Proteção de dados, autenticação e compliance</p>
                  </div>
                </div>
              </div>
            </motion.div>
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
            <h2 className="text-4xl font-bold mb-6">Pronto para Desenvolver sua Solução?</h2>
            <p className="text-xl mb-8 text-white/90">
              Agende uma consultoria gratuita e descubra como podemos criar a solução perfeita para seu negócio.
            </p>
            <Link href="/contato" className="inline-block bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-100 transition-colors shadow-xl">
              Solicitar Consultoria
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

