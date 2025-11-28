'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { X, Play, Video, WifiOff } from 'lucide-react'
import { useState } from 'react'
import { useAdaptiveLoading } from '@/hooks/useAdaptiveLoading'

interface DemoVideoProps {
  isOpen: boolean
  onClose: () => void
}

/**
 * Componente de vídeo demo em modal
 * Otimizado para Angola 🇦🇴: não carrega iframe em conexões lentas
 */
export default function DemoVideo({ isOpen, onClose }: DemoVideoProps) {
  const [isPlaying, setIsPlaying] = useState(false)
  
  // Detectar qualidade de conexão para otimização adaptativa
  const { shouldLoadHeavyAssets, isOnline, isSlowConnection } = useAdaptiveLoading()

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
              className="bg-white rounded-2xl max-w-4xl w-full relative overflow-hidden shadow-2xl"
            >
              {/* Header */}
              <div className="bg-gradient-to-r from-primary-600 to-secondary-500 p-6 flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <Video className="w-6 h-6 text-white" />
                  <h2 className="text-2xl font-bold text-white">Demo Personalizada - Agentes de IA</h2>
                </div>
                <button
                  onClick={onClose}
                  className="text-white hover:text-gray-200 transition-colors p-2 hover:bg-white/20 rounded-lg"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              {/* Video Container */}
              <div className="relative bg-gray-900 aspect-video">
                {/* Otimização para Angola 🇦🇴: não carregar iframe em conexões lentas */}
                {!shouldLoadHeavyAssets || !isOnline || isSlowConnection ? (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center px-4">
                      <WifiOff className="w-16 h-16 text-white/60 mx-auto mb-4" />
                      <p className="text-white text-lg font-semibold mb-2">
                        Conexão lenta detectada
                      </p>
                      <p className="text-white/80 text-sm mb-4">
                        Para uma melhor experiência, conecte-se a uma rede mais rápida
                      </p>
                      <p className="text-white/60 text-xs">
                        O vídeo será carregado automaticamente quando sua conexão melhorar
                      </p>
                    </div>
                  </div>
                ) : !isPlaying ? (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => setIsPlaying(true)}
                        className="w-24 h-24 bg-gradient-to-r from-primary-600 to-secondary-500 rounded-full flex items-center justify-center shadow-2xl mb-4"
                      >
                        <Play className="w-12 h-12 text-white ml-1" fill="white" />
                      </motion.button>
                      <p className="text-white text-lg">Clique para assistir a demo</p>
                    </div>
                  </div>
                ) : (
                  <iframe
                    className="w-full h-full"
                    src="https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1"
                    title="Demo - Agentes de IA CASMARAVILHA"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  ></iframe>
                )}
              </div>

              {/* Footer */}
              <div className="p-6 bg-gray-50">
                <p className="text-gray-700 mb-4">
                  Esta demo mostra como nossos Agentes de IA podem transformar seu atendimento ao cliente, 
                  reduzindo tempo de resposta e aumentando a satisfação.
                </p>
                <div className="flex flex-col sm:flex-row gap-3">
                  <a
                    href="/contato"
                    className="flex-1 px-6 py-3 bg-gradient-to-r from-primary-600 to-secondary-500 text-white rounded-lg font-semibold text-center hover:opacity-90 transition-opacity"
                  >
                    Falar com Especialista
                  </a>
                  <a
                    href="/servicos/agentes-ia"
                    className="flex-1 px-6 py-3 bg-white border-2 border-gray-300 text-gray-700 rounded-lg font-semibold text-center hover:border-primary-600 hover:text-primary-600 transition-colors"
                  >
                    Ver Mais Detalhes
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}

