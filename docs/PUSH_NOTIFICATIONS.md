# 🔔 Push Notifications - Guia de Implementação

Este documento explica como configurar e usar Push Notifications no site CASMARAVILHA.

## 📋 Pré-requisitos

1. **VAPID Keys** - Chaves públicas e privadas para autenticação
2. **Servidor HTTPS** - Push notifications requerem HTTPS (exceto localhost)
3. **Service Worker registrado** - Já implementado em `public/sw.js`

## 🔑 Gerar VAPID Keys

### Opção 1: Usar web-push (Node.js)

```bash
npm install -g web-push
web-push generate-vapid-keys
```

### Opção 2: Usar biblioteca web-push

```javascript
const webpush = require('web-push');

const vapidKeys = webpush.generateVAPIDKeys();

console.log('Public Key:', vapidKeys.publicKey);
console.log('Private Key:', vapidKeys.privateKey);
```

### Opção 3: Online Generator

Visite: https://web-push-codelab.glitch.me/

## 📝 Configuração

### 1. Adicionar VAPID Public Key

Crie um arquivo `.env.local`:

```env
NEXT_PUBLIC_VAPID_PUBLIC_KEY=sua_chave_publica_aqui
```

### 2. Criar Endpoint de Subscription

Crie `app/api/push/subscribe/route.ts`:

```typescript
import { NextRequest, NextResponse } from 'next/server'
import webpush from 'web-push'

// Configurar VAPID keys
webpush.setVapidDetails(
  'mailto:contato@casmaravilha.com',
  process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY!,
  process.env.VAPID_PRIVATE_KEY! // Manter privado, não expor no cliente
)

export async function POST(request: NextRequest) {
  try {
    const subscription = await request.json()

    // Salvar subscription no banco de dados
    // TODO: Implementar persistência

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Erro ao registrar subscription:', error)
    return NextResponse.json(
      { error: 'Erro ao registrar subscription' },
      { status: 500 }
    )
  }
}
```

### 3. Criar Endpoint para Enviar Notificações

Crie `app/api/push/send/route.ts`:

```typescript
import { NextRequest, NextResponse } from 'next/server'
import webpush from 'web-push'

webpush.setVapidDetails(
  'mailto:contato@casmaravilha.com',
  process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY!,
  process.env.VAPID_PRIVATE_KEY!
)

export async function POST(request: NextRequest) {
  try {
    const { subscription, title, body, url } = await request.json()

    const payload = JSON.stringify({
      title: title || 'CASMARAVILHA',
      body: body || 'Você tem uma nova notificação',
      icon: '/icons/icon-192x192.png',
      badge: '/icons/icon-96x96.png',
      data: {
        url: url || '/',
      },
    })

    await webpush.sendNotification(subscription, payload)

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Erro ao enviar notificação:', error)
    return NextResponse.json(
      { error: 'Erro ao enviar notificação' },
      { status: 500 }
    )
  }
}
```

## 💻 Uso no Cliente

### Exemplo: Componente de Ativação

```typescript
'use client'

import { useState, useEffect } from 'react'
import { registerPushNotifications, isPushNotificationRegistered } from '@/lib/pushNotifications'

export default function PushNotificationButton() {
  const [isRegistered, setIsRegistered] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    checkRegistration()
  }, [])

  const checkRegistration = async () => {
    const registered = await isPushNotificationRegistered()
    setIsRegistered(registered)
  }

  const handleEnable = async () => {
    setIsLoading(true)
    try {
      const vapidPublicKey = process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY
      if (!vapidPublicKey) {
        alert('VAPID public key não configurada')
        return
      }

      const subscription = await registerPushNotifications(vapidPublicKey)

      if (subscription) {
        // Enviar subscription para o servidor
        await fetch('/api/push/subscribe', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(subscription),
        })

        setIsRegistered(true)
        alert('Notificações ativadas com sucesso!')
      }
    } catch (error) {
      console.error('Erro ao ativar notificações:', error)
      alert('Erro ao ativar notificações')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <button
      onClick={handleEnable}
      disabled={isRegistered || isLoading}
      className="px-4 py-2 bg-primary-600 text-white rounded-lg"
    >
      {isLoading
        ? 'Carregando...'
        : isRegistered
        ? 'Notificações Ativas'
        : 'Ativar Notificações'}
    </button>
  )
}
```

## 📤 Enviar Notificação

### Do Servidor (API Route)

```typescript
// app/api/notify/route.ts
import { NextRequest, NextResponse } from 'next/server'
import webpush from 'web-push'

webpush.setVapidDetails(
  'mailto:contato@casmaravilha.com',
  process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY!,
  process.env.VAPID_PRIVATE_KEY!
)

export async function POST(request: NextRequest) {
  // Buscar todas as subscriptions do banco de dados
  const subscriptions = await getSubscriptionsFromDB()

  const payload = JSON.stringify({
    title: 'Nova Mensagem',
    body: 'Você recebeu uma nova mensagem',
    icon: '/icons/icon-192x192.png',
    data: { url: '/mensagens' },
  })

  const promises = subscriptions.map((sub) =>
    webpush.sendNotification(sub, payload).catch((error) => {
      console.error('Erro ao enviar notificação:', error)
      // Remover subscription inválida
      if (error.statusCode === 410) {
        removeSubscriptionFromDB(sub)
      }
    })
  )

  await Promise.allSettled(promises)

  return NextResponse.json({ success: true })
}
```

### Do Cliente (Teste)

```typescript
import { showLocalNotification } from '@/lib/pushNotifications'

// Mostrar notificação local
await showLocalNotification('Título', {
  body: 'Corpo da notificação',
  data: { url: '/contato' },
})
```

## 🎯 Casos de Uso

### 1. Notificação quando Formulário é Sincronizado

Já implementado no service worker! Quando um formulário offline é sincronizado, uma notificação é enviada automaticamente.

### 2. Notificação de Nova Mensagem

```typescript
// No servidor, quando nova mensagem chegar
await sendPushNotification({
  title: 'Nova Mensagem',
  body: 'Você recebeu uma nova mensagem de contato',
  url: '/admin/mensagens',
})
```

### 3. Notificação de Atualização

```typescript
// Quando há nova versão do app
await sendPushNotification({
  title: 'Atualização Disponível',
  body: 'Uma nova versão do app está disponível',
  url: '/',
})
```

## 🔒 Segurança

1. **Nunca exponha a VAPID Private Key no cliente**
2. **Valide subscriptions no servidor**
3. **Implemente rate limiting para envio de notificações**
4. **Remova subscriptions inválidas automaticamente**

## 📱 Compatibilidade

- ✅ Chrome/Edge (Android e Desktop)
- ✅ Firefox (Android e Desktop)
- ✅ Safari (iOS 16.4+ e macOS)
- ❌ Safari iOS < 16.4 (não suporta)

## 🐛 Troubleshooting

### Notificações não aparecem

1. Verifique permissão no navegador
2. Verifique se Service Worker está ativo
3. Verifique se VAPID keys estão corretas
4. Verifique console para erros

### Subscription inválida

- Código 410: Subscription expirada, remover do banco
- Código 404: Subscription não encontrada, remover do banco
- Código 429: Rate limit, aguardar antes de tentar novamente

## 📚 Recursos

- [Web Push Protocol](https://datatracker.ietf.org/doc/html/rfc8030)
- [Push API MDN](https://developer.mozilla.org/en-US/docs/Web/API/Push_API)
- [web-push library](https://github.com/web-push-libs/web-push)

