'use client'

import { useState, useRef } from 'react'
import { motion } from 'framer-motion'
import { Play, Pause, Volume2, VolumeX, FileText, Download } from 'lucide-react'
import { useAdaptiveLoading } from '@/hooks/useAdaptiveLoading'
import OptimizedImage from './OptimizedImage'

interface CaseVideoProps {
  title: string
  videoUrl: string
  thumbnail?: string
  duration?: string
  beforeAfter?: {
    before: string
    after: string
  }
  testimonial?: {
    name: string
    role: string
    company: string
    quote: string
  }
  results?: {
    label: string
    value: string
  }[]
  transcript?: string
  downloadTranscript?: boolean
}

/**
 * Componente de vídeo de caso de sucesso
 * Otimizado para Angola 🇦🇴: usa thumbnail em conexões lentas
 */
export default function CaseVideo({
  title,
  videoUrl,
  thumbnail,
  duration,
  beforeAfter,
  testimonial,
  results,
  transcript,
  downloadTranscript = true
}: CaseVideoProps) {
  const [isPlaying, setIsPlaying] = useState(false)
  const [isMuted, setIsMuted] = useState(false)
  const [showTranscript, setShowTranscript] = useState(false)
  const videoRef = useRef<HTMLVideoElement>(null)
  
  // Detectar qualidade de conexão para otimização adaptativa
  const { shouldLoadHeavyAssets, isOnline } = useAdaptiveLoading()

  const handlePlayPause = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause()
      } else {
        videoRef.current.play()
      }
      setIsPlaying(!isPlaying)
    }
  }

  const handleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted
      setIsMuted(!isMuted)
    }
  }

  const handleDownloadTranscript = () => {
    if (transcript) {
      const blob = new Blob([transcript], { type: 'text/plain' })
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `${title}-transcricao.txt`
      document.body.appendChild(a)
      a.click()
      document.body.removeChild(a)
      URL.revokeObjectURL(url)
    }
  }

  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <div className="text-center mb-12">
          <h2 className="headline-2 mb-4 text-gray-900">{title}</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Veja resultados reais de clientes que transformaram seus processos
          </p>
        </div>

        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Vídeo Principal */}
            <div className="lg:col-span-2">
              <div className="relative bg-black rounded-2xl overflow-hidden shadow-2xl">
                {/* Otimização para Angola 🇦🇴: mostrar thumbnail em conexões lentas */}
                {!shouldLoadHeavyAssets || !isOnline ? (
                  <div className="relative w-full aspect-video">
                    {thumbnail ? (
                      <OptimizedImage
                        src={thumbnail}
                        alt={title}
                        className="w-full h-full"
                        objectFit="cover"
                        priority
                      />
                    ) : (
                      <div className="w-full h-full bg-gradient-to-br from-primary-50 to-secondary-50 flex items-center justify-center">
                        <div className="text-center">
                          <Play className="w-16 h-16 text-primary-600 mx-auto mb-4" />
                          <p className="text-gray-600">Conexão lenta detectada</p>
                          <p className="text-sm text-gray-500 mt-2">Vídeo disponível em conexões mais rápidas</p>
                        </div>
                      </div>
                    )}
                    {/* Overlay com botão de play desabilitado */}
                    <div className="absolute inset-0 flex items-center justify-center bg-black/20">
                      <div className="text-center">
                        <div className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center mb-4">
                          <Play className="w-10 h-10 text-white ml-1" fill="white" />
                        </div>
                        <p className="text-white font-semibold">Melhore sua conexão para assistir</p>
                      </div>
                    </div>
                  </div>
                ) : (
                  <video
                    ref={videoRef}
                    src={videoUrl}
                    poster={thumbnail}
                    className="w-full h-auto"
                    onPlay={() => setIsPlaying(true)}
                    onPause={() => setIsPlaying(false)}
                    controls={false}
                  />
                )}

                {/* Controles */}
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <button
                        onClick={handlePlayPause}
                        className="w-10 h-10 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center text-white transition-colors"
                        aria-label={isPlaying ? "Pausar vídeo" : "Reproduzir vídeo"}
                      >
                        {isPlaying ? (
                          <Pause className="w-5 h-5" />
                        ) : (
                          <Play className="w-5 h-5 ml-0.5" />
                        )}
                      </button>
                      <button
                        onClick={handleMute}
                        className="w-10 h-10 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center text-white transition-colors"
                        aria-label={isMuted ? "Ativar som" : "Silenciar vídeo"}
                      >
                        {isMuted ? (
                          <VolumeX className="w-5 h-5" />
                        ) : (
                          <Volume2 className="w-5 h-5" />
                        )}
                      </button>
                      {duration && (
                        <span className="text-white text-sm">{duration}</span>
                      )}
                    </div>
                    {transcript && (
                      <button
                        onClick={() => setShowTranscript(!showTranscript)}
                        className="px-4 py-2 bg-white/20 hover:bg-white/30 rounded-lg text-white text-sm font-semibold transition-colors flex items-center space-x-2"
                        aria-label={showTranscript ? "Ocultar legendas" : "Mostrar legendas"}
                        aria-expanded={showTranscript}
                      >
                        <FileText className="w-4 h-4" />
                        <span>Legendas</span>
                      </button>
                    )}
                  </div>
                </div>

                {/* Legendas/Transcrição */}
                {showTranscript && transcript && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="absolute top-0 left-0 right-0 bg-black/90 p-4 max-h-32 overflow-y-auto"
                  >
                    <p className="text-white text-sm leading-relaxed">{transcript}</p>
                  </motion.div>
                )}
              </div>

              {/* Download Transcript */}
              {transcript && downloadTranscript && (
                <div className="mt-4 flex justify-end">
                  <button
                    onClick={handleDownloadTranscript}
                    className="flex items-center space-x-2 text-primary-600 hover:text-primary-700 font-semibold transition-colors"
                  >
                    <Download className="w-4 h-4" />
                    <span>Baixar Transcrição</span>
                  </button>
                </div>
              )}
            </div>

            {/* Sidebar - Informações */}
            <div className="space-y-6">
              {/* Antes/Depois */}
              {beforeAfter && (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className="bg-gradient-to-br from-gray-50 to-primary-50 rounded-xl p-6 border-2 border-primary-200"
                >
                  <h3 className="font-bold text-lg mb-4 text-gray-900">Antes vs Depois</h3>
                  <div className="space-y-3">
                    <div>
                      <div className="text-xs font-semibold text-gray-600 mb-1">Antes</div>
                      <div className="text-sm text-gray-700 bg-red-50 p-3 rounded-lg border border-red-200">
                        {beforeAfter.before}
                      </div>
                    </div>
                    <div>
                      <div className="text-xs font-semibold text-gray-600 mb-1">Depois</div>
                      <div className="text-sm text-gray-700 bg-tertiary-50 p-3 rounded-lg border border-tertiary-200">
                        {beforeAfter.after}
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Depoimento */}
              {testimonial && (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 }}
                  className="bg-white rounded-xl p-6 border-2 border-primary-200 shadow-lg"
                >
                  <div className="text-4xl text-primary-200 mb-3">"</div>
                  <p className="text-gray-700 mb-4 italic">{testimonial.quote}</p>
                  <div className="border-t border-gray-200 pt-4">
                    <div className="font-bold text-gray-900">{testimonial.name}</div>
                    <div className="text-sm text-gray-600">{testimonial.role}</div>
                    <div className="text-sm text-primary-600 font-semibold">{testimonial.company}</div>
                  </div>
                </motion.div>
              )}

              {/* Resultados Mensuráveis */}
              {results && results.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 }}
                  className="bg-gradient-to-br from-tertiary-50 to-tertiary-100 rounded-xl p-6 border-2 border-tertiary-300"
                >
                  <h3 className="font-bold text-lg mb-4 text-tertiary-700">Resultados</h3>
                  <div className="space-y-3">
                    {results.map((result, index) => (
                      <div key={index} className="flex justify-between items-center">
                        <span className="text-sm text-gray-700">{result.label}</span>
                        <span className="text-lg font-bold text-tertiary-700">{result.value}</span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

