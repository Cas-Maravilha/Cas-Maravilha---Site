'use client'

import { m } from 'framer-motion'
import SkeletonScreen from './SkeletonScreen'

/**
 * Skeleton de loading para o ROICalculator
 */
export default function ROICalculatorSkeleton() {
  return (
    <section className="section-padding bg-gradient-to-br from-primary-50 to-secondary-50">
      <div className="container-custom">
        <div className="max-w-4xl mx-auto">
          <m.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-2xl shadow-xl p-8 border-2 border-primary-200"
          >
            {/* Header */}
            <div className="text-center mb-8">
              <SkeletonScreen variant="text" lines={2} width="70%" className="mx-auto" />
            </div>

            {/* Input Fields */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              {[1, 2, 3, 4].map((i) => (
                <div key={i}>
                  <SkeletonScreen variant="text" lines={1} width="40%" className="mb-2" />
                  <SkeletonScreen variant="custom" height="48px" className="rounded-lg" />
                </div>
              ))}
            </div>

            {/* Results Area */}
            <div className="mt-8">
              <SkeletonScreen variant="image" height="200px" className="rounded-xl" />
            </div>
          </m.div>
        </div>
      </div>
    </section>
  )
}

