/**
 * Utilitários para validação e sanitização de inputs
 */

/**
 * Sanitiza uma string removendo caracteres perigosos e limitando tamanho
 */
export function sanitizeString(input: string, maxLength: number = 5000): string {
  if (typeof input !== 'string') {
    return ''
  }

  // Remover caracteres de controle (exceto quebras de linha e tabs)
  let sanitized = input
    .replace(/[\x00-\x08\x0B-\x0C\x0E-\x1F\x7F]/g, '')
    .trim()

  // Limitar tamanho
  if (sanitized.length > maxLength) {
    sanitized = sanitized.substring(0, maxLength)
  }

  return sanitized
}

/**
 * Valida se uma mensagem é válida
 */
export function validateMessage(message: unknown): {
  valid: boolean
  error?: string
  sanitized?: string
} {
  // Verificar se é string
  if (typeof message !== 'string') {
    return { valid: false, error: 'Mensagem deve ser uma string' }
  }

  // Verificar se não está vazia
  if (!message.trim()) {
    return { valid: false, error: 'Mensagem não pode estar vazia' }
  }

  // Verificar tamanho mínimo
  if (message.trim().length < 1) {
    return { valid: false, error: 'Mensagem muito curta' }
  }

  // Verificar tamanho máximo (5000 caracteres)
  if (message.length > 5000) {
    return { valid: false, error: 'Mensagem muito longa (máximo 5000 caracteres)' }
  }

  // Sanitizar
  const sanitized = sanitizeString(message, 5000)

  return { valid: true, sanitized }
}

/**
 * Valida o histórico de conversa
 */
export function validateConversationHistory(history: unknown): {
  valid: boolean
  error?: string
  sanitized?: Array<{ type: string; text: string }>
} {
  // Verificar se é array
  if (!Array.isArray(history)) {
    return { valid: false, error: 'Histórico deve ser um array' }
  }

  // Limitar tamanho do histórico (máximo 20 mensagens)
  if (history.length > 20) {
    return { valid: false, error: 'Histórico muito longo (máximo 20 mensagens)' }
  }

  // Validar cada mensagem
  const sanitized: Array<{ type: string; text: string }> = []

  for (const msg of history) {
    if (typeof msg !== 'object' || msg === null) {
      continue
    }

    const { type, text } = msg as any

    // Validar tipo
    if (type !== 'user' && type !== 'bot') {
      continue
    }

    // Validar e sanitizar texto
    const textValidation = validateMessage(text)
    if (!textValidation.valid || !textValidation.sanitized) {
      continue
    }

    sanitized.push({
      type,
      text: textValidation.sanitized,
    })
  }

  return { valid: true, sanitized }
}

/**
 * Valida dados do lead
 */
export function validateLeadData(leadData: unknown): {
  valid: boolean
  error?: string
  sanitized?: Record<string, any>
} {
  if (!leadData || typeof leadData !== 'object') {
    return { valid: true, sanitized: {} }
  }

  const data = leadData as Record<string, any>
  const sanitized: Record<string, any> = {}

  // Validar campos opcionais
  if (data.name && typeof data.name === 'string') {
    sanitized.name = sanitizeString(data.name, 100)
  }

  if (data.email && typeof data.email === 'string') {
    // Validar formato de email básico
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (emailRegex.test(data.email)) {
      sanitized.email = sanitizeString(data.email, 255)
    }
  }

  if (data.company && typeof data.company === 'string') {
    sanitized.company = sanitizeString(data.company, 200)
  }

  if (data.need && typeof data.need === 'string') {
    sanitized.need = sanitizeString(data.need, 100)
  }

  if (data.budget && typeof data.budget === 'string') {
    const validBudgets = ['low', 'medium', 'high']
    if (validBudgets.includes(data.budget)) {
      sanitized.budget = data.budget
    }
  }

  if (data.priority && typeof data.priority === 'string') {
    const validPriorities = ['low', 'medium', 'high']
    if (validPriorities.includes(data.priority)) {
      sanitized.priority = data.priority
    }
  }

  if (data.score && typeof data.score === 'number') {
    sanitized.score = Math.max(0, Math.min(100, Math.floor(data.score)))
  }

  return { valid: true, sanitized }
}

/**
 * Valida a origem da requisição
 */
export function validateOrigin(request: Request): boolean {
  // Em desenvolvimento, ser mais permissivo
  const isDevelopment = process.env.NODE_ENV === 'development'
  
  const origin = request.headers.get('origin')
  const referer = request.headers.get('referer')
  
  // Permitir requisições sem origin (mesmo domínio) ou do mesmo domínio
  if (!origin) {
    // Verificar referer se origin não estiver presente
    if (referer) {
      try {
        const refererUrl = new URL(referer)
        const allowedDomains = [
          process.env.ALLOWED_ORIGIN,
          process.env.NEXT_PUBLIC_SITE_URL?.replace(/^https?:\/\//, ''),
          'localhost',
          '127.0.0.1',
        ].filter(Boolean) as string[]
        
        // Em desenvolvimento, aceitar localhost e 127.0.0.1
        if (isDevelopment) {
          if (refererUrl.hostname === 'localhost' || 
              refererUrl.hostname === '127.0.0.1' ||
              refererUrl.hostname.startsWith('localhost')) {
            return true
          }
        }
        
        return allowedDomains.some(domain => {
          const domainName = domain.replace(/^https?:\/\//, '').split(':')[0]
          return refererUrl.hostname === domainName || 
                 refererUrl.hostname.includes(domainName)
        })
      } catch {
        // Em desenvolvimento, permitir se não conseguir parsear
        return isDevelopment
      }
    }
    // Se não há origin nem referer, pode ser uma requisição do mesmo domínio
    // Em desenvolvimento, ser mais permissivo
    return true
  }

  // Validar origin
  try {
    const originUrl = new URL(origin)
    const allowedDomains = [
      process.env.ALLOWED_ORIGIN,
      process.env.NEXT_PUBLIC_SITE_URL?.replace(/^https?:\/\//, ''),
      'localhost',
      '127.0.0.1',
    ].filter(Boolean) as string[]

    // Em desenvolvimento, aceitar localhost e 127.0.0.1
    if (isDevelopment) {
      if (originUrl.hostname === 'localhost' || 
          originUrl.hostname === '127.0.0.1' ||
          originUrl.hostname.startsWith('localhost')) {
        return true
      }
    }

    return allowedDomains.some(domain => {
      const domainName = domain.replace(/^https?:\/\//, '').split(':')[0]
      return originUrl.hostname === domainName || 
             originUrl.hostname.includes(domainName)
    })
  } catch {
    // Em desenvolvimento, permitir se não conseguir parsear
    return isDevelopment
  }
}

