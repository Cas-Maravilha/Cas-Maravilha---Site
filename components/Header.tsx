'use client'

import { useState, useEffect } from 'react'
import { useLocale, useTranslations } from 'next-intl'
import { Link } from '@/lib/navigation'
import { Menu, X, ChevronDown, Sparkles, Zap, Bot, TrendingUp, Code, BookOpen, Users, FileText, Beaker } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import Logo from './Logo'
import CurrencySelector from './CurrencySelector'
import LanguageSelector from './LanguageSelector'
import DarkModeToggle from './DarkModeToggle'

/**
 * Cabeçalho principal com navegação
 * 
 * Componente de header responsivo com navegação completa, incluindo
 * menu de serviços, seletores de moeda/idioma, dark mode e CTA principal.
 * Suporta desktop e mobile com menu hambúrguer.
 * 
 * @component
 * @example
 * ```tsx
 * <Header />
 * ```
 * 
 * @returns {JSX.Element} Header fixo com navegação completa e controles
 * 
 * @remarks
 * - Fixo no topo da página com backdrop blur
 * - Muda aparência ao fazer scroll (shadow e opacidade)
 * - Mega menu para serviços no desktop (hover)
 * - Menu hambúrguer para mobile com animações
 * - Integra CurrencySelector, LanguageSelector e DarkModeToggle
 * - CTA "Falar com IA" com gradiente animado
 * - Acessível com ARIA labels e navegação por teclado
 * 
 * @navigation
 * - Soluções (mega menu): Automação IA, Agentes IA, Marketing Digital, Soluções Personalizadas
 * - Links: Sobre Nós, Casos de Sucesso, Blog, Exemplos
 * - CTA: Falar com IA (redireciona para /contato)
 * 
 * @responsive
 * - Desktop: Menu horizontal com mega menu hover
 * - Mobile: Menu hambúrguer expansível com categorias visuais
 */
