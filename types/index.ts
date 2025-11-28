/**
 * Barrel export para todos os tipos
 * Facilita importações: import { Service, APIResponse } from '@/types'
 */

// Tipos de serviços
export type {
  ServiceCategory,
  Currency,
  ServicePrice,
  Service,
  ServiceDisplay,
  ServiceFeature,
  ServiceFAQ,
  ServiceTechnology,
  ServiceCase,
} from './services'

export {
  isService,
  isValidServiceCategory,
  SERVICE_ROUTES,
  getServiceRoute,
} from './services'

// Tipos de API
export type {
  APIResponse,
  PaginatedResponse,
  APIRequest,
  APIError,
  APIErrorResponse,
  ChatRequest,
  ChatResponse,
  ChatAPIResponse,
} from './api'

export {
  APIErrorCode,
  createSuccessResponse,
  createErrorResponse,
  isSuccessResponse,
  isErrorResponse,
  extractData,
} from './api'

