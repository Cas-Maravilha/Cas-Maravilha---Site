import { LucideIcon } from 'lucide-react'
import type { Currency } from '@/lib/currency'

/**
 * Categorias de serviços disponíveis
 */
export type ServiceCategory =
  | 'automacao-ia'
  | 'agentes-ia'
  | 'marketing-digital'
  | 'solucoes-personalizadas'

/**
 * Moedas suportadas para preços
 * Re-exportado de lib/currency.ts para consistência
 */
export type { Currency }

/**
 * Estrutura de preço de um serviço
 */
export interface ServicePrice {
  min: number
  max: number
  currency: Currency
}

/**
 * Interface principal de um serviço
 */
export interface Service {
  id: string
  category: ServiceCategory
  title: string
  description: string
  features: string[]
  icon: LucideIcon
  price?: ServicePrice
  href?: string
  color?: string
}

/**
 * Dados de um serviço para exibição em cards/pillars
 */
export interface ServiceDisplay {
  icon: LucideIcon
  title: string
  description: string
  href: string
  color: string
}

/**
 * Feature de um serviço
 */
export interface ServiceFeature {
  icon: LucideIcon
  title: string
  description: string
}

/**
 * FAQ item para serviços
 */
export interface ServiceFAQ {
  question: string
  answer: string
}

/**
 * Tecnologias usadas em um serviço
 */
export interface ServiceTechnology {
  category: string
  items: string[]
}

/**
 * Caso de sucesso relacionado a um serviço
 */
export interface ServiceCase {
  id: string
  title: string
  description: string
  results: {
    metric: string
    value: string
    improvement: string
  }[]
  videoUrl?: string
  thumbnail?: string
  transcript?: string
}

/**
 * Tipo guard para verificar se um objeto é um Service
 */
export function isService(obj: any): obj is Service {
  return (
    typeof obj === 'object' &&
    obj !== null &&
    typeof obj.id === 'string' &&
    typeof obj.category === 'string' &&
    typeof obj.title === 'string' &&
    typeof obj.description === 'string' &&
    Array.isArray(obj.features) &&
    'icon' in obj
  )
}

/**
 * Valida se uma categoria é válida
 */
export function isValidServiceCategory(category: string): category is ServiceCategory {
  return [
    'automacao-ia',
    'agentes-ia',
    'marketing-digital',
    'solucoes-personalizadas',
  ].includes(category)
}

/**
 * Mapeamento de categorias para rotas
 */
export const SERVICE_ROUTES: Record<ServiceCategory, string> = {
  'automacao-ia': '/servicos/automacao-ia',
  'agentes-ia': '/servicos/agentes-ia',
  'marketing-digital': '/servicos/marketing-digital',
  'solucoes-personalizadas': '/servicos/solucoes-personalizadas',
} as const

/**
 * Obter rota de um serviço pela categoria
 */
export function getServiceRoute(category: ServiceCategory): string {
  return SERVICE_ROUTES[category]
}

