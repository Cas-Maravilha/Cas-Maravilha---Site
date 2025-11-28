'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Info } from 'lucide-react'

interface Technology {
  name: string
  logo?: string | React.ReactNode
  description: string
  role: string
  category?: string
}

interface TechnologiesProps {
  title?: string
  technologies: Technology[]
  columns?: number
}

export default function Technologies({ 
  title = 'Tecnologias Utilizadas',
  technologies,
  columns = 4
}: TechnologiesProps) {
  const [hoveredTech, setHoveredTech] = useState<string | null>(null)

  const handleMouseEnter = (techName: string) => {
    setHoveredTech(techName)
  }

  const handleMouseLeave = () => {
    setHoveredTech(null)
  }

  // Agrupar por categoria se fornecido
  const grouped = technologies.reduce((acc, tech) => {
    const category = tech.category || 'Outros'
    if (!acc[category]) acc[category] = []
    acc[category].push(tech)
    return acc
  }, {} as Record<string, Technology[]>)

  const hasCategories = Object.keys(grouped).length > 1

  return (
    <section className="section-padding bg-gray-50">
      <div className="container-custom">
        <h2 className="headline-2 text-center mb-12 text-gray-900">
          {title}
        </h2>

        {hasCategories ? (
          // Renderizar por categoria
          <div className="space-y-12">
            {Object.entries(grouped).map(([category, techs]) => (
              <div key={category}>
                <h3 className="text-xl font-bold mb-6 text-gray-800">{category}</h3>
                <div 
                  className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6"
                  onMouseLeave={handleMouseLeave}
                >
                  {techs.map((tech) => (
                    <TechnologyCard
                      key={tech.name}
                      tech={tech}
                      isHovered={hoveredTech === tech.name}
                      onMouseEnter={() => handleMouseEnter(tech.name)}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        ) : (
          // Renderizar lista simples
          <div 
            className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6"
            onMouseLeave={handleMouseLeave}
          >
            {technologies.map((tech) => (
              <TechnologyCard
                key={tech.name}
                tech={tech}
                isHovered={hoveredTech === tech.name}
                onMouseEnter={() => handleMouseEnter(tech.name)}
              />
            ))}
          </div>
        )}

      </div>
    </section>
  )
}

function TechnologyCard({ 
  tech, 
  isHovered, 
  onMouseEnter 
}: { 
  tech: Technology
  isHovered: boolean
  onMouseEnter: () => void
}) {
  return (
    <motion.div
      onMouseEnter={onMouseEnter}
      whileHover={{ scale: 1.05, y: -5 }}
      className={`bg-white rounded-xl p-6 border-2 transition-all cursor-pointer relative ${
        isHovered 
          ? 'border-primary-500 shadow-lg z-10' 
          : 'border-gray-200 hover:border-primary-300'
      }`}
    >
      <div className="flex flex-col items-center text-center">
        {typeof tech.logo === 'string' ? (
          <img 
            src={tech.logo} 
            alt={tech.name}
            className="w-16 h-16 object-contain mb-3"
          />
        ) : tech.logo ? (
          <div className="w-16 h-16 flex items-center justify-center mb-3">
            {tech.logo}
          </div>
        ) : (
          <div className="w-16 h-16 bg-gradient-to-br from-primary-100 to-secondary-100 rounded-lg flex items-center justify-center mb-3">
            <span className="text-2xl font-bold text-primary-600">
              {tech.name.charAt(0)}
            </span>
          </div>
        )}
        <h4 className="font-bold text-sm text-gray-900">{tech.name}</h4>
      </div>
      
      {/* Tooltip inline */}
      {isHovered && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute top-full left-1/2 transform -translate-x-1/2 mt-2 bg-gray-900 text-white rounded-lg p-3 shadow-2xl max-w-xs z-50 pointer-events-none"
        >
          <h5 className="font-bold text-sm mb-1">{tech.name}</h5>
          <p className="text-xs text-gray-300 mb-1">{tech.description}</p>
          <div className="flex items-center space-x-1 mt-2 pt-2 border-t border-gray-700">
            <Info className="w-3 h-3 text-secondary-400" />
            <span className="text-xs text-secondary-400">{tech.role}</span>
          </div>
        </motion.div>
      )}
    </motion.div>
  )
}

