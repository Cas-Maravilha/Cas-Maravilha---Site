'use client'

import { Link } from '@/lib/navigation'
import { m } from 'framer-motion'

export default function Logo() {
  return (
    <Link href="/" className="flex items-center space-x-1 group">
      <m.div
        whileHover={{ scale: 1.05 }}
        transition={{ type: 'spring', stiffness: 400, damping: 17 }}
        className="relative"
      >
        {/* CAS - com efeito 3D */}
        <div className="flex items-center">
          {/* C */}
          <span className="text-2xl md:text-3xl font-bold bg-gradient-to-b from-primary-500 via-primary-600 to-primary-700 text-transparent bg-clip-text drop-shadow-lg [text-shadow:_0_2px_8px_rgb(10_36_99_/_0.5)]">
            C
          </span>
          
          {/* A com diamante */}
          <span className="relative text-2xl md:text-3xl font-bold">
            <span className="bg-gradient-to-b from-slate-300 via-slate-400 to-slate-600 text-transparent bg-clip-text drop-shadow-lg">
              A
            </span>
            {/* Diamante dentro do A */}
            <m.div
              className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1"
              animate={{ 
                rotate: [0, 360],
                scale: [1, 1.1, 1]
              }}
              transition={{ 
                duration: 20,
                repeat: Infinity,
                ease: "linear"
              }}
            >
              <div className="w-2 h-2 bg-gradient-to-br from-slate-400 via-slate-500 to-slate-700 transform rotate-45 shadow-lg"></div>
            </m.div>
          </span>
          
          {/* S */}
          <span className="text-2xl md:text-3xl font-bold bg-gradient-to-b from-primary-500 via-primary-600 to-primary-700 text-transparent bg-clip-text drop-shadow-lg [text-shadow:_0_2px_8px_rgb(10_36_99_/_0.5)]">
            S
          </span>
        </div>
        
        {/* MARAVILHA - gradiente primário-secundário com efeito 3D */}
        <div className="flex items-center justify-center -mt-1">
          <span className="text-xs md:text-sm font-bold bg-gradient-to-b from-secondary-400 via-primary-500 to-primary-600 text-transparent bg-clip-text drop-shadow-2xl [text-shadow:_0_2px_12px_rgb(0_217_255_/_0.6)] tracking-wider">
            MARAVILHA
          </span>
        </div>
      </m.div>
    </Link>
  )
}

