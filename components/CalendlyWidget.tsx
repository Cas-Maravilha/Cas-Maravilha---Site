'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { X, Calendar, Clock } from 'lucide-react'
import { useEffect } from 'react'

interface CalendlyWidgetProps {
  isOpen: boolean
  onClose: () => void
}

declare global {
  interface Window {
    Calendly: any
  }
}

export default function CalendlyWidget({ isOpen, onClose }: CalendlyWidgetProps) {
  useEffect(() => {
    // Carregar script do Calendly se ainda não estiver carregado
    if (isOpen && !window.Calendly) {
      const script = document.createElement('script')
      script.src = 'https://assets.calendly.com/assets/external/widget.js'
      script.async = true
      document.body.appendChild(script)

      return () => {
        // Cleanup opcional
      }
    }
  }, [isOpen])

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4"
          >
            {/* Modal */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-2xl max-w-4xl w-full h-[90vh] relative overflow-hidden shadow-2xl flex flex-col"
            >
              {/* Header */}
              <div className="bg-gradient-to-r from-primary-600 to-secondary-500 p-6 flex items-center justify-between flex-shrink-0">
                <div className="flex items-center space-x-3">
                  <Calendar className="w-6 h-6 text-white" />
                  <div>
                    <h2 className="text-2xl font-bold text-white">Agendar Consultoria Gratuita</h2>
                    <p className="text-white/90 text-sm flex items-center space-x-1">
                      <Clock className="w-4 h-4" />
                      <span>30 minutos • Sem compromisso</span>
                    </p>
                  </div>
                </div>
                <button
                  onClick={onClose}
                  className="text-white hover:text-gray-200 transition-colors p-2 hover:bg-white/20 rounded-lg"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              {/* Calendly Embed */}
              <div className="flex-1 overflow-hidden">
                <div
                  className="calendly-inline-widget h-full"
                  data-url="https://calendly.com/casmaravilha/consultoria-gratuita"
                  style={{ minWidth: '320px', height: '100%' }}
                >
                  {/* Fallback se Calendly não carregar */}
                  <div className="flex items-center justify-center h-full bg-gray-50">
                    <div className="text-center p-8">
                      <Calendar className="w-16 h-16 text-primary-600 mx-auto mb-4" />
                      <h3 className="text-xl font-bold mb-2">Carregando calendário...</h3>
                      <p className="text-gray-600 mb-6">
                        Se o calendário não aparecer, você pode agendar diretamente:
                      </p>
                      <a
                        href="https://calendly.com/casmaravilha/consultoria-gratuita"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-block px-6 py-3 bg-gradient-to-r from-primary-600 to-secondary-500 text-white rounded-lg font-semibold hover:opacity-90 transition-opacity"
                      >
                        Abrir Calendly
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}

