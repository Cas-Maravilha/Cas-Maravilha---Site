import { NextRequest, NextResponse } from 'next/server'
import OpenAI from 'openai'
import { CAS_SYSTEM_PROMPT, CAS_API_CONFIG } from '@/lib/casPrompt'
import { checkDistributedRateLimit } from '@/lib/rateLimitDistributed'
import {
  validateMessage,
  validateConversationHistory,
  validateLeadData,
  validateOrigin,
} from '@/lib/inputValidation'
import { getMonitoring, measureResponseTime } from '@/lib/monitoring'
import { validateApiKeyFromRequest } from '@/lib/apiKeyAuth'
import { createSuccessResponse, createErrorResponse, ChatAPIResponse, ChatRequest } from '@/types/api'

// Inicializar cliente OpenAI apenas se a API key estiver disponível
const getOpenAIClient = () => {
  const apiKey = process.env.OPENAI_API_KEY
  if (!apiKey) {
    throw new Error('OPENAI_API_KEY não configurada')
  }
  return new OpenAI({ apiKey })
}

export async function POST(request: NextRequest) {
  const monitoring = getMonitoring()
  const startTime = Date.now()
  let clientId: string | undefined

  try {
    // 1. AUTENTICAÇÃO COM API KEY (se habilitada)
    const authRequired = process.env.API_AUTH_REQUIRED === 'true'
    if (authRequired) {
      const authResult = await validateApiKeyFromRequest(request, '/api/chat')
      if (!authResult.valid) {
        monitoring.recordAuthFailure({
          reason: authResult.error || 'API key inválida',
          path: '/api/chat',
          clientId: authResult.clientId,
        })
        const errorResponse = createErrorResponse(
          authResult.error || 'Não autorizado',
          'UNAUTHORIZED'
        )
        return NextResponse.json(
          { ...errorResponse, fallback: true },
          { status: 401 }
        )
      }
      clientId = authResult.clientId
    }

    // 2. VALIDAÇÃO DE ORIGEM
    if (!validateOrigin(request)) {
      monitoring.recordError({
        error: 'Origem não autorizada',
        path: '/api/chat',
        statusCode: 403,
        clientId,
      })
      return NextResponse.json(
        { error: 'Origem não autorizada', fallback: true },
        { status: 403 }
      )
    }

    // 3. RATE LIMITING DISTRIBUÍDO
    const rateLimit = await checkDistributedRateLimit(request)
    if (!rateLimit.allowed) {
      monitoring.recordRateLimit({
        clientId: clientId || 'unknown',
        path: '/api/chat',
      })
      
      // Obter configuração de rate limit para headers dinâmicos
      const maxRequests = parseInt(process.env.RATE_LIMIT_MAX_REQUESTS || '10', 10)
      const windowMs = parseInt(process.env.RATE_LIMIT_WINDOW_MS || '60000', 10)
      const retryAfterSeconds = Math.ceil(windowMs / 1000)
      
      return NextResponse.json(
        {
          error: 'Muitas requisições. Por favor, aguarde um momento.',
          fallback: true,
        },
        {
          status: 429,
          headers: {
            'X-RateLimit-Limit': maxRequests.toString(),
            'X-RateLimit-Remaining': '0',
            'X-RateLimit-Reset': rateLimit.resetTime.toString(),
            'Retry-After': retryAfterSeconds.toString(),
          },
        }
      )
    }

    // 3. VALIDAR E PARSEAR BODY
    let body
    try {
      body = await request.json()
    } catch (error) {
      return NextResponse.json(
        { error: 'Body inválido', fallback: true },
        { status: 400 }
      )
    }

    const { message, conversationHistory, leadData } = body

    // 4. VALIDAR E SANITIZAR MENSAGEM
    const messageValidation = validateMessage(message)
    if (!messageValidation.valid || !messageValidation.sanitized) {
      return NextResponse.json(
        { error: messageValidation.error || 'Mensagem inválida', fallback: true },
        { status: 400 }
      )
    }
    const sanitizedMessage = messageValidation.sanitized

    // 5. VALIDAR E SANITIZAR HISTÓRICO
    const historyValidation = validateConversationHistory(conversationHistory || [])
    if (!historyValidation.valid || !historyValidation.sanitized) {
      return NextResponse.json(
        { error: historyValidation.error || 'Histórico inválido', fallback: true },
        { status: 400 }
      )
    }
    const sanitizedHistory = historyValidation.sanitized

    // 6. VALIDAR E SANITIZAR DADOS DO LEAD
    const leadValidation = validateLeadData(leadData)
    if (!leadValidation.valid) {
      return NextResponse.json(
        { error: leadValidation.error || 'Dados do lead inválidos', fallback: true },
        { status: 400 }
      )
    }
    const sanitizedLeadData = leadValidation.sanitized || {}

    // Construir histórico de conversa formatado para OpenAI (usando dados sanitizados)
    const messages: OpenAI.Chat.Completions.ChatCompletionMessageParam[] = [
      {
        role: 'system',
        content: CAS_SYSTEM_PROMPT,
      },
      // Adicionar histórico de conversa sanitizado (máximo 10 mensagens)
      ...sanitizedHistory
        .slice(-10)
        .map((msg) => ({
          role: msg.type === 'user' ? ('user' as const) : ('assistant' as const),
          content: msg.text,
        })),
      {
        role: 'user',
        content: sanitizedMessage,
      },
    ]

    // Adicionar contexto do lead se disponível (usando dados sanitizados)
    if (sanitizedLeadData && Object.keys(sanitizedLeadData).length > 0) {
      const leadContext = `
Contexto do Lead:
- Nome: ${sanitizedLeadData.name || 'Não informado'}
- Email: ${sanitizedLeadData.email || 'Não informado'}
- Empresa: ${sanitizedLeadData.company || 'Não informado'}
- Necessidade: ${sanitizedLeadData.need || 'Não identificada'}
- Orçamento: ${sanitizedLeadData.budget || 'Não informado'}
- Prioridade: ${sanitizedLeadData.priority || 'baixa'}
- Score: ${sanitizedLeadData.score || 0}/100

Use essas informações para personalizar sua resposta, mas não mencione o score ou prioridade diretamente ao usuário.
      `.trim()

      // Adicionar contexto ao último system message ou criar novo
      const systemMessage = messages.find((m) => m.role === 'system')
      if (systemMessage && typeof systemMessage.content === 'string') {
        systemMessage.content = `${systemMessage.content}\n\n${leadContext}`
      }
    }

    // Obter cliente OpenAI
    const openai = getOpenAIClient()

    // Chamar API OpenAI com medição de tempo
    const { result: completion, duration: apiDuration } = await measureResponseTime(() =>
      openai.chat.completions.create({
        model: 'gpt-4o-mini', // Modelo mais econômico, pode mudar para gpt-4 se necessário
        messages,
        temperature: CAS_API_CONFIG.temperature,
        max_tokens: CAS_API_CONFIG.maxTokens,
        top_p: CAS_API_CONFIG.topP,
        frequency_penalty: CAS_API_CONFIG.frequencyPenalty,
        presence_penalty: CAS_API_CONFIG.presencePenalty,
      })
    )

    const response = completion.choices[0]?.message?.content

    if (!response) {
      throw new Error('Resposta vazia da API')
    }

    // Registrar uso da API (para monitoramento de custos)
    if (completion.usage) {
      monitoring.recordApiUsage({
        provider: 'openai',
        model: 'gpt-4o-mini',
        tokens: completion.usage.total_tokens || 0,
      })
    }

    const totalDuration = Date.now() - startTime

    // Registrar requisição bem-sucedida
    monitoring.recordRequest({
      path: '/api/chat',
      method: 'POST',
      statusCode: 200,
      responseTime: totalDuration,
      clientId,
    })

    // Retornar resposta com headers de rate limiting
    const successResponse = createSuccessResponse({
      response,
      usage: completion.usage,
    })
    
    // Type guard para garantir que é uma resposta de sucesso
    if (!successResponse.success) {
      return NextResponse.json(
        { error: 'Erro ao processar resposta', fallback: true },
        { status: 500 }
      )
    }
    
    // Obter configuração de rate limit para headers dinâmicos
    const maxRequests = parseInt(process.env.RATE_LIMIT_MAX_REQUESTS || '10', 10)
    
    return NextResponse.json(
      successResponse.data,
      {
        headers: {
          'X-RateLimit-Limit': maxRequests.toString(),
          'X-RateLimit-Remaining': rateLimit.remaining.toString(),
          'X-RateLimit-Reset': rateLimit.resetTime.toString(),
          'X-Response-Time': `${totalDuration}ms`,
          'X-API-Duration': `${apiDuration}ms`,
        },
      }
    )
  } catch (error: any) {
    const totalDuration = Date.now() - startTime
    
    // Registrar erro
    monitoring.recordError({
      error: error.message || 'Erro desconhecido',
      path: '/api/chat',
      statusCode: 500,
      clientId,
    })

    console.error('Erro na API de chat:', error)
    
    // Retornar erro de forma que o cliente possa usar fallback
    const errorResponse = createErrorResponse(
      error.message || 'Erro ao processar mensagem',
      'INTERNAL_ERROR'
    )
    
    return NextResponse.json(
      { ...errorResponse, fallback: true },
      {
        status: 500,
        headers: {
          'X-Response-Time': `${totalDuration}ms`,
        },
      }
    )
  }
}

