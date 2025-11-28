import { NextResponse } from 'next/server'
import { fetchExchangeRates, getCurrentExchangeRates } from '@/lib/exchangeRates'

/**
 * API Route para buscar taxas de câmbio
 * 
 * GET /api/exchange-rates
 * 
 * Retorna taxas de câmbio atualizadas
 * Cache por 1 hora no servidor
 */
export async function GET() {
  try {
    // Tentar buscar taxas atualizadas
    const rates = await fetchExchangeRates()

    if (!rates) {
      // Se falhar, retornar taxas atuais (pode ser padrão)
      return NextResponse.json({
        success: false,
        rates: getCurrentExchangeRates(),
        message: 'Usando taxas padrão (API não disponível)',
      })
    }

    return NextResponse.json({
      success: true,
      rates,
      timestamp: Date.now(),
    })
  } catch (error) {
    console.error('Erro ao buscar taxas de câmbio:', error)
    
    return NextResponse.json(
      {
        success: false,
        rates: getCurrentExchangeRates(),
        message: 'Erro ao buscar taxas de câmbio',
      },
      { status: 500 }
    )
  }
}

// Cache por 1 hora
export const revalidate = 3600