export default function Header() {
  const locale = useLocale()
  const t = useTranslations('header')
  const tNav = useTranslations('nav')
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [servicesOpen, setServicesOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const services = [
    { 
      name: t('services.automation.title'), 
      href: '/servicos/automacao-ia',
      icon: Zap,
      description: t('services.automation.description'),
      color: 'from-primary-600 to-secondary-500',
    },
    { 
      name: t('services.agents.title'), 
      href: '/servicos/agentes-ia',
      icon: Bot,
      description: t('services.agents.description'),
      color: 'from-primary-500 to-secondary-400',
    },
    { 
      name: t('services.marketing.title'), 
      href: '/servicos/marketing-digital',
      icon: TrendingUp,
      description: t('services.marketing.description'),
      color: 'from-secondary-500 to-tertiary-500',
    },
    { 
      name: t('services.custom.title'), 
      href: '/servicos/solucoes-personalizadas',
      icon: Code,
      description: t('services.custom.description'),
      color: 'from-primary-600 to-accent-500',
    },
  ]

  const otherLinks = [
    { name: t('links.about'), href: '/sobre', icon: Users },
    { name: t('links.cases'), href: '/casos', icon: FileText },
    { name: t('links.blog'), href: '/blog', icon: BookOpen },
    { name: t('links.examples'), href: '/exemplos', icon: Beaker },
  ]

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled 
          ? 'bg-white/80 backdrop-blur-md shadow-lg border-b border-gray-200/50' 
          : 'bg-white/60 backdrop-blur-lg border-b border-white/20'
      }`}
      style={{
        backdropFilter: 'blur(12px) saturate(180%)',
        WebkitBackdropFilter: 'blur(12px) saturate(180%)',
      }}
    >
      <nav className="container-custom">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Logo />

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            {/* Mega Menu - Soluções */}
            <div
              className="relative"
              onMouseEnter={() => setServicesOpen(true)}
              onMouseLeave={() => setServicesOpen(false)}
            >
              <button 
                className="flex items-center space-x-1 text-gray-700 hover:text-primary-600 transition-colors font-medium touch-target"
                aria-label={tNav('openServicesMenu')}
                aria-expanded={servicesOpen}
                aria-haspopup="true"
              >
                <span>{tNav('services')}</span>
                <ChevronDown className="w-4 h-4" />
              </button>
              
              <AnimatePresence>
                {servicesOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="absolute top-full left-0 mt-2 w-[600px] bg-white/95 backdrop-blur-md rounded-xl shadow-2xl border border-gray-100/50 p-6"
                  >
                    <div className="grid grid-cols-2 gap-4">
                      {services.map((service) => {
                        const Icon = service.icon
                        return (
                          <Link
                            key={service.href}
                            href={service.href}
                            className="group p-4 rounded-lg hover:bg-gradient-to-br hover:from-gray-50 hover:to-primary-50 transition-all border border-transparent hover:border-primary-200"
                          >
                            <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${service.color} flex items-center justify-center mb-3 group-hover:scale-110 transition-transform`}>
                              <Icon className="w-6 h-6 text-white" />
                            </div>
                            <h3 className="font-bold text-gray-900 mb-1 group-hover:text-primary-600 transition-colors">
                              {service.name}
                            </h3>
                            <p className="text-sm text-gray-600">
                              {service.description}
                            </p>
                          </Link>
                        )
                      })}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {otherLinks.map((link) => {
              const Icon = link.icon
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className="flex items-center space-x-1 text-gray-700 hover:text-primary-600 transition-colors font-medium touch-target"
                >
                  <Icon className="w-4 h-4" />
                  <span>{link.name}</span>
                </Link>
              )
            })}

            {/* Dark Mode Toggle */}
            <DarkModeToggle />
            
            {/* CTA Primário com Gradiente Electric Violet → Cyber Teal */}
            <Link 
              href="/contato" 
              className="relative px-6 py-2.5 rounded-lg font-semibold text-white overflow-hidden group"
              style={{
                background: 'linear-gradient(135deg, #8B5CF6 0%, #06B6D4 100%)',
              }}
            >
              <span className="relative z-10 flex items-center space-x-2">
                <Sparkles className="w-4 h-4" />
                <span>{tNav('talkToAI')}</span>
              </span>
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-violet-500 opacity-0 group-hover:opacity-100 transition-opacity"
                initial={false}
              />
            </Link>
            
            {/* Seletor de Moeda - Desktop */}
            <CurrencySelector variant="minimal" />
            
            {/* Seletor de Idioma - Desktop */}
            <LanguageSelector variant="minimal" />
          </div>

          {/* Mobile Menu Button - Touch-friendly */}
          <button
            className="lg:hidden p-3 text-gray-700 touch-target"
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? tNav('closeMenu') : tNav('openMenu')}
            aria-expanded={isOpen}
            aria-controls="mobile-navigation"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation - Expandível com Categorias Visuais */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              id="mobile-navigation"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden border-t border-gray-200/50 py-6 bg-white/95 backdrop-blur-md max-h-[calc(100vh-80px)] overflow-y-auto"
              role="navigation"
              aria-label="Menu de navegação móvel"
            >
              <div className="flex flex-col space-y-6">
                {/* Seletor de Moeda - Mobile */}
                <div className="px-4">
                  <h3 className="text-gray-700 font-bold text-lg mb-3">{t('mobile.currency')}</h3>
                  <CurrencySelector variant="default" />
                </div>
                
                {/* Seletor de Idioma - Mobile */}
                <div className="px-4">
                  <h3 className="text-gray-700 font-bold text-lg mb-3">{t('mobile.language')}</h3>
                  <LanguageSelector variant="default" />
                </div>
                
                {/* Soluções - Categoria Visual */}
                <div>
                  <h3 className="text-gray-700 font-bold text-lg mb-3 px-4">{t('mobile.solutions')}</h3>
                  <div className="grid grid-cols-1 gap-3">
                    {services.map((service) => {
                      const Icon = service.icon
                      return (
                        <Link
                          key={service.href}
                          href={service.href}
                          className="flex items-center space-x-4 p-4 mx-4 rounded-lg hover:bg-gradient-to-r hover:from-gray-50 hover:to-primary-50 transition-all touch-target border border-transparent hover:border-primary-200"
                          onClick={() => setIsOpen(false)}
                        >
                          <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${service.color} flex items-center justify-center flex-shrink-0`}>
                            <Icon className="w-6 h-6 text-white" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="font-semibold text-gray-900">{service.name}</div>
                            <div className="text-sm text-gray-600 truncate">{service.description}</div>
                          </div>
                          <ChevronDown className="w-5 h-5 text-gray-400 rotate-[-90deg] flex-shrink-0" />
                        </Link>
                      )
                    })}
                  </div>
                </div>

                {/* Outros Links */}
                <div className="border-t border-gray-200 pt-4">
                  <div className="flex flex-col space-y-2">
                    {otherLinks.map((link) => {
                      const Icon = link.icon
                      return (
                        <Link
                          key={link.href}
                          href={link.href}
                          className="flex items-center space-x-3 px-4 py-3 text-gray-700 hover:text-primary-600 hover:bg-primary-50 transition-colors touch-target rounded-lg mx-4"
                          onClick={() => setIsOpen(false)}
                        >
                          <Icon className="w-5 h-5" />
                          <span className="font-medium">{link.name}</span>
                        </Link>
                      )
                    })}
                  </div>
                </div>

                {/* CTA Mobile */}
                <div className="px-4 pt-4 border-t border-gray-200">
                  <Link
                    href="/contato"
                    className="block text-center px-6 py-4 rounded-lg font-semibold text-white touch-target"
                    style={{
                      background: 'linear-gradient(135deg, #8B5CF6 0%, #06B6D4 100%)',
                    }}
                    onClick={() => setIsOpen(false)}
                  >
                    <span className="flex items-center justify-center space-x-2">
                      <Sparkles className="w-5 h-5" />
                      <span>{tNav('talkToAI')}</span>
                    </span>
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  )
}

