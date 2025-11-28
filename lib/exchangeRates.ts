/**
 * Serviço de Taxas de Câmbio em Tempo Real
 * 
 * Integração com API de câmbio para atualização automática de taxas
 * Suporta múltiplas APIs com fallback automático
 */

import { updateExchangeRates, getExchangeRates, type Currency, DEFAULT_EXCHANGE_RATES } from './currency'

const CACHE_KEY = 'casmaraavilha-exchange-rates'
const CACHE_DURATION = 60 * 60 * 1000 // 1 hora em milissegundos

interface ExchangeRateResponse {
  rates: Record<string, number>
  base: string
  timestamp?: number
}

interface CachedRates {
  rates: Record<Currency, number>
  timestamp: number
}

/**
 * Obtém API key de câmbio das variáveis de ambiente
 */
function getExchangeApiKey(): string | null {
  // Suporta múltiplas APIs
  return (
    process.env.EXCHANGE_RATE_API_KEY ||
    process.env.EXCHANGE_API_KEY ||
    process.env.CURRENCY_API_KEY ||
    null
  )
}

/**
 * Busca taxas de câmbio da API exchangerate-api.com
 * Plano gratuito: 1500 requisições/mês
 */
async function fetchFromExchangeRateAPI(): Promise<Record<Currency, number> | null> {
  const apiKey = getExchangeApiKey()
  if (!apiKey) return null

  try {
    // API exchangerate-api.com - retorna taxas baseadas em USD
    const response = await fetch(
      `https://v6.exchangerate-api.com/v6/${apiKey}/latest/USD`,
      {
        cache: 'no-store', // Sempre buscar atualizado
      }
    )

    if (!response.ok) {
      console.warn('Erro ao buscar taxas de câmbio:', response.statusText)
      return null
    }

    const data = await response.json()
    
    if (data.result !== 'success' || !data.conversion_rates) {
      return null
    }

    const rates = data.conversion_rates
    const usdToAoa = rates.AOA || DEFAULT_EXCHANGE_RATES.USD

    // Converter todas as taxas para base AOA
    const aoaRates: Partial<Record<Currency, number>> = {
      AOA: 1,
      USD: usdToAoa,
      EUR: (rates.EUR || 0.92) * usdToAoa,
      GBP: (rates.GBP || 0.79) * usdToAoa,
      ZAR: (rates.ZAR || 18.5) * usdToAoa,
      CAD: (rates.CAD || 1.35) * usdToAoa,
      AUD: (rates.AUD || 1.5) * usdToAoa,
      CHF: (rates.CHF || 0.88) * usdToAoa,
      JPY: (rates.JPY || 150) * usdToAoa,
      CNY: (rates.CNY || 7.2) * usdToAoa,
    }

    return aoaRates as Record<Currency, number>
  } catch (error) {
    console.error('Erro ao buscar taxas de câmbio:', error)
    return null
  }
}

/**
 * Busca taxas de câmbio da API fixer.io (alternativa)
 */
async function fetchFromFixerIO(): Promise<Record<Currency, number> | null> {
  const apiKey = getExchangeApiKey()
  if (!apiKey) return null

  try {
    const response = await fetch(
      `http://data.fixer.io/api/latest?access_key=${apiKey}&base=USD&symbols=AOA,USD,EUR,GBP,ZAR,CAD,AUD,CHF,JPY,CNY`,
      {
        cache: 'no-store', // Sempre buscar atualizado
      }
    )

    if (!response.ok) return null

    const data = await response.json()
    if (!data.success || !data.rates) return null

    const rates = data.rates
    const usdToAoa = rates.AOA || DEFAULT_EXCHANGE_RATES.USD

    const aoaRates: Partial<Record<Currency, number>> = {
      AOA: 1,
      USD: usdToAoa,
      EUR: (rates.EUR || 0.92) * usdToAoa,
      GBP: (rates.GBP || 0.79) * usdToAoa,
      ZAR: (rates.ZAR || 18.5) * usdToAoa,
      CAD: (rates.CAD || 1.35) * usdToAoa,
      AUD: (rates.AUD || 1.5) * usdToAoa,
      CHF: (rates.CHF || 0.88) * usdToAoa,
      JPY: (rates.JPY || 150) * usdToAoa,
      CNY: (rates.CNY || 7.2) * usdToAoa,
    }

    return aoaRates as Record<Currency, number>
  } catch (error) {
    console.error('Erro ao buscar taxas de Fixer.io:', error)
    return null
  }
}

