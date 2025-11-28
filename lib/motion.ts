/**
 * Helper para usar Framer Motion otimizado
 * 
 * Com LazyMotion configurado no MotionProvider, podemos usar `m` ao invés de `motion`
 * para reduzir o bundle size em ~20KB
 * 
 * @example
 * // Antes (não otimizado)
 * import { motion } from 'framer-motion'
 * <motion.div animate={{ opacity: 1 }} />
 * 
 * // Depois (otimizado)
 * import { m } from '@/lib/motion'
 * <m.div animate={{ opacity: 1 }} />
 * 
 * // Hooks e outros exports continuam funcionando normalmente
 * import { AnimatePresence, useInView } from 'framer-motion'
 */

// Re-export m (motion otimizado) quando LazyMotion está ativo
// Se LazyMotion não estiver disponível, fallback para motion
export { m } from 'framer-motion'

// Re-export outros exports úteis do framer-motion
export {
  AnimatePresence,
  useInView,
  useAnimation,
  useMotionValue,
  useTransform,
  useSpring,
  useScroll,
  useViewportScroll,
  MotionConfig,
} from 'framer-motion'

// Type exports
export type {
  MotionProps,
  Variants,
  Transition,
  AnimationControls,
  PanInfo,
} from 'framer-motion'

