'use client'

import { useState } from 'react'
import { useTranslations } from 'next-intl'
import { motion } from 'framer-motion'
import { Mail, Phone, MapPin, Send, MessageCircle, Calendar, CheckCircle, AlertCircle, WifiOff, CloudOff } from 'lucide-react'
import { Link } from '@/lib/navigation'
import { useOfflineForm } from '@/hooks/useOfflineForm'
import { useLocaleConfig } from '@/hooks/useLocaleConfig'
import { formatPhone } from '@/lib/localeConfig'
import type { Locale } from '@/i18n'
import { useLocale } from 'next-intl'

export default function ContatoPage() {
  const t = useTranslations('contact')
  const tCommon = useTranslations('common')
  const locale = useLocale() as Locale
  const { phonePrefix } = useLocaleConfig()
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    service: '',
    message: '',
    budget: '',
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle')

  // Hook para gerenciar formulários offline
  const { submitForm, isOnline, pendingCount, hasPending } = useOfflineForm({
    onOfflineSave: (formId) => {
      console.log('Formulário salvo offline:', formId)
      setSubmitStatus('success')
      setIsSubmitting(false)
    },
    onSyncSuccess: () => {
      console.log('Formulário sincronizado com sucesso!')
    },
    onSyncError: (error) => {
      console.error('Erro ao sincronizar:', error)
      setSubmitStatus('error')
    },
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitStatus('idle')

    try {
      // Enviar para endpoint de contato
      const result = await submitForm('/api/contact', formData)

      if (result.success) {
        if (result.offline) {
          // Formulário salvo offline - mensagem já foi mostrada pelo hook
          setFormData({
            name: '',
            email: '',
            phone: '',
            company: '',
            service: '',
            message: '',
            budget: '',
          })
        } else {
          // Formulário enviado com sucesso online
          setSubmitStatus('success')
          setFormData({
            name: '',
            email: '',
            phone: '',
            company: '',
            service: '',
            message: '',
            budget: '',
          })
        }
      } else {
        setSubmitStatus('error')
      }
    } catch (error) {
      console.error('Erro ao enviar formulário:', error)
      setSubmitStatus('error')
    } finally {
      setIsSubmitting(false)
    }
  }

  const contactMethods = [
    {
      icon: Mail,
      title: t('methods.email'),
      value: 'contato@casmaraavilha.com',
      href: 'mailto:contato@casmaraavilha.com',
      color: 'from-primary-600 to-secondary-500',
    },
    {
      icon: Phone,
      title: t('methods.phone'),
      value: '+244 XXX XXX XXX',
      href: 'tel:+244XXXXXXXXX',
      color: 'from-secondary-500 to-tertiary-500',
    },
    {
      icon: MapPin,
      title: t('methods.address'),
      value: 'Luanda, Angola',
      href: '#',
      color: 'from-primary-500 to-secondary-400',
    },
  ]

  const services = t.raw('services') as string[]
  const budgets = t.raw('budgets') as string[]

  // Qualificação automática de lead baseada nos dados
  const qualifyLead = () => {
    if (formData.budget && formData.service) {
      const budgetIndex = budgets.indexOf(formData.budget)
      if (budgetIndex >= 2) return t('priority.high')
      if (budgetIndex >= 1) return t('priority.medium')
      return t('priority.low')
    }
    return null
  }

  const leadPriority = qualifyLead()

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

      {/* Contact Methods */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {contactMethods.map((method, index) => {
              const Icon = method.icon
              return (
                <motion.a
                  key={method.title}
                  href={method.href}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className={`bg-gradient-to-br ${method.color} rounded-xl p-6 text-white hover:shadow-xl transition-shadow`}
                >
                  <Icon className="w-8 h-8 mb-4" />
                  <h3 className="text-xl font-bold mb-2">{method.title}</h3>
                  <p className="text-white/90">{method.value}</p>
                </motion.a>
              )
            })}
          </div>
        </div>
      </section>

      {/* Main Contact Section */}
      <section className="section-padding bg-gradient-to-br from-gray-50 to-primary-50">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Contact Form */}
            <div className="lg:col-span-2">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="bg-white rounded-xl shadow-lg p-8"
              >
                <h2 className="text-3xl font-bold mb-6">{t('form.title')}</h2>
                {leadPriority && (
                  <div className="mb-6 p-4 bg-primary-50 border border-primary-200 rounded-lg">
                    <div className="flex items-center space-x-2">
                      <CheckCircle className="w-5 h-5 text-primary-600" />
                      <span className="font-semibold text-primary-800">
                        {t('form.leadQualified')}: {leadPriority}
                      </span>
                    </div>
                  </div>
                )}

                {/* Status de Conexão */}
                {!isOnline && (
                  <div className="mb-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                    <div className="flex items-center space-x-2">
                      <WifiOff className="w-5 h-5 text-yellow-600" />
                      <span className="text-yellow-800">
                        {t('form.offline')}
                      </span>
                    </div>
                  </div>
                )}

                {/* Formulários Pendentes */}
                {hasPending && (
                  <div className="mb-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <CloudOff className="w-5 h-5 text-blue-600" />
                        <span className="text-blue-800">
                          {pendingCount} {pendingCount > 1 ? t('form.pendingPlural') : t('form.pending')}
                        </span>
                      </div>
                    </div>
                  </div>
                )}

                {submitStatus === 'success' && (
                  <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg">
                    <div className="flex items-center space-x-2">
                      <CheckCircle className="w-5 h-5 text-green-600" />
                      <span className="text-green-800">
                        {isOnline ? t('form.success') : t('form.successOffline')}
                      </span>
                    </div>
                  </div>
                )}

                {submitStatus === 'error' && (
                  <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
                    <div className="flex items-center space-x-2">
                      <AlertCircle className="w-5 h-5 text-red-600" />
                      <span className="text-red-800">
                        {t('form.error')}
                      </span>
                    </div>
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-2">
                        {t('form.fields.name')} *
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-600 focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">
                        {t('form.fields.email')} *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-600 focus:border-transparent"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="phone" className="block text-sm font-semibold text-gray-700 mb-2">
                        {t('form.fields.phone')} *
                      </label>
                      <div className="relative">
                        <span className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-500 font-medium">
                          {phonePrefix}
                        </span>
                        <input
                          type="tel"
                          id="phone"
                          name="phone"
                          required
                          value={formData.phone}
                          onChange={handleChange}
                          placeholder="923 456 789"
                          className="w-full pl-16 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-600 focus:border-transparent"
                        />
                      </div>
                      <p className="mt-1 text-xs text-gray-500">
                        {t('form.fields.phoneFormat')}
                      </p>
                    </div>
                    <div>
                      <label htmlFor="company" className="block text-sm font-semibold text-gray-700 mb-2">
                        {t('form.fields.company')}
                      </label>
                      <input
                        type="text"
                        id="company"
                        name="company"
                        value={formData.company}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-600 focus:border-transparent"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="service" className="block text-sm font-semibold text-gray-700 mb-2">
                        {t('form.fields.service')} *
                      </label>
                      <select
                        id="service"
                        name="service"
                        required
                        value={formData.service}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-600 focus:border-transparent"
                      >
                        <option value="">{t('form.fields.servicePlaceholder')}</option>
                        {services.map((service) => (
                          <option key={service} value={service}>
                            {service}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label htmlFor="budget" className="block text-sm font-semibold text-gray-700 mb-2">
                        {t('form.fields.budget')}
                      </label>
                      <select
                        id="budget"
                        name="budget"
                        value={formData.budget}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-600 focus:border-transparent"
                      >
                        <option value="">{t('form.fields.budgetPlaceholder')}</option>
                        {budgets.map((budget) => (
                          <option key={budget} value={budget}>
                            {budget}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-semibold text-gray-700 mb-2">
                      {t('form.fields.message')} *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={6}
                      value={formData.message}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-600 focus:border-transparent"
                      placeholder={t('form.fields.messagePlaceholder')}
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full btn-primary flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        <span>{t('form.submitting')}</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-5 h-5" />
                        <span>{t('form.submit')}</span>
                      </>
                    )}
                  </button>
                </form>
              </motion.div>
            </div>

            {/* Quick Actions Sidebar */}
            <div className="space-y-6">
              {/* WhatsApp */}
              <motion.a
                href="https://wa.me/244XXXXXXXXX"
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="block bg-gradient-to-br from-tertiary-500 to-tertiary-600 rounded-xl p-6 text-white hover:shadow-xl transition-shadow"
              >
                <MessageCircle className="w-8 h-8 mb-4" />
                <h3 className="text-xl font-bold mb-2">{t('sidebar.whatsapp.title')}</h3>
                <p className="text-white/90 mb-4">{t('sidebar.whatsapp.description')}</p>
                <div className="flex items-center space-x-2 font-semibold">
                  <span>{t('sidebar.whatsapp.action')}</span>
                  <MessageCircle className="w-5 h-5" />
                </div>
              </motion.a>

              {/* Calendar */}
              <motion.a
                href="https://calendly.com/casmaraavilha"
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.1 }}
                className="block bg-gradient-to-br from-primary-600 to-accent-600 rounded-xl p-6 text-white hover:shadow-xl transition-shadow"
              >
                <Calendar className="w-8 h-8 mb-4" />
                <h3 className="text-xl font-bold mb-2">{t('sidebar.calendar.title')}</h3>
                <p className="text-white/90 mb-4">{t('sidebar.calendar.description')}</p>
                <div className="flex items-center space-x-2 font-semibold">
                  <span>{t('sidebar.calendar.action')}</span>
                  <Calendar className="w-5 h-5" />
                </div>
              </motion.a>

              {/* Chat Bot */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="bg-white rounded-xl p-6 shadow-lg border border-gray-200"
              >
                <MessageCircle className="w-8 h-8 text-primary-600 mb-4" />
                <h3 className="text-xl font-bold mb-2">{t('sidebar.chat.title')}</h3>
                <p className="text-gray-600 mb-4">
                  {t('sidebar.chat.description')}
                </p>
                <button className="w-full btn-primary">
                  {t('sidebar.chat.action')}
                </button>
              </motion.div>

              {/* Info Box */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="bg-gray-50 rounded-xl p-6 border border-gray-200"
              >
                <h4 className="font-bold mb-3">{t('sidebar.hours.title')}</h4>
                <div className="space-y-2 text-sm text-gray-600">
                  <div className="flex justify-between">
                    <span>{t('sidebar.hours.weekdays')}</span>
                    <span className="font-semibold">8:00 - 18:00</span>
                  </div>
                  <div className="flex justify-between">
                    <span>{t('sidebar.hours.saturday')}</span>
                    <span className="font-semibold">9:00 - 13:00</span>
                  </div>
                  <div className="flex justify-between">
                    <span>{t('sidebar.hours.sunday')}</span>
                    <span className="font-semibold">{t('sidebar.hours.closed')}</span>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <h2 className="text-4xl font-bold text-center mb-12">
            {t('faq.title')} <span className="gradient-text">{t('faq.titleHighlight')}</span>
          </h2>
          <div className="max-w-3xl mx-auto space-y-6">
            {(t.raw('faq.items') as Array<{ q: string; a: string }>).map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-gray-50 rounded-xl p-6"
              >
                <h3 className="font-bold text-lg mb-2">{faq.q}</h3>
                <p className="text-gray-600">{faq.a}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

