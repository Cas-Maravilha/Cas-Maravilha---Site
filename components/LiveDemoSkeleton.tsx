'use client'

import { m } from 'framer-motion'
import SkeletonScreen from './SkeletonScreen'

/**
 * Skeleton de loading para o LiveDemo
 */
export default function LiveDemoSkeleton() {
  return (
    <section className="section-padding bg-gradient-to-br from-primary-50 to-secondary-50">
      <div className="container-custom">
        <div className="text-center mb-8">
          <SkeletonScreen variant="text" lines={2} width="60%" className="mx-auto" />
        </div>

        <div className="max-w-4xl mx-auto">
          <m.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-2xl shadow-2xl p-8 border-2 border-primary-200"
          >
            {/* Demo Area */}
            <SkeletonScreen variant="image" height="400px" className="rounded-xl mb-6" />

            {/* Controls */}
            <div className="flex items-center justify-center space-x-4">
              <SkeletonScreen variant="custom" width="150px" height="48px" className="rounded-lg" />
            </div>
          </m.div>
        </div>
      </div>
    </section>
  )
}

