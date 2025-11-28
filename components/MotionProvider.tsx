'use client'

import { LazyMotion, domAnimation } from 'framer-motion'
import { ReactNode } from 'react'

interface MotionProviderProps {
  children: ReactNode
}

/**
 * Provider global para Framer Motion otimizado
 * 
 * Usa LazyMotion com domAnimation para reduzir o bundle em ~20KB
 * Envolve toda a aplicação para que todos os componentes possam usar
 * `m` ao invés de `motion` para melhor performance
 * 
 * @example
 * // No layout.tsx
 * <MotionProvider>
 *   {children}
 * </MotionProvider>
 * 
 * // Nos componentes
 * import { m } from 'framer-motion'
 * <m.div animate={{ opacity: 1 }} />
 */
export default function MotionProvider({ children }: MotionProviderProps) {
  return (
    <LazyMotion features={domAnimation} strict>
      {children}
    </LazyMotion>
  )
}

