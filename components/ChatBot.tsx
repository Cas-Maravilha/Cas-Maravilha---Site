'use client'

import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MessageCircle, X, Send, Bot, User, Sparkles, Video, Calendar } from 'lucide-react'
import { casResponses } from './CasPersona'
import { useServicePageTrigger } from '@/hooks/useServicePageTrigger'
import DemoVideo from './DemoVideo'
import CalendlyWidget from './CalendlyWidget'
import { useChatStore, type LeadData } from '@/stores/chatStore'
import { ChatRequest, ChatAPIResponse, isSuccessResponse, extractData } from '@/types/api'

/**
 * Chatbot inteligente com IA (Cas)
 * 
 * Componente de chatbot que integra com OpenAI API para fornecer respostas inteligentes
 * e qualificar leads automaticamente. Inclui fluxos conversacionais, detecção de intenções
 * e integração com demos e agendamento.
 * 
 * @component
 * @example
 * ```tsx
 * <ChatBot />
 * ```
 * 
 * @returns {JSX.Element} Componente de chatbot com interface flutuante e janela de conversa
 * 
 * @remarks
 * - Abre automaticamente após 10 segundos em páginas de serviços
 * - Qualifica leads em tempo real (nome, email, empresa, necessidade, orçamento)
 * - Integra com API OpenAI para respostas contextualizadas
 * - Fallback para respostas locais caso a API falhe
 * - Suporta fluxo "Happy Path" para conversões otimizadas
 * - Integra com DemoVideo e CalendlyWidget para ações rápidas
 * - Estado gerenciado globalmente via Zustand (chatStore)
 * 
 * @features
 * - Qualificação automática de leads com sistema de pontuação
 * - Detecção de intenções e palavras-chave
 * - Animações suaves com Framer Motion
 * - Indicador de digitação
 * - Botões de ação rápida (Demo e Consultoria)
 * - Persistência de conversa durante a sessão
 */
