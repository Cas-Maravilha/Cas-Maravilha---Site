'use client'

import { motion } from 'framer-motion'
import { MessageCircle } from 'lucide-react'

/**
 * Skeleton de loading para o ChatBot
 * Exibido enquanto o componente está sendo carregado
 */
export default function ChatBotSkeleton() {
  return (
    <div className="fixed bottom-6 right-6 z-50">
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 200, damping: 20 }}
        className="bg-white rounded-full p-4 shadow-2xl border-2 border-primary-200"
      >
        <div className="w-12 h-12 bg-gradient-to-r from-gray-200 via-gray-300 to-gray-200 animate-pulse rounded-full flex items-center justify-center">
          <MessageCircle className="w-6 h-6 text-gray-400" />
        </div>
      </motion.div>
    </div>
  )
}

