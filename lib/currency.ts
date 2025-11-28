/**
 * Suporte Multi-moeda para Angola 🇦🇴
 * 
 * Formata valores monetários em diferentes moedas
 * com localização apropriada para Angola (pt-AO)
 * 
 * Moedas suportadas: AOA, USD, EUR, GBP, ZAR, CAD, AUD, CHF, JPY, CNY
 */

export type Currency = 'AOA' | 'USD' | 'EUR' | 'GBP' | 'ZAR' | 'CAD' | 'AUD' | 'CHF' | 'JPY' | 'CNY'

/**
 * Taxas de câmbio padrão (fallback quando API não está disponível)
 * Valores aproximados - serão atualizados via API de câmbio em tempo real
 */
export const DEFAULT_EXCHANGE_RATES: Record<Currency, number> = {
  AOA: 1, // Moeda base
  USD: 830, // 1 USD = 830 AOA (aproximado)
  EUR: 900, // 1 EUR = 900 AOA (aproximado)
  GBP: 1050, // 1 GBP = 1050 AOA (aproximado)
  ZAR: 45, // 1 ZAR = 45 AOA (aproximado)
  CAD: 610, // 1 CAD = 610 AOA (aproximado)
  AUD: 550, // 1 AUD = 550 AOA (aproximado)
  CHF: 920, // 1 CHF = 920 AOA (aproximado)
  JPY: 5.5, // 1 JPY = 5.5 AOA (aproximado)
  CNY: 115, // 1 CNY = 115 AOA (aproximado)
}

// Taxas de câmbio dinâmicas (atualizadas via API)
let EXCHANGE_RATES: Record<Currency, number> = { ...DEFAULT_EXCHANGE_RATES }

/**
 * Atualiza as taxas de câmbio (usado pela API de câmbio)
 */
export function updateExchangeRates(rates: Partial<Record<Currency, number>>) {
  EXCHANGE_RATES = { ...DEFAULT_EXCHANGE_RATES, ...rates }
}

/**
 * Obtém as taxas de câmbio atuais
 */
export function getExchangeRates(): Record<Currency, number> {
  return { ...EXCHANGE_RATES }
}

/**
 * Símbolos das moedas
 */
export const CURRENCY_SYMBOLS: Record<Currency, string> = {
  AOA: 'Kz',
  USD: '$',
  EUR: '€',
  GBP: '£',
  ZAR: 'R',
  CAD: 'C$',
  AUD: 'A$',
  CHF: 'CHF',
  JPY: '¥',
  CNY: '¥',
}

/**
 * Nomes completos das moedas
 */
export const CURRENCY_NAMES: Record<Currency, string> = {
  AOA: 'Kwanza Angolano',
  USD: 'Dólar Americano',
  EUR: 'Euro',
  GBP: 'Libra Esterlina',
  ZAR: 'Rand Sul-Africano',
  CAD: 'Dólar Canadense',
  AUD: 'Dólar Australiano',
  CHF: 'Franco Suíço',
  JPY: 'Iene Japonês',
  CNY: 'Yuan Chinês',
}

/**
 * Ícones das moedas (para uso em componentes)
 */
export const CURRENCY_FLAGS: Record<Currency, string> = {
  AOA: '🇦🇴',
  USD: '🇺🇸',
  EUR: '🇪🇺',
  GBP: '🇬🇧',
  ZAR: '🇿🇦',
  CAD: '🇨🇦',
  AUD: '🇦🇺',
  CHF: '🇨🇭',
  JPY: '🇯🇵',
  CNY: '🇨🇳',
}

/**
 * Formata um valor monetário na moeda especificada
 * 
 * @param amount - Valor numérico a ser formatado
 * @param currency - Moeda desejada (padrão: AOA)
 * @param options - Opções adicionais de formatação
 * @returns String formatada com o valor monetário
 * 
 * @example
 * ```ts
 * formatCurrency(1000, 'AOA') // "Kz 1.000,00"
 * formatCurrency(1000, 'USD') // "$ 1.000,00"
 * formatCurrency(1000, 'EUR') // "€ 1.000,00"
 * ```
 */
