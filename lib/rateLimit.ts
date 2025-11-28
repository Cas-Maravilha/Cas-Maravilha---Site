/**
 * Sistema de Rate Limiting simples em memória
 * Para produção, considere usar Redis ou um serviço dedicado
 */

interface RateLimitEntry {
  count: number
  resetTime: number
}

const rateLimitStore = new Map<string, RateLimitEntry>()

// Configurações de rate limiting
const RATE_LIMIT_CONFIG = {
  // Máximo de requisições por janela de tempo
  maxRequests: parseInt(process.env.RATE_LIMIT_MAX_REQUESTS || '10', 10),
  // Janela de tempo em milissegundos (padrão: 1 minuto)
  windowMs: parseInt(process.env.RATE_LIMIT_WINDOW_MS || '60000', 10),
}

/**
 * Limpa entradas expiradas do store
 */
function cleanExpiredEntries() {
  const now = Date.now()
  for (const [key, entry] of Array.from(rateLimitStore.entries())) {
    if (entry.resetTime < now) {
      rateLimitStore.delete(key)
    }
  }
}

/**
 * Obtém o identificador do cliente (IP ou outro identificador único)
 */
function getClientIdentifier(request: Request): string {
  // Tenta obter o IP real do cliente
  // Em produção, considere usar headers como X-Forwarded-For, X-Real-IP
  const forwarded = request.headers.get('x-forwarded-for')
  const realIp = request.headers.get('x-real-ip')
  const ip = forwarded?.split(',')[0] || realIp || 'unknown'
  
  return ip.trim()
}

/**
 * Verifica se o cliente excedeu o rate limit
 * @returns { allowed: boolean, remaining: number, resetTime: number }
 */
export function checkRateLimit(request: Request): {
  allowed: boolean
  remaining: number
  resetTime: number
} {
  // Limpar entradas expiradas periodicamente
  if (Math.random() < 0.1) {
    // 10% de chance de limpar (evita limpar em toda requisição)
    cleanExpiredEntries()
  }

  const clientId = getClientIdentifier(request)
  const now = Date.now()

  let entry = rateLimitStore.get(clientId)

  // Se não existe entrada ou expirou, criar nova
  if (!entry || entry.resetTime < now) {
    entry = {
      count: 0,
      resetTime: now + RATE_LIMIT_CONFIG.windowMs,
    }
  }

  // Incrementar contador
  entry.count++

  // Verificar se excedeu o limite
  const allowed = entry.count <= RATE_LIMIT_CONFIG.maxRequests
  const remaining = Math.max(0, RATE_LIMIT_CONFIG.maxRequests - entry.count)

  // Atualizar store
  rateLimitStore.set(clientId, entry)

  return {
    allowed,
    remaining,
    resetTime: entry.resetTime,
  }
}

/**
 * Reseta o rate limit para um cliente específico (útil para testes)
 */
export function resetRateLimit(clientId: string): void {
  rateLimitStore.delete(clientId)
}

