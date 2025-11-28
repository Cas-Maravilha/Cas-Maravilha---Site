/**
 * Rate Limiting Distribuído com suporte a Redis/Upstash
 * 
 * Suporta:
 * - Redis (via @upstash/redis)
 * - Upstash Rate Limit (via @upstash/ratelimit)
 * - Fallback para memória local se não configurado
 */

interface RateLimitResult {
  allowed: boolean
  remaining: number
  resetTime: number
}

interface RateLimitConfig {
  maxRequests: number
  windowMs: number
}

// Configuração padrão
const DEFAULT_CONFIG: RateLimitConfig = {
  maxRequests: parseInt(process.env.RATE_LIMIT_MAX_REQUESTS || '10', 10),
  windowMs: parseInt(process.env.RATE_LIMIT_WINDOW_MS || '60000', 10),
}

/**
 * Cliente de rate limiting distribuído
 */
class DistributedRateLimiter {
  private config: RateLimitConfig
  private redisClient: any = null
  private upstashRateLimit: any = null
  private useDistributed: boolean = false

  constructor() {
    this.config = DEFAULT_CONFIG
    this.initializeDistributed()
  }

  /**
   * Inicializa cliente distribuído (Redis/Upstash) se disponível
   */
  private async initializeDistributed() {
    // Verificar se Upstash está configurado
    if (process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_TOKEN) {
      try {
        // Tentar usar @upstash/ratelimit (recomendado)
        // Usar import dinâmico com verificação de disponibilidade
        try {
          const upstashRatelimit = await import('@upstash/ratelimit')
          const upstashRedis = await import('@upstash/redis')

          const Redis = upstashRedis.Redis
          const Ratelimit = upstashRatelimit.Ratelimit

          const redis = new Redis({
            url: process.env.UPSTASH_REDIS_REST_URL!,
            token: process.env.UPSTASH_REDIS_REST_TOKEN!,
          })

          this.upstashRateLimit = new Ratelimit({
            redis,
            limiter: Ratelimit.slidingWindow(this.config.maxRequests, `${this.config.windowMs} ms`),
            analytics: true,
          })

          this.useDistributed = true
          console.log('✅ Rate limiting distribuído (Upstash) inicializado')
        } catch (importError) {
          // Pacote não instalado, continuar sem erro
          console.log('ℹ️ Pacotes Upstash não instalados, usando fallback em memória')
        }
      } catch (error) {
        console.warn('⚠️ Erro ao inicializar Upstash, usando fallback em memória:', error)
      }
    } else if (process.env.REDIS_URL) {
      try {
        // Tentar usar Redis tradicional
        try {
          const RedisModule = await import('ioredis')
          const Redis = RedisModule.default || RedisModule
          this.redisClient = new Redis(process.env.REDIS_URL)
          this.useDistributed = true
          console.log('✅ Rate limiting distribuído (Redis) inicializado')
        } catch (importError) {
          // Pacote não instalado, continuar sem erro
          console.log('ℹ️ Pacote ioredis não instalado, usando fallback em memória')
        }
      } catch (error) {
        console.warn('⚠️ Erro ao inicializar Redis, usando fallback em memória:', error)
      }
    }
  }

  /**
   * Obtém identificador do cliente
   */
  private getClientIdentifier(request: Request): string {
    // Priorizar API key se disponível (para autenticação por cliente)
    const apiKey = request.headers.get('x-api-key')
    if (apiKey) {
      return `api-key:${apiKey}`
    }

    // Caso contrário, usar IP
    const forwarded = request.headers.get('x-forwarded-for')
    const realIp = request.headers.get('x-real-ip')
    const ip = forwarded?.split(',')[0] || realIp || 'unknown'
    return `ip:${ip.trim()}`
  }

  /**
   * Verifica rate limit usando Upstash (recomendado)
   */
  private async checkWithUpstash(identifier: string): Promise<RateLimitResult> {
    if (!this.upstashRateLimit) {
      throw new Error('Upstash não inicializado')
    }

    try {
      const result = await this.upstashRateLimit.limit(identifier)
      const now = Date.now()

      return {
        allowed: result.success,
        remaining: result.remaining,
        resetTime: now + this.config.windowMs, // Aproximação
      }
    } catch (error) {
      console.error('Erro ao verificar rate limit com Upstash:', error)
      throw error
    }
  }

  /**
   * Verifica rate limit usando Redis tradicional
   */
  private async checkWithRedis(identifier: string): Promise<RateLimitResult> {
    if (!this.redisClient) {
      throw new Error('Redis não inicializado')
    }

    const key = `ratelimit:${identifier}`
    const windowKey = `${key}:window`
    const now = Date.now()
    const windowStart = now - this.config.windowMs

    // Contar requisições na janela
    const count = await this.redisClient.zcount(key, windowStart, now)

    if (count >= this.config.maxRequests) {
      // Obter tempo de reset (primeira requisição na janela)
      const oldest = await this.redisClient.zrange(key, 0, 0, 'WITHSCORES')
      const resetTime = oldest.length > 0 ? parseInt(oldest[1]) + this.config.windowMs : now + this.config.windowMs

      return {
        allowed: false,
        remaining: 0,
        resetTime,
      }
    }

    // Adicionar requisição atual
    await this.redisClient.zadd(key, now, `${now}-${Math.random()}`)
    await this.redisClient.expire(key, Math.ceil(this.config.windowMs / 1000))

    return {
      allowed: true,
      remaining: this.config.maxRequests - count - 1,
      resetTime: now + this.config.windowMs,
    }
  }

  /**
   * Verifica rate limit (fallback em memória)
   */
  private async checkWithMemory(identifier: string): Promise<RateLimitResult> {
    // Importar rate limit em memória
    const { checkRateLimit } = await import('./rateLimit')
    return checkRateLimit(new Request('http://localhost', { headers: { 'x-real-ip': identifier } }))
  }

  /**
   * Verifica rate limit
   */
  async check(request: Request): Promise<RateLimitResult> {
    const identifier = this.getClientIdentifier(request)

    try {
      if (this.useDistributed && this.upstashRateLimit) {
        return await this.checkWithUpstash(identifier)
      } else if (this.useDistributed && this.redisClient) {
        return await this.checkWithRedis(identifier)
      } else {
        // Fallback para memória
        return await this.checkWithMemory(identifier)
      }
    } catch (error) {
      console.error('Erro no rate limiting, usando fallback:', error)
      // Em caso de erro, usar fallback em memória
      return await this.checkWithMemory(identifier)
    }
  }
}

// Instância singleton
let rateLimiterInstance: DistributedRateLimiter | null = null

/**
 * Obtém instância do rate limiter
 */
export function getRateLimiter(): DistributedRateLimiter {
  if (!rateLimiterInstance) {
    rateLimiterInstance = new DistributedRateLimiter()
  }
  return rateLimiterInstance
}

/**
 * Verifica rate limit (função principal)
 */
export async function checkDistributedRateLimit(request: Request): Promise<RateLimitResult> {
  const limiter = getRateLimiter()
  return await limiter.check(request)
}

