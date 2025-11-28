'use client'

import { motion } from 'framer-motion'
import { Calendar, Award, Users, Target, CheckCircle, Linkedin, Mail } from 'lucide-react'
import { useRef } from 'react'
import { useInView } from 'framer-motion'
import { useTranslations } from 'next-intl'
import { Link } from '@/lib/navigation'
import Image from 'next/image'

const iconMap: Record<string, any> = {
  Calendar,
  Target,
  Award,
}

export default function SobrePage() {
  const t = useTranslations('about')
  const timeline = (t.raw('history.timeline') as Array<{ year: string; title: string; description: string }>).map((item, index) => {
    const icons = [Calendar, Target, Award, Award, Target]
    return {
      ...item,
      icon: icons[index],
    }
  })

  const team = [
    {
      name: 'Claudio dos Santos',
      role: 'CEO & Fundador',
      expertise: 'Estratégia de Negócios, IA',
      bio: '5 anos de experiência em transformação digital e IA. Ex-consultor em Big Tech.',
      image: '/images/team/claudio-dos-santos.jpg',
    },
    {
      name: 'João Santos',
      role: 'CTO',
      expertise: 'Arquitetura de Sistemas, Machine Learning',
      bio: 'Especialista em sistemas escaláveis e IA. PhD em Ciência da Computação.',
      image: '👨‍💻',
    },
    {
      name: 'Ana Costa',
      role: 'Head de Marketing Digital',
      expertise: 'Growth Marketing, SEO, Analytics',
      bio: 'Especialista em marketing digital com foco em resultados mensuráveis.',
      image: '👩‍🎨',
    },
    {
      name: 'Carlos Mendes',
      role: 'Lead Developer',
      expertise: 'Full Stack, Automação, RPA',
      bio: 'Desenvolvedor sênior com expertise em automação e integração de sistemas.',
      image: '👨‍🔧',
    },
    {
      name: 'Sofia Alves',
      role: 'Data Scientist',
      expertise: 'Machine Learning, Análise Preditiva',
      bio: 'Cientista de dados especializada em modelos preditivos e análise avançada.',
      image: '👩‍🔬',
    },
    {
      name: 'Pedro Lima',
      role: 'Customer Success Manager',
      expertise: 'Gestão de Projetos, Relacionamento',
      bio: 'Garante o sucesso dos clientes desde a implementação até o suporte contínuo.',
      image: '👨‍💼',
    },
  ]

  const certifications = [
    { name: 'OpenAI Partner', logo: '🤖' },
    { name: 'Microsoft Azure AI', logo: '☁️' },
    { name: 'Google Cloud AI', logo: '🔵' },
    { name: 'AWS Certified', logo: '📦' },
    { name: 'HubSpot Certified', logo: '📊' },
    { name: 'ISO 27001', logo: '🔒' },
  ]

  const values = [
    {
      title: t('values.innovation.title'),
      description: t('values.innovation.description'),
    },
    {
      title: t('values.excellence.title'),
      description: t('values.excellence.description'),
    },
    {
      title: t('values.transparency.title'),
      description: t('values.transparency.description'),
    },
    {
      title: t('values.partnership.title'),
      description: t('values.partnership.description'),
    },
  ]

  const stats = [
    { label: t('stats.projects'), value: '50+', icon: Target },
    { label: t('stats.satisfaction'), value: '98%', icon: CheckCircle },
    { label: t('stats.experience'), value: '4+', icon: Calendar },
    { label: t('stats.team'), value: '15+', icon: Users },
  ]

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

      {/* Stats Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, index) => {
              const Icon = stat.icon
              return (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="text-center p-6 bg-gray-50 rounded-xl"
                >
                  <Icon className="w-8 h-8 text-primary-600 mx-auto mb-3" />
                  <div className="text-4xl font-bold text-gray-900 mb-2">{stat.value}</div>
                  <div className="text-gray-600">{stat.label}</div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="section-padding bg-gradient-to-br from-gray-50 to-primary-50">
        <div className="container-custom">
          <h2 className="text-4xl font-bold text-center mb-12">
            {t('history.title')} <span className="gradient-text">{t('history.titleHighlight')}</span>
          </h2>
          <div className="max-w-4xl mx-auto">
            <div className="relative">
              {/* Timeline Line */}
              <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary-300 to-accent-300 hidden md:block"></div>

              {timeline.map((item, index) => {
                const Icon = item.icon
                const isEven = index % 2 === 0
                return (
                  <TimelineItem
                    key={item.year}
                    item={item}
                    index={index}
                    Icon={Icon}
                    isEven={isEven}
                  />
                )
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <h2 className="text-4xl font-bold text-center mb-12">
            {t('values.title')} <span className="gradient-text">{t('values.titleHighlight')}</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-gray-50 rounded-xl p-6 text-center"
              >
                <h3 className="text-xl font-bold mb-3">{value.title}</h3>
                <p className="text-gray-600">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="section-padding bg-gradient-to-br from-gray-50 to-primary-50">
        <div className="container-custom">
          <h2 className="text-4xl font-bold text-center mb-4">
            {t('team.title')} <span className="gradient-text">{t('team.titleHighlight')}</span>
          </h2>
          <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
            {t('team.subtitle')}
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow"
              >
                <div className="mb-4 flex justify-center">
                  {member.image && member.image.startsWith('/') ? (
                    <div className="relative w-32 h-32 rounded-full overflow-hidden border-4 border-primary-200 shadow-lg">
                      <Image
                        src={member.image}
                        alt={member.name}
                        width={128}
                        height={128}
                        className="object-cover"
                        priority={false}
                        placeholder="blur"
                        blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAAIAAoDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAhEAACAQMDBQAAAAAAAAAAAAABAgMABAUGIWGRkqGx0f/EABUBAQEAAAAAAAAAAAAAAAAAAAMF/8QAGhEAAgIDAAAAAAAAAAAAAAAAAAECEgMRkf/aAAwDAQACEQADAD8AltJagyeH0AthI5xdrLcNM91BF5pX2HaH9bcfaSXWGaRmknyJckliyjqTzSlT54b6bk+h0R//2Q=="
                        onError={() => {
                          // Fallback será tratado pelo componente
                        }}
                      />
                    </div>
                  ) : (
                    <div className="text-6xl">{member.image || '👨‍💼'}</div>
                  )}
                </div>
                <h3 className="text-xl font-bold text-center mb-1">{member.name}</h3>
                <p className="text-primary-600 font-semibold text-center mb-2">{member.role}</p>
                <p className="text-sm text-gray-500 text-center mb-3">{member.expertise}</p>
                <p className="text-gray-600 text-sm text-center">{member.bio}</p>
                <div className="flex justify-center space-x-3 mt-4">
                  <a href="#" className="text-gray-400 hover:text-primary-600 transition-colors">
                    <Linkedin className="w-5 h-5" />
                  </a>
                  <a href="#" className="text-gray-400 hover:text-primary-600 transition-colors">
                    <Mail className="w-5 h-5" />
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <h2 className="text-4xl font-bold text-center mb-4">
            {t('certifications.title')} <span className="gradient-text">{t('certifications.titleHighlight')}</span>
          </h2>
          <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
            {t('certifications.subtitle')}
          </p>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {certifications.map((cert, index) => (
              <motion.div
                key={cert.name}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-gray-50 rounded-xl p-6 text-center hover:shadow-lg transition-shadow"
              >
                <div className="text-4xl mb-3">{cert.logo}</div>
                <div className="font-semibold text-gray-800 text-sm">{cert.name}</div>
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
            <Link href="/contato" className="inline-block bg-white text-primary-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-100 transition-colors shadow-xl">
              {t('cta.button')}
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

function TimelineItem({ item, index, Icon, isEven }: { item: any; index: number; Icon: any; isEven: boolean }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.3 })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: isEven ? -50 : 50 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.2 }}
      className={`relative flex items-start mb-12 md:mb-16 ${
        isEven ? 'md:flex-row' : 'md:flex-row-reverse'
      }`}
    >
      {/* Icon Circle */}
      <div className="relative z-10 flex-shrink-0 w-16 h-16 bg-gradient-to-br from-primary-600 to-accent-600 rounded-full flex items-center justify-center shadow-lg">
        <Icon className="w-8 h-8 text-white" />
      </div>

      {/* Content */}
      <div className={`flex-1 ml-6 md:ml-8 ${isEven ? 'md:text-left' : 'md:text-right'}`}>
        <div className="bg-white rounded-xl p-6 shadow-lg">
          <div className="text-2xl font-bold text-primary-600 mb-2">{item.year}</div>
          <h3 className="text-xl font-bold mb-2">{item.title}</h3>
          <p className="text-gray-600">{item.description}</p>
        </div>
      </div>
    </motion.div>
  )
}

