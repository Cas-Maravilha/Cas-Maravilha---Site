/**
 * Endpoint para registrar Push Subscription
 * POST /api/push/subscribe
 */

import { NextRequest, NextResponse } from 'next/server'
import { addSubscription } from '@/lib/pushSubscriptions'

export async function POST(request: NextRequest) {
  try {
    const subscription = await request.json()

    // Validar subscription
    if (!subscription.endpoint || !subscription.keys) {
      return NextResponse.json(
        { error: 'Subscription inválida' },
        { status: 400 }
      )
    }

    if (!subscription.keys.p256dh || !subscription.keys.auth) {
      return NextResponse.json(
        { error: 'Chaves de subscription inválidas' },
        { status: 400 }
      )
    }

    // Salvar subscription
    await addSubscription({
      endpoint: subscription.endpoint,
      keys: {
        p256dh: subscription.keys.p256dh,
        auth: subscription.keys.auth,
      },
      userId: subscription.userId, // Opcional
    })

    console.log('✅ Push subscription registrada:', subscription.endpoint)

    return NextResponse.json({
      success: true,
      message: 'Subscription registrada com sucesso',
    })
  } catch (error: any) {
    console.error('Erro ao registrar subscription:', error)
    return NextResponse.json(
      {
        error: 'Erro ao registrar subscription',
        details: process.env.NODE_ENV === 'development' ? error.message : undefined,
      },
      { status: 500 }
    )
  }
}

// GET para verificar status
export async function GET() {
  const { countSubscriptions } = await import('@/lib/pushSubscriptions')
  const count = await countSubscriptions()

  return NextResponse.json({
    message: 'Endpoint de push subscriptions ativo',
    totalSubscriptions: count,
  })
}

