'use client'

import { useState } from 'react'
import { useTranslations, useLocale } from 'next-intl'
import { Link } from '@/lib/navigation'
import { motion } from 'framer-motion'
import { Mail, Phone, MapPin, Linkedin, Facebook, Twitter, Instagram, Send, CheckCircle } from 'lucide-react'
import { AnimatePresence } from 'framer-motion'
import { useLocaleConfig } from '@/hooks/useLocaleConfig'
import { formatPhone } from '@/lib/localeConfig'
import type { Locale } from '@/i18n'

/**
 * Rodapé do site
 * 
 * Componente de footer completo com informações da empresa, links de navegação,
 * newsletter, contatos e links legais. Integra formatação de locale para telefone.
 * 
 * @component
 * @example
 * ```tsx
 * <Footer />
 * ```
 * 
 * @returns {JSX.Element} Footer com 4 colunas: Info, Serviços, Links Rápidos, Newsletter
 * 
 * @remarks
 * - Layout em grid responsivo (1-2-4 colunas conforme breakpoint)
 * - Newsletter com validação de email e feedback visual
 * - Telefone formatado automaticamente conforme locale
 * - Links para redes sociais (LinkedIn, Facebook, Twitter, Instagram)
 * - Links legais: Política de Privacidade, Proteção de Dados, Termos de Uso
 * - Informações de contato com ícones (Email, Telefone, Localização)
 * - Animações suaves para feedback de newsletter
 * 
 * @features
 * - Newsletter: Inscrição com validação e mensagem de sucesso
 * - Formatação de telefone baseada em locale (ex: +244 para Angola)
 * - Links organizados por categorias
 * - Copyright dinâmico com ano atual
 * 
 * @localization
 * - Telefone formatado com prefixo do país baseado em locale
 * - Suporta múltiplos locales (pt, en)
 */