export function formatCurrency(
  amount: number,
  currency: Currency = 'AOA',
  options?: {
    minimumFractionDigits?: number
    maximumFractionDigits?: number
    showSymbol?: boolean
  }
): string {
  const {
    minimumFractionDigits = 2,
    maximumFractionDigits = 2,
    showSymbol = true,
  } = options || {}

  const formats: Record<Currency, Intl.NumberFormatOptions> = {
    AOA: {
      style: 'currency',
      currency: 'AOA',
      minimumFractionDigits,
      maximumFractionDigits,
    },
    USD: {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits,
      maximumFractionDigits,
    },
    EUR: {
      style: 'currency',
      currency: 'EUR',
      minimumFractionDigits,
      maximumFractionDigits,
    },
    GBP: {
      style: 'currency',
      currency: 'GBP',
      minimumFractionDigits,
      maximumFractionDigits,
    },
    ZAR: {
      style: 'currency',
      currency: 'ZAR',
      minimumFractionDigits,
      maximumFractionDigits,
    },
    CAD: {
      style: 'currency',
      currency: 'CAD',
      minimumFractionDigits,
      maximumFractionDigits,
    },
    AUD: {
      style: 'currency',
      currency: 'AUD',
      minimumFractionDigits,
      maximumFractionDigits,
    },
    CHF: {
      style: 'currency',
      currency: 'CHF',
      minimumFractionDigits,
      maximumFractionDigits,
    },
    JPY: {
      style: 'currency',
      currency: 'JPY',
      minimumFractionDigits: 0, // JPY não usa decimais
      maximumFractionDigits: 0,
    },
    CNY: {
      style: 'currency',
      currency: 'CNY',
      minimumFractionDigits,
      maximumFractionDigits,
    },
  }

  // Usar locale pt-AO para formatação apropriada para Angola
  const formatter = new Intl.NumberFormat('pt-AO', formats[currency])
  const formatted = formatter.format(amount)

  // Se não quiser mostrar símbolo, remover
  if (!showSymbol) {
    return formatted.replace(/[^\d,.-]/g, '').trim()
  }

  return formatted
}

/**
 * Converte um valor de uma moeda para outra
 * 
 * @param amount - Valor a ser convertido
 * @param fromCurrency - Moeda de origem
 * @param toCurrency - Moeda de destino
 * @returns Valor convertido
 * 
 * @example
 * ```ts
 * convertCurrency(100, 'USD', 'AOA') // 83000 (100 USD = 83000 AOA)
 * convertCurrency(83000, 'AOA', 'USD') // 100 (83000 AOA = 100 USD)
 * ```
 */
export function convertCurrency(
  amount: number,
  fromCurrency: Currency,
  toCurrency: Currency
): number {
  if (fromCurrency === toCurrency) {
    return amount
  }

  // Converter para AOA primeiro
  const amountInAOA = amount * EXCHANGE_RATES[fromCurrency]

  // Converter de AOA para moeda destino
  const convertedAmount = amountInAOA / EXCHANGE_RATES[toCurrency]

  return convertedAmount
}

/**
 * Formata um valor com conversão automática entre moedas
 * 
 * @param amount - Valor na moeda de origem
 * @param fromCurrency - Moeda de origem
 * @param toCurrency - Moeda de destino
 * @param options - Opções de formatação
 * @returns String formatada com valor convertido
 * 
 * @example
 * ```ts
 * formatCurrencyConverted(100, 'USD', 'AOA') // "Kz 83.000,00"
 * ```
 */
export function formatCurrencyConverted(
  amount: number,
  fromCurrency: Currency,
  toCurrency: Currency,
  options?: {
    minimumFractionDigits?: number
    maximumFractionDigits?: number
    showSymbol?: boolean
  }
): string {
  const convertedAmount = convertCurrency(amount, fromCurrency, toCurrency)
  return formatCurrency(convertedAmount, toCurrency, options)
}

/**
 * Obtém o símbolo da moeda
 */
export function getCurrencySymbol(currency: Currency): string {
  return CURRENCY_SYMBOLS[currency]
}

/**
 * Obtém o nome completo da moeda
 */
export function getCurrencyName(currency: Currency): string {
  return CURRENCY_NAMES[currency]
}

