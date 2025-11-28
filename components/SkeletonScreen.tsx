'use client'

import { motion } from 'framer-motion'
import { useEffect } from 'react'

interface SkeletonScreenProps {
  variant?: 'text' | 'card' | 'image' | 'circle' | 'custom'
  width?: string | number
  height?: string | number
  className?: string
  lines?: number
}

/**
 * Componente de Skeleton Screen para estados de loading
 * Mantém percepção de velocidade durante carregamento
 */
export default function SkeletonScreen({
  variant = 'card',
  width,
  height,
  className = '',
  lines = 3,
}: SkeletonScreenProps) {
  const baseClasses = 'bg-gradient-to-r from-gray-200 via-gray-300 to-gray-200 bg-[length:200%_100%] animate-shimmer rounded'

  // Adicionar keyframe de shimmer ao CSS se não existir
  useEffect(() => {
    if (typeof document !== 'undefined') {
      const style = document.createElement('style')
      style.textContent = `
        @keyframes shimmer {
          0% { background-position: -200% 0; }
          100% { background-position: 200% 0; }
        }
        .animate-shimmer {
          animation: shimmer 2s infinite;
        }
      `
      if (!document.head.querySelector('style[data-skeleton]')) {
        style.setAttribute('data-skeleton', 'true')
        document.head.appendChild(style)
      }
    }
  }, [])

  if (variant === 'text') {
    return (
      <div className={`space-y-2 ${className}`}>
        {Array.from({ length: lines }).map((_, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: i * 0.1 }}
            className={`${baseClasses}`}
            style={{
              width: i === lines - 1 ? '60%' : '100%',
              height: height || '1rem',
            }}
          />
        ))}
      </div>
    )
  }

  if (variant === 'circle') {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className={`${baseClasses} ${className}`}
        style={{
          width: width || 64,
          height: height || 64,
          borderRadius: '50%',
        }}
      />
    )
  }

  if (variant === 'image') {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className={`${baseClasses} ${className}`}
        style={{
          width: width || '100%',
          height: height || '200px',
          aspectRatio: '16/9',
        }}
      />
    )
  }

  if (variant === 'card') {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className={`${baseClasses} p-6 ${className}`}
        style={{ width: width || '100%', height: height || '300px' }}
      >
        <div className="space-y-4">
          <div className={`${baseClasses} h-6 w-3/4`} />
          <div className={`${baseClasses} h-4 w-full`} />
          <div className={`${baseClasses} h-4 w-5/6`} />
        </div>
      </motion.div>
    )
  }

  // Custom
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className={`${baseClasses} ${className}`}
      style={{ width, height }}
    />
  )
}

