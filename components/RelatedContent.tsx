'use client'

import { Link } from '@/lib/navigation'
import { motion } from 'framer-motion'
import { ArrowRight, FileText, Briefcase } from 'lucide-react'

interface RelatedContentProps {
  type: 'services' | 'cases' | 'blog'
  items: {
    title: string
    href: string
    description?: string
  }[]
}

export default function RelatedContent({ type, items }: RelatedContentProps) {
  if (!items || items.length === 0) return null

  const config = {
    services: {
      title: 'Serviços Relacionados',
      icon: Briefcase,
      color: 'from-primary-600 to-accent-600',
    },
    cases: {
      title: 'Casos de Estudo Relacionados',
      icon: FileText,
      color: 'from-tertiary-600 to-tertiary-500',
    },
    blog: {
      title: 'Artigos Relacionados',
      icon: FileText,
      color: 'from-primary-600 to-secondary-500',
    },
  }

  const { title, icon: Icon, color } = config[type]

  return (
    <section className="section-padding bg-gradient-to-br from-gray-50 to-primary-50">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="flex items-center space-x-3 mb-8">
            <div className={`w-10 h-10 bg-gradient-to-br ${color} rounded-lg flex items-center justify-center`}>
              <Icon className="w-5 h-5 text-white" />
            </div>
            <h2 className="text-3xl font-bold">{title}</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {items.map((item, index) => (
              <motion.div
                key={item.href}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Link
                  href={item.href}
                  className="block bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100 group"
                >
                  <h3 className="text-lg font-bold mb-2 group-hover:text-primary-600 transition-colors">
                    {item.title}
                  </h3>
                  {item.description && (
                    <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                      {item.description}
                    </p>
                  )}
                  <div className="flex items-center text-primary-600 font-semibold text-sm group-hover:translate-x-2 transition-transform">
                    <span>Ver mais</span>
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

