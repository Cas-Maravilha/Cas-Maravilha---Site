/**
 * Sistema de Autenticação com API Keys por Cliente
 * 
 * Suporta:
 * - API keys armazenadas em variáveis de ambiente
 * - API keys em banco de dados (exemplo com estrutura)
 * - Validação e rate limiting por cliente
 */

interface ApiKey {
  key: string
  clientId: string
  name: string
  rateLimit?: {
    maxRequests: number
    windowMs: number
  }
  allowedPaths?: string[]
  metadata?: Record<string, any>
}

interface ApiKeyValidationResult {
  valid: boolean
  clientId?: string
  error?: string
  rateLimit?: {
    maxRequests: number
    windowMs: number
  }
}

class ApiKeyAuthService {
  private apiKeys: Map<string, ApiKey> = new Map()
  private initialized = false

  /**
   * Inicializa serviço de autenticação
   */
  async initialize() {
    if (this.initialized) return

    // Carregar API keys de variáveis de ambiente
    this.loadFromEnvironment()

    // Em produção, você pode carregar de banco de dados aqui
    // await this.loadFromDatabase()

    this.initialized = true
  }

  /**
   * Carrega API keys de variáveis de ambiente
   * Formato: API_KEY_CLIENT_ID=key:name:maxRequests:windowMs
   * Exemplo: API_KEY_CLIENT_1=sk-abc123:Cliente 1:100:60000
   */
  private loadFromEnvironment() {
    const envKeys = Object.keys(process.env).filter((key) =>
      key.startsWith('API_KEY_')
    )

    for (const envKey of envKeys) {
      const value = process.env[envKey]
      if (!value) continue

      // Formato: key:name:maxRequests:windowMs
      const parts = value.split(':')
      const apiKey = parts[0]
      const name = parts[1] || 'Unknown'
      const maxRequests = parts[2] ? parseInt(parts[2], 10) : undefined
      const windowMs = parts[3] ? parseInt(parts[3], 10) : undefined

      // Extrair clientId do nome da variável
      const clientId = envKey.replace('API_KEY_', '').toLowerCase()

      this.apiKeys.set(apiKey, {
        key: apiKey,
        clientId,
        name,
        rateLimit: maxRequests && windowMs ? { maxRequests, windowMs } : undefined,
      })
    }

    if (this.apiKeys.size > 0) {
      console.log(`✅ ${this.apiKeys.size} API key(s) carregada(s)`)
    }
  }

  /**
   * Valida API key
   */
  async validateApiKey(apiKey: string | null, path: string): Promise<ApiKeyValidationResult> {
    await this.initialize()

    if (!apiKey) {
      return {
        valid: false,
        error: 'API key não fornecida',
      }
    }

    const keyData = this.apiKeys.get(apiKey)

    if (!keyData) {
      return {
        valid: false,
        error: 'API key inválida',
      }
    }

    // Verificar se path é permitido
    if (keyData.allowedPaths && !keyData.allowedPaths.includes(path)) {
      return {
        valid: false,
        error: 'Path não autorizado para esta API key',
        clientId: keyData.clientId,
      }
    }

    return {
      valid: true,
      clientId: keyData.clientId,
      rateLimit: keyData.rateLimit,
    }
  }

  /**
   * Extrai API key do header da requisição
   */
  extractApiKey(request: Request): string | null {
    // Tentar header x-api-key primeiro
    const headerKey = request.headers.get('x-api-key')
    if (headerKey) return headerKey

    // Tentar Authorization header (Bearer token)
    const authHeader = request.headers.get('authorization')
    if (authHeader?.startsWith('Bearer ')) {
      return authHeader.substring(7)
    }

    return null
  }

  /**
   * Verifica se autenticação é obrigatória
   */
  isAuthRequired(): boolean {
    return process.env.API_AUTH_REQUIRED === 'true'
  }

  /**
   * Obtém informações de uma API key (sem expor a chave)
   */
  getApiKeyInfo(clientId: string): Omit<ApiKey, 'key'> | null {
    for (const keyData of Array.from(this.apiKeys.values())) {
      if (keyData.clientId === clientId) {
        const { key, ...info } = keyData
        return info
      }
    }
    return null
  }
}

// Instância singleton
let authInstance: ApiKeyAuthService | null = null

/**
 * Obtém instância do serviço de autenticação
 */
export function getApiKeyAuth(): ApiKeyAuthService {
  if (!authInstance) {
    authInstance = new ApiKeyAuthService()
  }
  return authInstance
}

/**
 * Valida API key de uma requisição
 */
export async function validateApiKeyFromRequest(
  request: Request,
  path: string
): Promise<ApiKeyValidationResult> {
  const authService = getApiKeyAuth()
  const apiKey = authService.extractApiKey(request)
  return await authService.validateApiKey(apiKey, path)
}

