'use client'

import { useState, useEffect } from 'react'
import { Link } from '@/lib/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { MessageCircle, X, ArrowRight } from 'lucide-react'
import { trackCTAClick, trackEvent } from '@/lib/analytics'

/**
 * CTA (Call-to-Action) flutuante
 * 
 * Componente de call-to-action que aparece após 3 segundos na página,
 * oferecendo ações rápidas de contato. Respeita preferência do usuário
 * de não ser exibido novamente após fechamento.
 * 
 * @component
 * @example
 * ```tsx
 * <FloatingCTA />
 * ```
 * 
 * @returns {JSX.Element} CTA flutuante com opções de contato e WhatsApp
 * 
 * @remarks
 * - Aparece automaticamente após 3 segundos
 * - Persiste preferência de fechamento no localStorage
 * - Rastreia eventos de exibição, clique e fechamento via analytics
 * - Posicionado fixo no canto inferior direito
 * - Animações de entrada/saída suaves
 * - Botão de fechar sempre visível
 * 
 * @actions
 * - "Falar com Especialista" → Redireciona para /contato
 * - "WhatsApp" → Abre WhatsApp com número pré-configurado
 * 
 * @analytics
 * - Evento 'cta_shown' quando exibido
 * - Evento 'cta_clicked' quando botão é clicado
 * - Evento 'cta_dismissed' quando fechado pelo usuário
 */
export default function FloatingCTA() {
  const [isVisible, setIsVisible] = useState(false)
  const [isDismissed, setIsDismissed] = useState(false)

  useEffect(() => {
    // Mostrar após 3 segundos e se não foi fechado antes
    const timer = setTimeout(() => {
      const dismissed = localStorage.getItem('floating-cta-dismissed')
      if (!dismissed) {
        setIsVisible(true)
        // Rastrear quando o CTA é exibido
        trackEvent('cta_shown', {
          cta_type: 'floating',
          location: 'bottom-right'
        })
      }
    }, 3000)

    return () => clearTimeout(timer)
  }, [])

  const handleDismiss = () => {
    setIsVisible(false)
    setIsDismissed(true)
    localStorage.setItem('floating-cta-dismissed', 'true')
    // Rastrear quando o CTA é fechado
    trackEvent('cta_dismissed', {
      cta_type: 'floating',
      location: 'bottom-right'
    })
  }

  const handleCTAClick = (action: string) => {
    trackCTAClick('floating_cta', 'floating')
    trackEvent('cta_clicked', {
      cta_type: 'floating',
      action,
      location: 'bottom-right'
    })
    handleDismiss()
  }

  if (isDismissed || !isVisible) return null

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: 100, scale: 0.8 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 100, scale: 0.8 }}
          transition={{ type: 'spring', damping: 25, stiffness: 200 }}
          className="fixed bottom-6 right-6 z-50 max-w-sm"
        >
          <div className="bg-white rounded-xl shadow-2xl border border-gray-200 p-6 relative">
            <button
              onClick={handleDismiss}
              className="absolute top-2 right-2 text-gray-400 hover:text-gray-600 transition-colors touch-target"
              aria-label="Fechar notificação"
            >
              <X className="w-5 h-5" />
            </button>
            
            <div className="mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-primary-600 to-accent-600 rounded-full flex items-center justify-center mb-3">
                <MessageCircle className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-1">
                Precisa de Ajuda?
              </h3>
              <p className="text-sm text-gray-600">
                Fale com nossos especialistas e descubra como podemos ajudar seu negócio.
              </p>
            </div>

            <div className="flex gap-3">
              <Link
                href="/contato"
                className="flex-1 btn-primary text-center py-2.5 text-sm flex items-center justify-center space-x-2"
                onClick={() => handleCTAClick('contact_form')}
              >
                <span>Falar com Especialista</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href="https://wa.me/244XXXXXXXXX"
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2.5 bg-green-500 text-white rounded-lg font-semibold hover:bg-green-600 transition-colors text-sm"
                onClick={() => handleCTAClick('whatsapp')}
              >
                WhatsApp
              </a>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