export default function ChatBot() {
  // Estado local apenas para input (não precisa persistir)
  const [inputValue, setInputValue] = useState('')
  const messagesEndRef = useRef<HTMLDivElement>(null)

  // Estado global da store
  const {
    messages,
    isOpen,
    leadData,
    isTyping,
    conversationFlow,
    showDemo,
    showCalendly,
    addBotMessage,
    addUserMessage,
    openChat,
    closeChat,
    setLeadData,
    setIsTyping,
    setConversationFlow,
    setShowDemo,
    setShowCalendly,
  } = useChatStore()

  // Gatilho automático em páginas de serviços (10 segundos)
  useServicePageTrigger(() => {
    if (!isOpen && messages.length === 0) {
      openChat()
      setTimeout(() => {
        setConversationFlow('happyPath')
        addBotMessage(casResponses.servicePageTrigger)
      }, 500)
    }
  }, 10)

  useEffect(() => {
    if (isOpen && messages.length === 0) {
      // Mensagem inicial do Cas
      setTimeout(() => {
        addBotMessage(casResponses.greeting)
      }, 500)
    }
  }, [isOpen, messages.length, addBotMessage])

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  // Wrapper para adicionar mensagem do bot com delay de digitação
  const addBotMessageWithDelay = (text: string) => {
    setIsTyping(true)
    setTimeout(() => {
      addBotMessage(text)
      setIsTyping(false)
    }, 1000)
  }

  const qualifyLead = (message: string, currentData: LeadData): { response: string; updatedData: LeadData } => {
    const lowerMessage = message.toLowerCase()
    let updatedData = { ...currentData }
    let response = ''
    let score = updatedData.score

    // Detectar nome
    if (!updatedData.name && (lowerMessage.includes('meu nome') || lowerMessage.includes('sou') || lowerMessage.includes('chamo'))) {
      const nameMatch = message.match(/(?:meu nome é|sou|chamo|me chamo)\s+([A-Z][a-z]+(?:\s+[A-Z][a-z]+)?)/i)
      if (nameMatch) {
        updatedData.name = nameMatch[1]
        score += 10
      }
    }

    // Detectar email
    if (!updatedData.email) {
      const emailMatch = message.match(/\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,}\b/)
      if (emailMatch) {
        updatedData.email = emailMatch[0]
        score += 15
      }
    }

    // Detectar empresa
    if (!updatedData.company && (lowerMessage.includes('empresa') || lowerMessage.includes('trabalho') || lowerMessage.includes('negócio'))) {
      response = 'Qual empresa você representa? Isso me ajuda a contextualizar melhor as soluções.'
      score += 5
    }

    // Detectar necessidade
    const needs = {
      automação: ['automação', 'automatizar', 'rpa', 'processo', 'eficiencia'],
      chatbot: ['chatbot', 'atendimento', 'cliente', 'suporte', 'assistente virtual'],
      marketing: ['marketing', 'campanha', 'seo', 'tráfego', 'leads'],
      desenvolvimento: ['app', 'sistema', 'software', 'desenvolvimento', 'plataforma'],
    }

    for (const [need, keywords] of Object.entries(needs)) {
      if (keywords.some((keyword) => lowerMessage.includes(keyword)) && !updatedData.need) {
        updatedData.need = need
        score += 20
        break
      }
    }

    // Detectar orçamento
    const budgetKeywords = ['orçamento', 'investimento', 'custo', 'preço', 'valor', 'quanto']
    if (budgetKeywords.some((keyword) => lowerMessage.includes(keyword)) && !updatedData.budget) {
      if (lowerMessage.includes('mil') || lowerMessage.includes('milhão') || lowerMessage.includes('grande')) {
        updatedData.budget = 'high'
        score += 25
      } else if (lowerMessage.includes('médio') || lowerMessage.includes('moderado')) {
        updatedData.budget = 'medium'
        score += 15
      } else {
        updatedData.budget = 'low'
        score += 5
      }
    }

    // Determinar prioridade
    if (score >= 50) {
      updatedData.priority = 'high'
    } else if (score >= 30) {
      updatedData.priority = 'medium'
    } else {
      updatedData.priority = 'low'
    }

    // Gerar resposta contextual no tom do Cas
    if (!response) {
      if (!updatedData.name) {
        response = casResponses.askName
      } else if (!updatedData.email) {
        response = casResponses.askEmail(updatedData.name)
      } else if (!updatedData.company) {
        response = casResponses.askCompany
      } else if (!updatedData.need) {
        response = casResponses.askNeed
      } else if (!updatedData.budget) {
        response = casResponses.askBudget
      } else {
        response = `Perfeito, ${updatedData.name}. Com base no que compartilhou, temos soluções específicas para ${updatedData.company}. Posso conectar você diretamente com um especialista para uma análise detalhada. Deseja agendar uma consultoria estratégica de 30 minutos?`
      }
    }
    
    // Se detectou necessidade específica e ainda não perguntou sobre orçamento, contextualizar
    if (updatedData.need && !updatedData.budget && !response) {
      const needResponse = casResponses.acknowledgeNeed(updatedData.need)
      if (needResponse) {
        response = needResponse
      }
    }
    
    // Se detectou orçamento e já tem necessidade, contextualizar
    if (updatedData.budget && updatedData.need && !response.includes('consultoria') && !response.includes('especialista')) {
      const budgetResponse = casResponses.acknowledgeBudget(updatedData.budget)
      if (budgetResponse) {
        response = budgetResponse
      }
    }
    
    // Fallback se nenhuma resposta foi gerada
    if (!response) {
      response = casResponses.defaultResponse
    }

    return { response, updatedData }
  }

  const callCasAPI = async (message: string, currentLeadData: LeadData): Promise<string | null> => {
    try {
      const requestBody: ChatRequest = {
        message,
        leadData: currentLeadData,
        conversationHistory: messages.map(msg => ({
          ...msg,
          timestamp: msg.timestamp instanceof Date ? msg.timestamp.toISOString() : msg.timestamp,
        })),
      }

      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(requestBody),
      })

      if (!response.ok) {
        throw new Error('Erro na API')
      }

      const data = await response.json()
      
      // Verificar se é uma resposta de erro ou fallback
      if (data.fallback || data.error || !data.response) {
        return null
      }

      return data.response
    } catch (error) {
      console.error('Erro ao chamar API:', error)
      return null // Fallback para respostas locais
    }
  }

  const processHappyPath = (message: string): string | null => {
    const lowerMessage = message.toLowerCase()

    // Primeira pergunta: "Está buscando reduzir custos ou escalar atendimento?"
    if (conversationFlow === 'happyPath') {
      if (lowerMessage.includes('escalar') || lowerMessage.includes('atendimento') || lowerMessage.includes('suporte')) {
        setConversationFlow('awaitingChoice')
        return casResponses.happyPath.scaleSupport
      } else if (lowerMessage.includes('reduzir') || lowerMessage.includes('custo') || lowerMessage.includes('economia')) {
        setConversationFlow('normal')
        return casResponses.happyPath.reduceCosts
      }
    }

    // Segunda pergunta: Volume de atendimentos
    if (conversationFlow === 'awaitingChoice') {
      const volumeMatch = message.match(/(\d+[\.,]?\d*)\s*(?:chamados|atendimentos|mensagens|tickets|solicitações)/i)
      const volume = volumeMatch ? volumeMatch[1] : message.match(/\d+/)?.[0] || ''
      
      if (volume) {
        setConversationFlow('normal')
        return casResponses.happyPath.volumeReceived(volume)
      }
    }

    // Detectar escolha final: Demo ou Consultor
    if (lowerMessage.includes('demo') || lowerMessage.includes('vídeo') || lowerMessage.includes('video') || lowerMessage.includes('ver')) {
      setTimeout(() => {
        setShowDemo(true)
      }, 1000)
      return 'Perfeito! Abrindo a demo personalizada para você...'
    } else if (lowerMessage.includes('consultor') || lowerMessage.includes('humano') || lowerMessage.includes('falar') || lowerMessage.includes('agendar')) {
      setTimeout(() => {
        setShowCalendly(true)
      }, 1000)
      return 'Ótimo! Vou abrir o calendário para você agendar uma consultoria gratuita de 30 minutos com nossos especialistas.'
    }

    return null
  }

  const handleSend = async () => {
    if (!inputValue.trim()) return

    addUserMessage(inputValue)
    const userMessage = inputValue
    setInputValue('')

    // Processar fluxo Happy Path primeiro
    const happyPathResponse = processHappyPath(userMessage)
    if (happyPathResponse) {
      addBotMessageWithDelay(happyPathResponse)
      return
    }

    // Processar e qualificar lead (local)
    const { updatedData } = qualifyLead(userMessage, leadData)
    setLeadData(updatedData)

    // Mostrar indicador de digitação
    setIsTyping(true)

    // Tentar usar API primeiro, fallback para resposta local
    try {
      const aiResponse = await callCasAPI(userMessage, updatedData)
      
      setIsTyping(false)
      
      if (aiResponse) {
        // Usar resposta da API
        addBotMessage(aiResponse)
      } else {
        // Fallback para resposta local
        const { response } = qualifyLead(userMessage, leadData)
        addBotMessage(response)
      }
    } catch (error) {
      setIsTyping(false)
      // Em caso de erro, usar resposta local
      const { response } = qualifyLead(userMessage, updatedData)
      addBotMessage(response)
    }

    // Se lead está qualificado, oferecer agendamento no tom do Cas
    if (updatedData.priority === 'high' && updatedData.name && updatedData.email && updatedData.company) {
      setTimeout(() => {
        addBotMessage(
          casResponses.qualifiedLead(updatedData.name!, updatedData.company!)
        )
      }, 2000)
    }
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  return (
    <>
      {/* Botão Flutuante */}
      {!isOpen && (
        <motion.button
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={openChat}
          data-testid="chatbot-trigger"
          className="fixed bottom-6 right-6 z-50 w-16 h-16 bg-gradient-to-br from-primary-600 to-secondary-500 rounded-full shadow-2xl flex items-center justify-center text-white hover:shadow-primary-500/50 transition-all touch-target"
          aria-label="Abrir chat com assistente virtual"
        >
          <MessageCircle className="w-7 h-7" />
          <span className="absolute -top-1 -right-1 w-4 h-4 bg-green-400 rounded-full border-2 border-white animate-pulse" aria-hidden="true"></span>
        </motion.button>
      )}

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            data-testid="chatbot"
            className="fixed bottom-6 right-6 z-50 w-96 h-[600px] bg-white rounded-2xl shadow-2xl flex flex-col border border-gray-200 overflow-hidden"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-primary-600 to-secondary-500 p-4 text-white flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                <Bot className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-bold">Cas</h3>
                <p className="text-xs text-white/80">
                  {leadData.priority === 'high' ? '✓ Perfil Qualificado' : 
                   leadData.priority === 'medium' ? '○ Em Análise' : 
                   'Assistente Virtual'}
                </p>
              </div>
            </div>
              <button
                onClick={closeChat}
                className="text-white hover:text-gray-200 transition-colors touch-target"
                aria-label="Fechar chat"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
              {messages.map((message) => (
                <motion.div
                  key={message.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[80%] rounded-2xl p-3 ${
                      message.type === 'user'
                        ? 'bg-gradient-to-r from-primary-600 to-secondary-500 text-white'
                        : 'bg-white text-gray-800 shadow-md bot-message'
                    }`}
                  >
                    <div className="flex items-start space-x-2">
                      {message.type === 'bot' && (
                        <Bot className="w-4 h-4 mt-0.5 flex-shrink-0 text-violet-600" />
                      )}
                      {message.type === 'user' && (
                        <User className="w-4 h-4 mt-0.5 flex-shrink-0" />
                      )}
                      <p className="text-sm">{message.text}</p>
                    </div>
                  </div>
                </motion.div>
              ))}

              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-white rounded-2xl p-3 shadow-md">
                    <div className="flex space-x-1">
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                    </div>
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div className="p-4 bg-white border-t border-gray-200">
              <div className="flex items-center space-x-2">
                <input
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyPress={handleKeyPress}
                  data-testid="chat-input"
                  placeholder="Descreva seu desafio ou necessidade..."
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-violet-500 focus:border-transparent outline-none"
                />
                <button
                  onClick={handleSend}
                  disabled={!inputValue.trim()}
                  data-testid="send-message"
                  className="p-2 bg-gradient-to-r from-primary-600 to-secondary-500 text-white rounded-lg hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
                  aria-label="Enviar mensagem"
                >
                  <Send className="w-5 h-5" />
                </button>
              </div>
              {leadData.score > 0 && (
                <div className="mt-2 text-xs text-gray-500">
                  Score de Qualificação: {leadData.score}/100
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Botões de Ação Rápida - Aparecem quando Cas oferece Demo ou Consultor */}
      {isOpen && messages.length > 0 && (
        <AnimatePresence>
          {(() => {
            const lastBotMessage = [...messages].reverse().find(m => m.type === 'bot')
            const shouldShow = lastBotMessage && (
              lastBotMessage.text.toLowerCase().includes('demo') || 
              lastBotMessage.text.toLowerCase().includes('consultor') ||
              lastBotMessage.text.toLowerCase().includes('consultoria') ||
              lastBotMessage.text.toLowerCase().includes('agendar')
            )
            return shouldShow
          })() ? (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              className="fixed bottom-24 right-6 z-40 flex flex-col gap-2"
            >
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  setShowDemo(true)
                  addUserMessage('Ver demo')
                  setTimeout(() => {
                    addBotMessage('Abrindo a demo personalizada...')
                  }, 500)
                }}
                className="px-4 py-2 bg-gradient-to-r from-primary-600 to-secondary-500 text-white rounded-lg shadow-lg flex items-center space-x-2 text-sm font-semibold"
                aria-label="Ver demonstração personalizada"
              >
                <Video className="w-4 h-4" />
                <span>Ver Demo</span>
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  setShowCalendly(true)
                  addUserMessage('Falar com consultor')
                  setTimeout(() => {
                    addBotMessage('Abrindo calendário para agendamento...')
                  }, 500)
                }}
                className="px-4 py-2 bg-white border-2 border-violet-600 text-violet-600 rounded-lg shadow-lg flex items-center space-x-2 text-sm font-semibold hover:bg-violet-50"
                aria-label="Agendar consultoria com especialista"
              >
                <Calendar className="w-4 h-4" />
                <span>Agendar Consultoria</span>
              </motion.button>
            </motion.div>
          ) : null}
        </AnimatePresence>
      )}

      {/* Componentes de Demo e Calendly */}
      <DemoVideo isOpen={showDemo} onClose={() => setShowDemo(false)} />
      <CalendlyWidget isOpen={showCalendly} onClose={() => setShowCalendly(false)} />
    </>
  )
}

