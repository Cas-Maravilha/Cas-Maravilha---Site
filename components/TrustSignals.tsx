'use client'

import { useEffect, useState, useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Clock, TrendingUp } from 'lucide-react'

interface ClientLogo {
  name: string
  logo: string // Emoji ou texto como placeholder
}

const clientLogos: ClientLogo[] = [
  { name: 'Empresa A', logo: '🏢' },
  { name: 'Empresa B', logo: '🏭' },
  { name: 'Empresa C', logo: '🏦' },
  { name: 'Empresa D', logo: '💼' },
  { name: 'Empresa E', logo: '🏪' },
  { name: 'Empresa F', logo: '🏗️' },
  { name: 'Empresa G', logo: '🏥' },
  { name: 'Empresa H', logo: '🎓' },
]

// Duplicar logos para efeito infinito
const duplicatedLogos = [...clientLogos, ...clientLogos]

interface AnimatedCounterProps {
  value: number
  duration?: number
  prefix?: string
  suffix?: string
}

function AnimatedCounter({ value, duration = 2, prefix = '', suffix = '' }: AnimatedCounterProps) {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.5 })

  useEffect(() => {
    if (!isInView) return

    let startTime: number | null = null
    const startValue = 0
    const endValue = value

    const animate = (currentTime: number) => {
      if (startTime === null) startTime = currentTime
      const progress = Math.min((currentTime - startTime) / (duration * 1000), 1)
      
      // Easing function (ease-out)
      const easeOut = 1 - Math.pow(1 - progress, 3)
      const currentValue = Math.floor(startValue + (endValue - startValue) * easeOut)
      
      setCount(currentValue)

      if (progress < 1) {
        requestAnimationFrame(animate)
      } else {
        setCount(endValue)
      }
    }

    requestAnimationFrame(animate)
  }, [isInView, value, duration])

  return (
    <span ref={ref}>
      {prefix}
      {count.toLocaleString('pt-BR')}
      {suffix}
    </span>
  )
}

export default function TrustSignals() {
  return (
    <section className="section-padding bg-gray-50">
      <div className="container-custom">
        {/* Título */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-2">
            Empresas que <span className="text-gray-600">confiam</span> na CASMARAVILHA
          </h2>
          <p className="text-gray-600">Transformando processos em resultados reais</p>
        </motion.div>

        {/* Carrossel Infinito de Logos */}
        <div className="relative overflow-hidden mb-16">
          {/* Gradient Overlays */}
          <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-gray-50 to-transparent z-10 pointer-events-none"></div>
          <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-gray-50 to-transparent z-10 pointer-events-none"></div>

          <div className="flex animate-scroll">
            {/* Primeira linha de logos */}
            <div className="flex space-x-12 items-center min-w-max">
              {duplicatedLogos.map((logo, index) => (
                <motion.div
                  key={`logo-1-${index}`}
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="flex-shrink-0"
                >
                  <div className="w-32 h-20 flex items-center justify-center bg-white rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow grayscale hover:grayscale-0 transition-all duration-300">
                    <span className="text-4xl opacity-60">{logo.logo}</span>
                  </div>
                </motion.div>
              ))}
            </div>
            {/* Duplicar para efeito infinito */}
            <div className="flex space-x-12 items-center min-w-max ml-12">
              {duplicatedLogos.map((logo, index) => (
                <motion.div
                  key={`logo-2-${index}`}
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="flex-shrink-0"
                >
                  <div className="w-32 h-20 flex items-center justify-center bg-white rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow grayscale hover:grayscale-0 transition-all duration-300">
                    <span className="text-4xl opacity-60">{logo.logo}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Contador Animado */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <div className="inline-flex flex-col items-center space-y-4 bg-white rounded-2xl p-8 shadow-lg border border-gray-200">
            <div className="flex items-center space-x-3 text-gray-700">
              <Clock className="w-8 h-8 text-gray-500" />
              <div className="text-left">
                <div className="text-sm font-medium text-gray-600">Horas economizadas em 2024</div>
                <div className="text-4xl md:text-5xl font-bold text-gray-900">
                  <AnimatedCounter value={14502} duration={2.5} />
                </div>
              </div>
            </div>
            
            <div className="pt-4 border-t border-gray-200 w-full">
              <div className="flex items-center justify-center space-x-2 text-gray-600">
                <TrendingUp className="w-5 h-5 text-green-600" />
                <span className="text-sm">
                  <span className="font-semibold text-gray-900">+127%</span> vs 2023
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

