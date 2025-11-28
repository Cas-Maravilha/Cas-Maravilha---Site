'use client'

import { m } from 'framer-motion'
import SkeletonScreen from './SkeletonScreen'

/**
 * Skeleton de loading para o Sandbox
 * Exibido enquanto o componente está sendo carregado
 */
export default function SandboxSkeleton() {
  return (
    <section className="section-padding bg-gradient-to-br from-gray-50 to-primary-50">
      <div className="container-custom">
        <div className="max-w-4xl mx-auto">
          <m.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="bg-white rounded-2xl shadow-xl p-8 border-2 border-primary-200"
          >
            {/* Header Skeleton */}
            <div className="text-center mb-8">
              <SkeletonScreen variant="text" lines={2} width="60%" className="mx-auto" />
            </div>

            {/* Input Area Skeleton */}
            <div className="mb-6">
              <SkeletonScreen variant="image" height="200px" className="rounded-xl mb-4" />
              <SkeletonScreen variant="text" lines={1} width="30%" />
            </div>

            {/* Button Skeleton */}
            <div className="flex justify-center">
              <SkeletonScreen variant="custom" width="200px" height="48px" className="rounded-lg" />
            </div>
          </m.div>
        </div>
      </div>
    </section>
  )
}

