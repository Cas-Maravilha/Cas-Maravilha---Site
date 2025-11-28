'use client'

import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'

/**
 * Visualização animada de dados
 * 
 * Componente visual que demonstra a transformação de dados desorganizados
 * em uma estrutura organizada através de animações fluidas. Usado no hero
 * da página inicial para comunicar o valor da automação.
 * 
 * @component
 * @example
 * ```tsx
 * <DataVisualization />
 * ```
 * 
 * @returns {JSX.Element} Visualização animada com nós de dados, linhas conectadas e partículas
 * 
 * @remarks
 * - Cria 20 nós de dados que se organizam em uma grade 5x4
 * - Animações sequenciais com delays escalonados
 * - Linhas SVG conectando os nós com gradientes
 * - Partículas flutuantes para efeito visual
 * - Grid de fundo para contexto visual
 * - Otimizado para performance com Framer Motion
 * 
 * @animation
 * - Fase 1: Nós aparecem em posições aleatórias (0-1.5s)
 * - Fase 2: Nós se movem para posições organizadas (1.5-2.5s)
 * - Fase 3: Linhas conectam os nós (2-3s)
 * - Fase 4: Linha final aparece (2.5s)
 * - Fase 5: Partículas flutuantes contínuas (3s+)
 */
export default function DataVisualization() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  // Criar nós de dados
  const nodes = Array.from({ length: 20 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    delay: i * 0.1,
  }))

  return (
    <div className="relative w-full h-full min-h-[400px] md:min-h-[500px]">
      {/* Background Grid */}
      <div className="absolute inset-0 opacity-20">
        <div className="w-full h-full" style={{
          backgroundImage: `
            linear-gradient(rgba(59, 130, 246, 0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(59, 130, 246, 0.1) 1px, transparent 1px)
          `,
          backgroundSize: '40px 40px',
        }}></div>
      </div>

      {/* Nós de dados desorganizados inicialmente */}
      {nodes.map((node, index) => (
        <motion.div
          key={`node-${node.id}`}
          initial={{ 
            x: `${node.x}%`, 
            y: `${node.y}%`,
            scale: 0,
            opacity: 0
          }}
          animate={isVisible ? {
            x: `${50 + (index % 5 - 2) * 8}%`,
            y: `${30 + Math.floor(index / 5) * 15}%`,
            scale: 1,
            opacity: 1
          } : {}}
          transition={{
            duration: 1.5,
            delay: node.delay,
            type: 'spring',
            stiffness: 50,
            damping: 15
          }}
          className="absolute w-3 h-3 bg-gradient-to-br from-primary-500 to-secondary-400 rounded-full shadow-lg"
        />
      ))}

      {/* SVG para linhas conectando os nós */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none">
        <defs>
          <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#06B6D4" stopOpacity="0.5" />
          </linearGradient>
        </defs>
        {isVisible && nodes.map((node, index) => {
          if (index === nodes.length - 1) return null
          
          const startX = 50 + (index % 5 - 2) * 8
          const startY = 30 + Math.floor(index / 5) * 15
          const endX = 50 + ((index + 1) % 5 - 2) * 8
          const endY = 30 + Math.floor((index + 1) / 5) * 15

          return (
            <motion.line
              key={`line-${index}`}
              x1={`${startX}%`}
              y1={`${startY}%`}
              x2={`${endX}%`}
              y2={`${endY}%`}
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 0.3 }}
              transition={{
                duration: 1,
                delay: node.delay + 0.5,
                ease: 'easeInOut'
              }}
              stroke="url(#lineGradient)"
              strokeWidth="2"
            />
          )
        })}
      </svg>

      {/* Linha reta final (resultado organizado) */}
      <motion.div
        initial={{ scaleX: 0, opacity: 0 }}
        animate={isVisible ? { scaleX: 1, opacity: 1 } : {}}
        transition={{ duration: 1, delay: 2.5 }}
        className="absolute bottom-20 left-1/2 transform -translate-x-1/2 w-3/4 h-1 bg-gradient-to-r from-primary-500 via-secondary-400 to-primary-500 rounded-full shadow-2xl"
        style={{
          boxShadow: '0 0 20px rgba(139, 92, 246, 0.5), 0 0 40px rgba(6, 182, 212, 0.3)'
        }}
      />


      {/* Partículas flutuantes */}
      {Array.from({ length: 8 }).map((_, i) => (
        <motion.div
          key={`particle-${i}`}
          initial={{ 
            x: '50%',
            y: '50%',
            scale: 0,
            opacity: 0
          }}
          animate={isVisible ? {
            x: `${50 + (Math.random() - 0.5) * 40}%`,
            y: `${50 + (Math.random() - 0.5) * 40}%`,
            scale: [0, 1, 0],
            opacity: [0, 0.6, 0]
          } : {}}
          transition={{
            duration: 3,
            delay: 3 + i * 0.3,
            repeat: Infinity,
            repeatDelay: 2
          }}
          className="absolute w-2 h-2 bg-cyan-400 rounded-full blur-sm"
        />
      ))}
    </div>
  )
}

