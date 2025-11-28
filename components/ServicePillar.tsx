'use client'

import { m } from 'framer-motion'
import { Link } from '@/lib/navigation'
import { ArrowRight } from 'lucide-react'
import { ServiceDisplay } from '@/types/services'

interface ServicePillarProps {
  service: ServiceDisplay
  index: number
}

export default function ServicePillar({ service, index }: ServicePillarProps) {
  const Icon = service.icon

  return (
    <m.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6, delay: index * 0.2 }}
      className="group relative"
    >
      <Link href={service.href} className="block touch-target">
        <m.div
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="service-card bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 h-full flex flex-col cursor-pointer active:bg-gray-50"
        >
          {/* Icon */}
          <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
            <Icon className="w-8 h-8 text-white" />
          </div>

          {/* Content */}
          <h3 className="text-2xl font-bold mb-4 text-gray-900 group-hover:text-primary-600 transition-colors">
            {service.title}
          </h3>
          <p className="text-gray-600 mb-6 flex-grow">
            {service.description}
          </p>

          {/* Link */}
          <div className="flex items-center text-primary-600 font-semibold group-hover:translate-x-2 transition-transform">
            <span>Saiba mais</span>
            <ArrowRight className="w-5 h-5 ml-2" />
          </div>
        </m.div>
      </Link>
    </m.div>
  )
}

