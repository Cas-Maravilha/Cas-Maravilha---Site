/**
 * Endpoint de teste para Push Notifications
 * GET /api/push/test - Testa envio de notificação
 */

import { NextRequest, NextResponse } from 'next/server'
import { loadSubscriptions } from '@/lib/pushSubscriptions'

export async function GET(request: NextRequest) {
  try {
    const subscriptions = await loadSubscriptions()
    const count = subscriptions.length

    // Verificar se web-push está instalado
    let webpush: any = null
    try {
      webpush = require('web-push')
    } catch {
      // web-push não instalado
    }

    const vapidPublicKey = process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY
    const vapidPrivateKey = process.env.VAPID_PRIVATE_KEY

    return NextResponse.json({
      message: 'Status do sistema de Push Notifications',
      subscriptions: {
        total: count,
        active: subscriptions.filter((s) => {
          if (!s.lastUsed) return true
          const lastUsed = new Date(s.lastUsed).getTime()
          const thirtyDaysAgo = Date.now() - 30 * 24 * 60 * 60 * 1000
          return lastUsed > thirtyDaysAgo
        }).length,
      },
      configuration: {
        webPushInstalled: !!webpush,
        vapidPublicKey: !!vapidPublicKey,
        vapidPrivateKey: !!vapidPrivateKey,
      },
      setup: {
        installWebPush: !webpush ? 'npm install web-push' : undefined,
        generateKeys: !vapidPublicKey ? 'npm run generate-vapid-keys' : undefined,
      },
      endpoints: {
        subscribe: '/api/push/subscribe',
        send: '/api/push/send',
        test: '/api/push/test',
      },
    })
  } catch (error: any) {
    return NextResponse.json(
      {
        error: 'Erro ao verificar status',
        details: process.env.NODE_ENV === 'development' ? error.message : undefined,
      },
      { status: 500 }
    )
  }
}

