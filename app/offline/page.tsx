'use client'

import { useEffect, useState } from 'react'
import { WifiOff, RefreshCw, Home, ArrowLeft } from 'lucide-react'
import { motion } from 'framer-motion'

export default function OfflinePage() {
  const [isOnline, setIsOnline] = useState(false)

  useEffect(() => {
    // Verificar status de conexão
    const updateOnlineStatus = () => {
      setIsOnline(navigator.onLine)
    }

    // Verificar inicialmente
    updateOnlineStatus()

    // Adicionar listeners
    window.addEventListener('online', updateOnlineStatus)
    window.addEventListener('offline', updateOnlineStatus)

    // Verificar periodicamente (fallback)
    const interval = setInterval(() => {
      if (navigator.onLine !== isOnline) {
        updateOnlineStatus()
      }
    }, 1000)

    return () => {
      window.removeEventListener('online', updateOnlineStatus)
      window.removeEventListener('offline', updateOnlineStatus)
      clearInterval(interval)
    }
  }, [isOnline])

  const handleRetry = () => {
    if (isOnline) {
      window.location.href = '/'
    } else {
      window.location.reload()
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 via-primary-50 to-secondary-50 px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-2xl w-full text-center"
      >
        {/* Ícone Animado */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="flex justify-center mb-8"
        >
          <div className="relative">
            <div className="w-32 h-32 bg-primary-100 rounded-full flex items-center justify-center mx-auto">
              <WifiOff className="w-16 h-16 text-primary-600" />
            </div>
            {/* Pulso animado */}
            <motion.div
              className="absolute inset-0 bg-primary-200 rounded-full"
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.5, 0, 0.5],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
          </div>
        </motion.div>

        {/* Título */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="text-4xl md:text-5xl font-bold text-gray-900 mb-4"
        >
          Você está offline
        </motion.h1>

        {/* Descrição */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.5 }}
          className="text-lg md:text-xl text-gray-600 mb-8"
        >
          Parece que você perdeu a conexão com a internet.
          <br />
          Não se preocupe, algumas páginas ainda estão disponíveis offline.
        </motion.p>

        {/* Status de Conexão */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.5 }}
          className="mb-8"
        >
          <div
            className={`inline-flex items-center space-x-2 px-4 py-2 rounded-full ${
              isOnline
                ? 'bg-green-100 text-green-700'
                : 'bg-red-100 text-red-700'
            }`}
          >
            <div
              className={`w-2 h-2 rounded-full ${
                isOnline ? 'bg-green-500' : 'bg-red-500'
              }`}
            />
            <span className="text-sm font-medium">
              {isOnline ? 'Conexão restaurada!' : 'Sem conexão'}
            </span>
          </div>
        </motion.div>

        {/* Botões de Ação */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.5 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <button
            onClick={handleRetry}
            className="flex items-center space-x-2 px-6 py-3 bg-primary-600 text-white rounded-lg font-semibold hover:bg-primary-700 transition-colors shadow-lg hover:shadow-xl transform hover:scale-105 touch-target"
            aria-label="Tentar novamente"
          >
            <RefreshCw className="w-5 h-5" />
            <span>{isOnline ? 'Voltar para o site' : 'Tentar novamente'}</span>
          </button>

          <a
            href="/"
            className="flex items-center space-x-2 px-6 py-3 bg-white text-primary-600 border-2 border-primary-600 rounded-lg font-semibold hover:bg-primary-50 transition-colors shadow-lg hover:shadow-xl transform hover:scale-105 touch-target"
            aria-label="Ir para página inicial"
          >
            <Home className="w-5 h-5" />
            <span>Página Inicial</span>
          </a>

          <button
            onClick={() => window.history.back()}
            className="flex items-center space-x-2 px-6 py-3 bg-gray-100 text-gray-700 rounded-lg font-semibold hover:bg-gray-200 transition-colors shadow-lg hover:shadow-xl transform hover:scale-105 touch-target"
            aria-label="Voltar"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Voltar</span>
          </button>
        </motion.div>

        {/* Informações Adicionais */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7, duration: 0.5 }}
          className="mt-12 p-6 bg-white/80 backdrop-blur-sm rounded-xl shadow-lg"
        >
          <h2 className="text-lg font-semibold text-gray-900 mb-3">
            O que você pode fazer offline?
          </h2>
          <ul className="text-left text-gray-600 space-y-2 max-w-md mx-auto">
            <li className="flex items-start space-x-2">
              <span className="text-primary-600 mt-1">✓</span>
              <span>Navegar pelas páginas principais já visitadas</span>
            </li>
            <li className="flex items-start space-x-2">
              <span className="text-primary-600 mt-1">✓</span>
              <span>Visualizar informações em cache</span>
            </li>
            <li className="flex items-start space-x-2">
              <span className="text-primary-600 mt-1">✓</span>
              <span>Preencher formulários (serão enviados quando voltar online)</span>
            </li>
          </ul>
        </motion.div>
      </motion.div>
    </div>
  )
}

