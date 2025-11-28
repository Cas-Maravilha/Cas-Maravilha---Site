/**
 * Endpoint para enviar Push Notifications
 * POST /api/push/send
 * 
 * Requer web-push instalado: npm install web-push
 */

import { NextRequest, NextResponse } from 'next/server'
import { loadSubscriptions, updateLastUsed } from '@/lib/pushSubscriptions'

// Verificar se web-push está disponível
let webpush: any = null
try {
  webpush = require('web-push')
} catch (error) {
  console.warn('web-push não instalado. Instale com: npm install web-push')
}

export async function POST(request: NextRequest) {
  try {
    // Verificar se web-push está instalado
    if (!webpush) {
      return NextResponse.json(
        {
          error: 'web-push não está instalado',
          install: 'npm install web-push',
        },
        { status: 500 }
      )
    }

    // Verificar VAPID keys
    const vapidPublicKey = process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY
    const vapidPrivateKey = process.env.VAPID_PRIVATE_KEY

    if (!vapidPublicKey || !vapidPrivateKey) {
      return NextResponse.json(
        {
          error: 'VAPID keys não configuradas',
          setup: 'Execute: npm run generate-vapid-keys',
        },
        { status: 500 }
      )
    }

    // Configurar VAPID
    webpush.setVapidDetails(
      'mailto:contato@casmaravilha.com',
      vapidPublicKey,
      vapidPrivateKey
    )

    const body = await request.json()
    const {
      title = 'CASMARAVILHA',
      message = 'Você tem uma nova notificação',
      url = '/',
      icon = '/icons/icon-192x192.png',
      badge = '/icons/icon-96x96.png',
      targetEndpoint, // Opcional: enviar para subscription específica
    } = body

    // Preparar payload
    const payload = JSON.stringify({
      title,
      body: message,
      icon,
      badge,
      data: {
        url,
      },
    })

    let sent = 0
    let failed = 0
    const errors: string[] = []

    if (targetEndpoint) {
      // Enviar para subscription específica
      try {
        await webpush.sendNotification(
          {
            endpoint: targetEndpoint.endpoint,
            keys: targetEndpoint.keys,
          },
          payload
        )
        sent++
        await updateLastUsed(targetEndpoint.endpoint)
      } catch (error: any) {
        failed++
        errors.push(`Endpoint ${targetEndpoint.endpoint}: ${error.message}`)
        console.error('Erro ao enviar notificação:', error)

        // Remover subscription inválida
        if (error.statusCode === 410 || error.statusCode === 404) {
          const { removeSubscription } = await import('@/lib/pushSubscriptions')
          await removeSubscription(targetEndpoint.endpoint)
        }
      }
    } else {
      // Enviar para todas as subscriptions
      const subscriptions = await loadSubscriptions()

      const promises = subscriptions.map(async (subscription) => {
        try {
          await webpush.sendNotification(subscription, payload)
          sent++
          await updateLastUsed(subscription.endpoint)
        } catch (error: any) {
          failed++
          errors.push(`Endpoint ${subscription.endpoint}: ${error.message}`)
          console.error('Erro ao enviar notificação:', error)

          // Remover subscription inválida
          if (error.statusCode === 410 || error.statusCode === 404) {
            const { removeSubscription } = await import('@/lib/pushSubscriptions')
            await removeSubscription(subscription.endpoint)
          }
        }
      })

      await Promise.allSettled(promises)
    }

    return NextResponse.json({
      success: true,
      sent,
      failed,
      errors: errors.length > 0 ? errors : undefined,
      message: `Notificações enviadas: ${sent} sucesso, ${failed} falhas`,
    })
  } catch (error: any) {
    console.error('Erro ao enviar push notifications:', error)
    return NextResponse.json(
      {
        error: 'Erro ao enviar notificações',
        details: process.env.NODE_ENV === 'development' ? error.message : undefined,
      },
      { status: 500 }
    )
  }
}

// GET para testar endpoint
export async function GET() {
  const vapidPublicKey = process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY
  const hasWebPush = !!webpush

  return NextResponse.json({
    message: 'Endpoint de envio de push notifications',
    webPushInstalled: hasWebPush,
    vapidConfigured: !!vapidPublicKey,
    installCommand: !hasWebPush ? 'npm install web-push' : undefined,
    setupCommand: !vapidPublicKey ? 'npm run generate-vapid-keys' : undefined,
  })
}

