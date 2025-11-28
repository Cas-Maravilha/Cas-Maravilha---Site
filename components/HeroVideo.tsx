'use client'

import { useState, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { Play, Pause, Volume2, VolumeX } from 'lucide-react'
import OptimizedImage from './OptimizedImage'
import { useAdaptiveLoading } from '@/hooks/useAdaptiveLoading'

interface HeroVideoProps {
  videoSrc?: string
  imageSrc?: string
  alt: string
  className?: string
}

/**
 * Componente Hero com vídeo otimizado para desktop e imagem para mobile
 * - Vídeo: max 5MB, autoplay silenciado, loop
 * - Mobile: Imagem estática otimizada
 * - Controles opcionais
 * - Otimização adaptativa para Angola 🇦🇴: detecta qualidade de conexão
 */
export default function HeroVideo({
  videoSrc,
  imageSrc,
  alt,
  className = '',
}: HeroVideoProps) {
  const [isPlaying, setIsPlaying] = useState(false)
  const [isMuted, setIsMuted] = useState(true)
  const [isMobile, setIsMobile] = useState(false)
  const [isLoaded, setIsLoaded] = useState(false)
  const videoRef = useRef<HTMLVideoElement>(null)
  
  // Detectar qualidade de conexão para otimização adaptativa
  const { shouldLoadHeavyAssets, isOnline } = useAdaptiveLoading()

  useEffect(() => {
    // Detectar mobile
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1024) // lg breakpoint
    }
    
    checkMobile()
    window.addEventListener('resize', checkMobile)
    return () => window.removeEventListener('resize', checkMobile)
  }, [])

  useEffect(() => {
    if (videoRef.current && !isMobile && videoSrc) {
      videoRef.current.muted = isMuted
      if (isPlaying) {
        videoRef.current.play().catch(console.error)
      } else {
        videoRef.current.pause()
      }
    }
  }, [isPlaying, isMuted, isMobile, videoSrc])

  // Auto-play silenciado em desktop
  useEffect(() => {
    if (videoRef.current && !isMobile && videoSrc && !isLoaded) {
      videoRef.current.muted = true
      videoRef.current.play()
        .then(() => {
          setIsPlaying(true)
          setIsLoaded(true)
        })
        .catch(() => {
          // Autoplay bloqueado, mostrar controles
          setIsLoaded(true)
        })
    }
  }, [isMobile, videoSrc, isLoaded])

  // Mobile ou conexão lenta: mostrar imagem ao invés de vídeo
  // Otimização para Angola 🇦🇴: economiza dados em conexões lentas
  if (isMobile || !videoSrc || !shouldLoadHeavyAssets || !isOnline) {
    return (
      <div className={`relative overflow-hidden rounded-2xl ${className}`}>
        {imageSrc ? (
          <OptimizedImage
            src={imageSrc}
            alt={alt}
            className="w-full h-full"
            objectFit="cover"
            priority
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-primary-50 to-secondary-50 flex items-center justify-center">
            <span className="text-6xl">🎬</span>
          </div>
        )}
      </div>
    )
  }

  // Desktop: mostrar vídeo
  return (
    <div className={`relative overflow-hidden rounded-2xl group ${className}`}>
      <video
        ref={videoRef}
        src={videoSrc}
        loop
        playsInline
        muted={isMuted}
        className="w-full h-full object-cover"
        onLoadedData={() => setIsLoaded(true)}
      />

      {/* Overlay sutil */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />

      {/* Controles */}
      <div className="absolute bottom-4 right-4 flex items-center space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
        <button
          onClick={() => setIsPlaying(!isPlaying)}
          className="p-2 bg-white/90 backdrop-blur-sm rounded-full hover:bg-white transition-colors touch-target"
          aria-label={isPlaying ? 'Pausar' : 'Reproduzir'}
        >
          {isPlaying ? (
            <Pause className="w-5 h-5 text-gray-900" />
          ) : (
            <Play className="w-5 h-5 text-gray-900" />
          )}
        </button>
        <button
          onClick={() => setIsMuted(!isMuted)}
          className="p-2 bg-white/90 backdrop-blur-sm rounded-full hover:bg-white transition-colors touch-target"
          aria-label={isMuted ? 'Ativar som' : 'Silenciar'}
        >
          {isMuted ? (
            <VolumeX className="w-5 h-5 text-gray-900" />
          ) : (
            <Volume2 className="w-5 h-5 text-gray-900" />
          )}
        </button>
      </div>

      {/* Loading state */}
      {!isLoaded && (
        <div className="absolute inset-0 bg-gray-200 animate-pulse flex items-center justify-center">
          <div className="w-16 h-16 border-4 border-primary-600 border-t-transparent rounded-full animate-spin" />
        </div>
      )}
    </div>
  )
}