export default function Footer() {
  const t = useTranslations('common')
  const tFooter = useTranslations('footer')
  const locale = useLocale() as Locale
  const { phonePrefix, country } = useLocaleConfig()
  const [email, setEmail] = useState('')
  const [isSubscribed, setIsSubscribed] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  
  // Número de telefone formatado com prefixo do locale
  const phoneNumber = formatPhone('923456789', locale)

  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email.trim()) return

    setIsSubmitting(true)
    // Simular envio
    setTimeout(() => {
      setIsSubscribed(true)
      setIsSubmitting(false)
      setEmail('')
      setTimeout(() => setIsSubscribed(false), 3000)
    }, 1000)
  }

  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="container-custom section-padding">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Coluna 1: Company Info */}
          <div>
            <h3 className="text-2xl font-bold text-white mb-4">CASMARAVILHA</h3>
            <p className="mb-6 text-gray-400 leading-relaxed">
              {tFooter('description')}
            </p>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-primary-400 transition-colors" aria-label="LinkedIn">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="#" className="hover:text-primary-400 transition-colors" aria-label="Facebook">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="hover:text-primary-400 transition-colors" aria-label="Twitter">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="hover:text-primary-400 transition-colors" aria-label="Instagram">
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Coluna 2: Services */}
          <div>
            <h4 className="text-white font-semibold mb-4">{tFooter('services')}</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/servicos/automacao-ia" className="hover:text-primary-400 transition-colors text-gray-400">
                  {tFooter('servicesList.automation')}
                </Link>
              </li>
              <li>
                <Link href="/servicos/agentes-ia" className="hover:text-primary-400 transition-colors text-gray-400">
                  {tFooter('servicesList.agents')}
                </Link>
              </li>
              <li>
                <Link href="/servicos/marketing-digital" className="hover:text-primary-400 transition-colors text-gray-400">
                  {tFooter('servicesList.marketing')}
                </Link>
              </li>
              <li>
                <Link href="/servicos/solucoes-personalizadas" className="hover:text-primary-400 transition-colors text-gray-400">
                  {tFooter('servicesList.custom')}
                </Link>
              </li>
            </ul>
          </div>

          {/* Coluna 3: Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">{tFooter('quickLinks')}</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/sobre" className="hover:text-primary-400 transition-colors text-gray-400">
                  {tFooter('linksList.about')}
                </Link>
              </li>
              <li>
                <Link href="/casos" className="hover:text-primary-400 transition-colors text-gray-400">
                  {tFooter('linksList.cases')}
                </Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-primary-400 transition-colors text-gray-400">
                  {tFooter('linksList.blog')}
                </Link>
              </li>
              <li>
                <Link href="/contato" className="hover:text-primary-400 transition-colors text-gray-400">
                  {tFooter('linksList.contact')}
                </Link>
              </li>
            </ul>
          </div>

          {/* Coluna 4: Newsletter (Destaque) */}
          <div>
            <h4 className="text-white font-semibold mb-4">{tFooter('newsletter.title')}</h4>
            <p className="text-gray-400 mb-4 text-sm leading-relaxed">
              {tFooter('newsletter.description')}
            </p>
            
            <AnimatePresence mode="wait">
              {isSubscribed ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="bg-green-500/20 border border-green-500/50 rounded-lg p-4 flex items-center space-x-2"
                >
                  <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0" />
                  <span className="text-green-400 text-sm">{tFooter('newsletter.subscribed')}</span>
                </motion.div>
              ) : (
                <form onSubmit={handleNewsletterSubmit} className="space-y-3">
                  <div className="flex space-x-2">
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder={tFooter('newsletter.placeholder')}
                      required
                      className="flex-1 px-4 py-2.5 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none text-sm"
                    />
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="px-4 py-2.5 bg-gradient-to-r from-primary-600 to-secondary-500 text-white rounded-lg hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
                      style={{
                        background: 'linear-gradient(135deg, #8B5CF6 0%, #06B6D4 100%)',
                      }}
                    >
                      {isSubmitting ? (
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      ) : (
                        <Send className="w-5 h-5" />
                      )}
                    </button>
                  </div>
                  <p className="text-xs text-gray-500">
                    {tFooter('newsletter.privacy')}
                  </p>
                </form>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Contact Info - Linha separada */}
        <div className="border-t border-gray-800 mt-12 pt-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="flex items-start space-x-3">
              <Mail className="w-5 h-5 mt-0.5 flex-shrink-0 text-gray-500" />
              <div>
                <div className="text-white font-medium text-sm mb-1">{tFooter('contact.email')}</div>
                <a href="mailto:contato@casmaraavilha.com" className="text-gray-400 hover:text-primary-400 transition-colors text-sm">
                  contato@casmaraavilha.com
                </a>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <Phone className="w-5 h-5 mt-0.5 flex-shrink-0 text-gray-500" />
              <div>
                <div className="text-white font-medium text-sm mb-1">{tFooter('contact.phone')}</div>
                <a href={`tel:${phoneNumber.replace(/\s/g, '')}`} className="text-gray-400 hover:text-primary-400 transition-colors text-sm">
                  {phoneNumber}
                </a>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <MapPin className="w-5 h-5 mt-0.5 flex-shrink-0 text-gray-500" />
              <div>
                <div className="text-white font-medium text-sm mb-1">{tFooter('contact.location')}</div>
                <span className="text-gray-400 text-sm">Luanda, {country}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Legal Links - Discretos */}
        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-gray-500 text-sm">
              &copy; {new Date().getFullYear()} CASMARAVILHA. {tFooter('copyright')}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4 md:gap-6 text-xs text-gray-600">
              <Link href="/politica-privacidade" className="hover:text-gray-400 transition-colors">
                {tFooter('legal.privacy')}
              </Link>
              <span className="text-gray-700">•</span>
              <Link href="/protecao-dados" className="hover:text-gray-400 transition-colors">
                {tFooter('legal.dataProtection')}
              </Link>
              <span className="text-gray-700">•</span>
              <Link href="/termos-uso" className="hover:text-gray-400 transition-colors">
                {tFooter('legal.terms')}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

