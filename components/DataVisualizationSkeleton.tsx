'use client'

import { m } from 'framer-motion'

/**
 * Skeleton de loading para o DataVisualization
 * Exibido enquanto o componente está sendo carregado
 */
export default function DataVisualizationSkeleton() {
  return (
    <div className="relative w-full h-full min-h-[400px] md:min-h-[500px]">
      <m.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="absolute inset-0 bg-gradient-to-br from-primary-50 to-secondary-50 rounded-xl"
      >
        {/* Grid Background Skeleton */}
        <div className="absolute inset-0 opacity-20">
          <div
            className="w-full h-full"
            style={{
              backgroundImage: `
                linear-gradient(rgba(59, 130, 246, 0.1) 1px, transparent 1px),
                linear-gradient(90deg, rgba(59, 130, 246, 0.1) 1px, transparent 1px)
              `,
              backgroundSize: '40px 40px',
            }}
          />
        </div>

        {/* Animated Dots Skeleton */}
        {Array.from({ length: 8 }).map((_, i) => (
          <m.div
            key={i}
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 0.3, scale: 1 }}
            transition={{ delay: i * 0.1, duration: 0.5 }}
            className="absolute w-3 h-3 bg-gradient-to-br from-primary-400 to-secondary-400 rounded-full"
            style={{
              left: `${20 + (i % 4) * 20}%`,
              top: `${30 + Math.floor(i / 4) * 20}%`,
            }}
          />
        ))}

        {/* Loading Indicator */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-16 h-16 border-4 border-primary-600 border-t-transparent rounded-full animate-spin opacity-50" />
        </div>
      </m.div>
    </div>
  )
}

