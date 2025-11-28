/**
 * Rota de Estatísticas de Monitoramento
 * 
 * Retorna métricas da API para análise
 * Protegida por autenticação (opcional)
 */

import { NextRequest, NextResponse } from 'next/server'
import { getMonitoring } from '@/lib/monitoring'
import { validateApiKeyFromRequest } from '@/lib/apiKeyAuth'

export async function GET(request: NextRequest) {
  try {
    // Verificar autenticação se habilitada
    const authRequired = process.env.API_AUTH_REQUIRED === 'true'
    if (authRequired) {
      const authResult = await validateApiKeyFromRequest(request, '/api/monitoring/stats')
      if (!authResult.valid) {
        return NextResponse.json(
          { error: 'Não autorizado' },
          { status: 401 }
        )
      }
    }

    const monitoring = getMonitoring()
    const windowMs = parseInt(
      request.nextUrl.searchParams.get('window') || '3600000',
      10
    ) // Padrão: 1 hora

    const stats = monitoring.getStats(windowMs)

    return NextResponse.json({
      stats,
      window: {
        ms: windowMs,
        seconds: Math.floor(windowMs / 1000),
        minutes: Math.floor(windowMs / 60000),
      },
      timestamp: new Date().toISOString(),
    })
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || 'Erro ao obter estatísticas' },
      { status: 500 }
    )
  }
}

