'use client'

import dynamic from 'next/dynamic'
import ChatBotSkeleton from '@/components/ChatBotSkeleton'

// Lazy load ChatBot com ssr: false (apenas client-side)
const ChatBot = dynamic(() => import('@/components/ChatBot'), {
  loading: () => <ChatBotSkeleton />,
  ssr: false,
})

/**
 * Wrapper Client Component para ChatBot
 * 
 * Necessário porque `ssr: false` não é permitido em Server Components.
 * Este componente deve ser usado em layouts/páginas que são Server Components.
 */
export default function ChatBotClient() {
  return <ChatBot />
}

