import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export interface Message {
  id: string
  type: 'bot' | 'user'
  text: string
  timestamp: Date
}

export interface LeadData {
  name?: string
  email?: string
  company?: string
  need?: string
  budget?: string
  priority: 'high' | 'medium' | 'low'
  score: number
}

interface ChatStore {
  // Estado
  messages: Message[]
  isOpen: boolean
  leadData: LeadData
  isTyping: boolean
  conversationFlow: 'normal' | 'happyPath' | 'awaitingChoice'
  showDemo: boolean
  showCalendly: boolean

  // Actions
  addMessage: (message: Message) => void
  addBotMessage: (text: string) => void
  addUserMessage: (text: string) => void
  toggleChat: () => void
  openChat: () => void
  closeChat: () => void
  setLeadData: (data: LeadData | ((prev: LeadData) => LeadData)) => void
  setIsTyping: (typing: boolean) => void
  setConversationFlow: (flow: 'normal' | 'happyPath' | 'awaitingChoice') => void
  setShowDemo: (show: boolean) => void
  setShowCalendly: (show: boolean) => void
  clearMessages: () => void
  resetChat: () => void
}

// Helper para criar mensagem
const createMessage = (type: 'bot' | 'user', text: string): Message => ({
  id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
  type,
  text,
  timestamp: new Date(),
})

export const useChatStore = create<ChatStore>()(
  persist(
    (set, get) => ({
      // Estado inicial
      messages: [],
      isOpen: false,
      leadData: {
        priority: 'low',
        score: 0,
      },
      isTyping: false,
      conversationFlow: 'normal',
      showDemo: false,
      showCalendly: false,

      // Actions
      addMessage: (message) =>
        set((state) => ({
          messages: [...state.messages, message],
        })),

      addBotMessage: (text) => {
        const message = createMessage('bot', text)
        set((state) => ({
          messages: [...state.messages, message],
        }))
      },

      addUserMessage: (text) => {
        const message = createMessage('user', text)
        set((state) => ({
          messages: [...state.messages, message],
        }))
      },

      toggleChat: () =>
        set((state) => ({
          isOpen: !state.isOpen,
        })),

      openChat: () =>
        set({
          isOpen: true,
        }),

      closeChat: () =>
        set({
          isOpen: false,
        }),

      setLeadData: (data) =>
        set((state) => ({
          leadData: typeof data === 'function' ? data(state.leadData) : data,
        })),

      setIsTyping: (typing) =>
        set({
          isTyping: typing,
        }),

      setConversationFlow: (flow) =>
        set({
          conversationFlow: flow,
        }),

      setShowDemo: (show) =>
        set({
          showDemo: show,
        }),

      setShowCalendly: (show) =>
        set({
          showCalendly: show,
        }),

      clearMessages: () =>
        set({
          messages: [],
        }),

      resetChat: () =>
        set({
          messages: [],
          leadData: {
            priority: 'low',
            score: 0,
          },
          conversationFlow: 'normal',
          isTyping: false,
        }),
    }),
    {
      name: 'chat-storage',
      // Persistir apenas mensagens e leadData, não estado de UI
      partialize: (state) => ({
        messages: state.messages.map(msg => ({
          ...msg,
          timestamp: msg.timestamp instanceof Date ? msg.timestamp.toISOString() : msg.timestamp,
        })),
        leadData: state.leadData,
      }),
      // Deserializar mensagens ao carregar
      onRehydrateStorage: () => (state) => {
        if (state?.messages) {
          state.messages = state.messages.map(msg => ({
            ...msg,
            timestamp: typeof msg.timestamp === 'string' ? new Date(msg.timestamp) : msg.timestamp,
          }))
        }
      },
    }
  )
)