/**
 * Salva taxas no cache (localStorage)
 */
function saveToCache(rates: Record<Currency, number>) {
  if (typeof window === 'undefined') return

  try {
    const cached: CachedRates = {
      rates,
      timestamp: Date.now(),
    }
    localStorage.setItem(CACHE_KEY, JSON.stringify(cached))
  } catch (error) {
    console.error('Erro ao salvar cache de taxas:', error)
  }
}

/**
 * Obtém taxas do cache (localStorage)
 */
function getFromCache(): Record<Currency, number> | null {
  if (typeof window === 'undefined') return null

  try {
    const cached = localStorage.getItem(CACHE_KEY)
    if (!cached) return null

    const data: CachedRates = JSON.parse(cached)
    const now = Date.now()

    // Verificar se cache ainda é válido
    if (now - data.timestamp > CACHE_DURATION) {
      localStorage.removeItem(CACHE_KEY)
      return null
    }

    return data.rates
  } catch (error) {
    console.error('Erro ao ler cache de taxas:', error)
    return null
  }
}

/**
 * Busca taxas de câmbio atualizadas
 * Tenta múltiplas APIs com fallback automático
 * 
 * No cliente, usa API route do Next.js
 * No servidor, busca diretamente das APIs
 */
export async function fetchExchangeRates(): Promise<Record<Currency, number> | null> {
  // No cliente, usar API route
  if (typeof window !== 'undefined') {
    try {
      const response = await fetch('/api/exchange-rates', {
        cache: 'no-store',
      })
      
      if (response.ok) {
        const data = await response.json()
        if (data.success && data.rates) {
          updateExchangeRates(data.rates)
          saveToCache(data.rates)
          return data.rates
        }
      }
    } catch (error) {
      console.error('Erro ao buscar taxas via API route:', error)
    }
    
    // Fallback para cache local
    const cached = getFromCache()
    if (cached) {
      updateExchangeRates(cached)
      return cached
    }
  }

  // No servidor ou se API route falhar, buscar diretamente
  // Tentar cache primeiro (apenas no cliente)
  if (typeof window !== 'undefined') {
    const cached = getFromCache()
    if (cached) {
      updateExchangeRates(cached)
      return cached
    }
  }

  // Tentar APIs em ordem de preferência
  let rates: Record<Currency, number> | null = null

  // 1. Tentar exchangerate-api.com
  rates = await fetchFromExchangeRateAPI()
  
  // 2. Se falhar, tentar fixer.io
  if (!rates) {
    rates = await fetchFromFixerIO()
  }

  // 3. Se ainda falhar, usar taxas padrão
  if (!rates) {
    console.warn('Usando taxas de câmbio padrão (API não disponível)')
    rates = DEFAULT_EXCHANGE_RATES
  }

  // Atualizar taxas e cache
  updateExchangeRates(rates)
  if (typeof window !== 'undefined') {
    saveToCache(rates)
  }

  return rates
}

/**
 * Força atualização das taxas (ignora cache)
 */
export async function refreshExchangeRates(): Promise<Record<Currency, number> | null> {
  if (typeof window !== 'undefined') {
    localStorage.removeItem(CACHE_KEY)
  }

  return fetchExchangeRates()
}

/**
 * Obtém taxas atuais (do cache ou padrão)
 */
export function getCurrentExchangeRates(): Record<Currency, number> {
  const cached = getFromCache()
  if (cached) {
    updateExchangeRates(cached)
    return cached
  }

  return getExchangeRates()
}

/**
 * Inicializa o serviço de taxas de câmbio
 * Busca taxas ao carregar e configura atualização automática
 */
export function initializeExchangeRates() {
  if (typeof window === 'undefined') return

  // Buscar taxas imediatamente
  fetchExchangeRates()

  // Atualizar a cada hora
  const interval = setInterval(() => {
    fetchExchangeRates()
  }, CACHE_DURATION)

  // Limpar intervalo ao desmontar (se necessário)
  return () => clearInterval(interval)
}

