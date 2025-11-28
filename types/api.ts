/**
 * Tipo genérico para respostas de API
 * Usa discriminated union para type safety
 */
export type APIResponse<T> =
  | { success: true; data: T }
  | { success: false; error: string; code?: string }

/**
 * Tipo para respostas de API com paginação
 */
export type PaginatedResponse<T> = APIResponse<{
  items: T[]
  total: number
  page: number
  pageSize: number
  totalPages: number
}>

/**
 * Tipo para requisições de API
 */
export interface APIRequest<T = unknown> {
  body?: T
  headers?: Record<string, string>
  params?: Record<string, string>
  query?: Record<string, string | number | boolean>
}

/**
 * Códigos de erro padronizados
 */
export enum APIErrorCode {
  VALIDATION_ERROR = 'VALIDATION_ERROR',
  UNAUTHORIZED = 'UNAUTHORIZED',
  FORBIDDEN = 'FORBIDDEN',
  NOT_FOUND = 'NOT_FOUND',
  RATE_LIMIT_EXCEEDED = 'RATE_LIMIT_EXCEEDED',
  INTERNAL_ERROR = 'INTERNAL_ERROR',
  SERVICE_UNAVAILABLE = 'SERVICE_UNAVAILABLE',
}

/**
 * Resposta de erro padronizada
 */
export interface APIError {
  code: APIErrorCode | string
  message: string
  details?: Record<string, unknown>
  timestamp?: string
}

/**
 * Resposta de API com erro tipado
 */
export type APIErrorResponse = APIResponse<never> & {
  success: false
  error: string
  code?: APIErrorCode | string
  details?: Record<string, unknown>
}

/**
 * Helper para criar resposta de sucesso
 */
export function createSuccessResponse<T>(data: T): APIResponse<T> {
  return {
    success: true,
    data,
  }
}

/**
 * Helper para criar resposta de erro
 */
export function createErrorResponse(
  error: string,
  code?: APIErrorCode | string,
  details?: Record<string, unknown>
): APIErrorResponse {
  return {
    success: false,
    error,
    code,
    details,
  }
}

/**
 * Type guard para verificar se resposta é de sucesso
 */
export function isSuccessResponse<T>(
  response: APIResponse<T>
): response is { success: true; data: T } {
  return response.success === true
}

/**
 * Type guard para verificar se resposta é de erro
 */
export function isErrorResponse<T>(
  response: APIResponse<T>
): response is APIErrorResponse {
  return response.success === false
}

/**
 * Extrair dados de uma resposta (com tratamento de erro)
 */
export function extractData<T>(
  response: APIResponse<T>,
  onError?: (error: string) => void
): T | null {
  if (isSuccessResponse(response)) {
    return response.data
  }
  
  if (onError) {
    onError(response.error)
  }
  
  return null
}

/**
 * Tipo para requisições de chat
 */
export interface ChatRequest {
  message: string
  leadData?: {
    name?: string
    email?: string
    company?: string
    need?: string
    budget?: string
    priority?: 'high' | 'medium' | 'low'
    score?: number
  }
  conversationHistory?: Array<{
    id: string
    type: 'bot' | 'user'
    text: string
    timestamp: Date | string
  }>
}

/**
 * Tipo para respostas de chat
 */
export interface ChatResponse {
  response: string
  fallback?: boolean
  error?: string
}

/**
 * Tipo para respostas de chat da API
 */
export type ChatAPIResponse = APIResponse<ChatResponse>

