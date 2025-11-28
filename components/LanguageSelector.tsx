'use client'

import { useState } from 'react'
import { useLocale, useTranslations } from 'next-intl'
import { useRouter, usePathname } from '@/lib/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown, Globe, Check } from 'lucide-react'
import { locales, type Locale } from '@/i18n'

interface LanguageSelectorProps {
  className?: string
  variant?: 'default' | 'compact' | 'minimal'
}

const languageNames: Record<Locale, { name: string; native: string; flag: string }> = {
  pt: { name: 'Portuguese', native: 'Português', flag: '🇦🇴' },
  en: { name: 'English', native: 'English', flag: '🇬🇧' },
}

/**
 * Componente seletor de idioma
 * 
 * Permite ao usuário escolher entre os idiomas suportados
 * Atualiza a URL mantendo a rota atual
 * 
 * @example
 * ```tsx
 * <LanguageSelector />
 * <LanguageSelector variant="compact" />
 * <LanguageSelector variant="minimal" />
 * ```
 */
export default function LanguageSelector({
  className = '',
  variant = 'default',
}: LanguageSelectorProps) {
  const locale = useLocale() as Locale
  const router = useRouter()
  const pathname = usePathname()
  const t = useTranslations('common')
  const [isOpen, setIsOpen] = useState(false)

  const currentLanguage = languageNames[locale]

  const switchLocale = (newLocale: Locale) => {
    // Remover o locale atual do pathname
    const pathWithoutLocale = pathname.replace(`/${locale}`, '') || '/'
    
    // Construir nova URL com novo locale
    const newPath = `/${newLocale}${pathWithoutLocale}`
    
    router.push(newPath)
    setIsOpen(false)
  }

  if (variant === 'minimal') {
    return (
      <div className={`relative ${className}`}>
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="flex items-center space-x-1 px-2 py-1 text-sm font-semibold text-gray-700 hover:text-primary-600 transition-colors"
          aria-label={`Idioma atual: ${currentLanguage.native}`}
        >
          <span>{currentLanguage.flag}</span>
          <span className="uppercase">{locale}</span>
          <ChevronDown className={`w-4 h-4 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
        </button>

        <AnimatePresence>
          {isOpen && (
            <>
              <div
                className="fixed inset-0 z-10"
                onClick={() => setIsOpen(false)}
              />
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="absolute right-0 top-full mt-2 bg-white rounded-lg shadow-xl border border-gray-200 py-2 z-20 min-w-[180px]"
              >
                {locales.map((loc) => {
                  const lang = languageNames[loc]
                  return (
                    <button
                      key={loc}
                      onClick={() => switchLocale(loc)}
                      className={`w-full flex items-center space-x-3 px-4 py-2 text-left hover:bg-primary-50 transition-colors ${
                        locale === loc ? 'bg-primary-50 text-primary-600 font-semibold' : 'text-gray-700'
                      }`}
                    >
                      <span className="text-lg">{lang.flag}</span>
                      <div className="flex-1">
                        <div className="text-sm font-medium">{lang.native}</div>
                        <div className="text-xs text-gray-500">{lang.name}</div>
                      </div>
                      {locale === loc && (
                        <Check className="w-4 h-4 text-primary-600" />
                      )}
                    </button>
                  )
                })}
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </div>
    )
  }

  if (variant === 'compact') {
    return (
      <div className={`relative ${className}`}>
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="flex items-center space-x-2 px-3 py-2 bg-white border border-gray-200 rounded-lg hover:border-primary-500 transition-colors text-sm font-medium text-gray-700"
          aria-label={`Idioma atual: ${currentLanguage.native}`}
        >
          <Globe className="w-4 h-4" />
          <span>{currentLanguage.flag}</span>
          <span className="uppercase">{locale}</span>
          <ChevronDown className={`w-3 h-3 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
        </button>

        <AnimatePresence>
          {isOpen && (
            <>
              <div
                className="fixed inset-0 z-10"
                onClick={() => setIsOpen(false)}
              />
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="absolute right-0 top-full mt-2 bg-white rounded-lg shadow-xl border border-gray-200 py-2 z-20 min-w-[200px]"
              >
                {locales.map((loc) => {
                  const lang = languageNames[loc]
                  return (
                    <button
                      key={loc}
                      onClick={() => switchLocale(loc)}
                      className={`w-full flex items-center space-x-3 px-4 py-2 text-left hover:bg-primary-50 transition-colors ${
                        locale === loc ? 'bg-primary-50 text-primary-600 font-semibold' : 'text-gray-700'
                      }`}
                    >
                      <span className="text-lg">{lang.flag}</span>
                      <div className="flex-1">
                        <div className="text-sm font-medium">{lang.native}</div>
                        <div className="text-xs text-gray-500">{lang.name}</div>
                      </div>
                      {locale === loc && (
                        <Check className="w-4 h-4 text-primary-600" />
                      )}
                    </button>
                  )
                })}
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </div>
    )
  }

  // Variant default
  return (
    <div className={`relative ${className}`}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center space-x-3 px-4 py-2 bg-white border-2 border-gray-200 rounded-lg hover:border-primary-500 transition-colors"
        aria-label={`Idioma atual: ${currentLanguage.native}`}
      >
        <Globe className="w-5 h-5 text-primary-600" />
        <div className="text-left">
          <div className="text-xs text-gray-500">Idioma</div>
          <div className="text-sm font-semibold text-gray-900 flex items-center space-x-2">
            <span>{currentLanguage.flag}</span>
            <span>{currentLanguage.native}</span>
          </div>
        </div>
        <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      <AnimatePresence>
        {isOpen && (
          <>
            <div
              className="fixed inset-0 z-10"
              onClick={() => setIsOpen(false)}
            />
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="absolute right-0 top-full mt-2 bg-white rounded-lg shadow-xl border border-gray-200 py-2 z-20 min-w-[240px]"
            >
              {locales.map((loc) => {
                const lang = languageNames[loc]
                return (
                  <button
                    key={loc}
                    onClick={() => switchLocale(loc)}
                    className={`w-full flex items-center space-x-3 px-4 py-3 text-left hover:bg-primary-50 transition-colors ${
                      locale === loc ? 'bg-primary-50 text-primary-600 font-semibold' : 'text-gray-700'
                    }`}
                  >
                    <span className="text-xl">{lang.flag}</span>
                    <div className="flex-1">
                      <div className="text-sm font-medium">{lang.native}</div>
                      <div className="text-xs text-gray-500">{lang.name}</div>
                    </div>
                    {locale === loc && (
                      <Check className="w-5 h-5 text-primary-600" />
                    )}
                  </button>
                )
              })}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  )
}

