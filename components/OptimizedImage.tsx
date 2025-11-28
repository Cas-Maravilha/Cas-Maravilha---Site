'use client'

import { useState, useMemo } from 'react'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { useAdaptiveLoading } from '@/hooks/useAdaptiveLoading'

interface OptimizedImageProps {
  src: string
  alt: string
  width?: number
  height?: number
  className?: string
  priority?: boolean
  sizes?: string
  objectFit?: 'contain' | 'cover' | 'fill' | 'none' | 'scale-down'
  quality?: number
  blurDataURL?: string
}

/**
 * Componente de imagem otimizado com:
 * - Lazy loading automático
 * - Suporte AVIF e WebP (Next.js faz automaticamente)
 * - Responsive com srcset automático
 * - Skeleton durante carregamento
 * - Blur placeholder para melhor UX
 * - Otimização de bandwidth
 * - Otimização adaptativa para Angola 🇦🇴: ajusta qualidade baseado na conexão
 * 
 * O Next.js 14+ automaticamente:
 * - Converte para AVIF/WebP quando suportado
 * - Gera múltiplos tamanhos responsivos
 * - Otimiza qualidade baseado no dispositivo
 */
export default function OptimizedImage({
  src,
  alt,
  width,
  height,
  className = '',
  priority = false,
  sizes = '(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw',
  objectFit = 'cover',
  quality = 85,
  blurDataURL,
}: OptimizedImageProps) {
  const [isLoaded, setIsLoaded] = useState(false)
  const [hasError, setHasError] = useState(false)
  
  // Detectar qualidade de conexão para ajustar qualidade da imagem
  const { isSlowConnection, isMediumConnection, isFastConnection, saveData } = useAdaptiveLoading()
  
  // Ajustar qualidade baseado na conexão (otimização para Angola 🇦🇴)
  const adaptiveQuality = useMemo(() => {
    // Se o usuário tem "Data Saver" ativado, reduzir qualidade
    if (saveData) {
      return Math.min(quality, 60)
    }
    
    // Conexão lenta: reduzir qualidade para economizar dados
    if (isSlowConnection) {
      return Math.min(quality, 60)
    }
    
    // Conexão média: qualidade moderada
    if (isMediumConnection) {
      return Math.min(quality, 75)
    }
    
    // Conexão rápida: usar qualidade original
    if (isFastConnection) {
      return quality
    }
    
    // Fallback: usar qualidade original
    return quality
  }, [quality, isSlowConnection, isMediumConnection, isFastConnection, saveData])

  // Blur placeholder padrão (1x1 pixel transparente)
  // Você pode gerar um blurDataURL específico para cada imagem usando ferramentas como:
  // - https://plaiceholder.co/
  // - https://blurha.sh/
  // - Ou usar a função getBlurDataURL do Next.js
  const defaultBlurDataURL = blurDataURL || 'data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAAIAAoDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAhEAACAQMDBQAAAAAAAAAAAAABAgMABAUGIWGRkqGx0f/EABUBAQEAAAAAAAAAAAAAAAAAAAMF/8QAGhEAAgIDAAAAAAAAAAAAAAAAAAECEgMRkf/aAAwDAQACEQADAD8AltJagyeH0AthI5xdrLcNM91BF5pX2HaH9bcfaSXWGaRmknyJckliyjqTzSlT54b6bk+h0R//2Q=='

  return (
    <div className={`relative overflow-hidden ${className}`} style={{ width, height }}>
      {/* Skeleton Screen - Mostra enquanto carrega */}
      {!isLoaded && !hasError && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute inset-0 bg-gradient-to-r from-gray-200 via-gray-300 to-gray-200 animate-pulse"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-shimmer" />
        </motion.div>
      )}

      {/* Imagem Otimizada do Next.js */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: isLoaded ? 1 : 0 }}
        transition={{ duration: 0.3 }}
        className="relative w-full h-full"
      >
        <Image
          src={src}
          alt={alt}
          width={width || 800}
          height={height || 600}
          className={`w-full h-full object-${objectFit}`}
          priority={priority}
          sizes={sizes}
          quality={adaptiveQuality}
          placeholder="blur"
          blurDataURL={defaultBlurDataURL}
          onLoad={() => setIsLoaded(true)}
          onError={() => {
            setHasError(true)
            setIsLoaded(true)
          }}
          // Next.js automaticamente:
          // - Serve AVIF quando suportado pelo navegador
          // - Fallback para WebP
          // - Fallback para formato original se necessário
          // - Gera múltiplos tamanhos responsivos
          // - Qualidade adaptativa baseada na conexão (Angola 🇦🇴)
        />
      </motion.div>

      {/* Fallback de erro */}
      {hasError && (
        <div className="absolute inset-0 flex items-center justify-center bg-gray-100 text-gray-400">
          <span className="text-4xl">📷</span>
        </div>
      )}
    </div>
  )
}
