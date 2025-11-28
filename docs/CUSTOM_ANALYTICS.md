# 📊 Custom Analytics - Sistema de Rastreamento de Eventos

## 📋 Visão Geral

Sistema unificado de analytics que permite rastrear eventos em múltiplos serviços simultaneamente:

- ✅ **Google Analytics** (gtag)
- ✅ **Facebook Pixel** (fbq)
- ✅ **Console logging** (desenvolvimento)
- ✅ **Extensível** para outros serviços

## 🚀 Configuração

### 1. Google Analytics

1. Acesse [Google Analytics](https://analytics.google.com/)
2. Crie uma propriedade (ou use uma existente)
3. Obtenha o **Measurement ID** (formato: `G-XXXXXXXXXX`)
4. Adicione no `.env.local`:

```env
NEXT_PUBLIC_GA_MEASUREMENT_ID=G-XXXXXXXXXX
```

### 2. Facebook Pixel

1. Acesse [Facebook Business Manager](https://business.facebook.com/)
2. Vá em **Events Manager** > **Data Sources** > **Pixels**
3. Crie um novo Pixel ou use um existente
4. Obtenha o **Pixel ID** (número)
5. Adicione no `.env.local`:

```env
NEXT_PUBLIC_FB_PIXEL_ID=1234567890123456
```

### 3. Scripts Carregados Automaticamente

Os scripts do Google Analytics e Facebook Pixel são carregados automaticamente pelo componente `AnalyticsScripts` no layout principal.

## 📖 Uso Básico

### Importar a função

```typescript
import { trackEvent } from '@/lib/analytics'
```

### Rastrear um evento simples

```typescript
trackEvent('service_viewed', {
  service: 'automacao-ia',
  source: 'homepage',
  category: 'services'
})
```

### Rastrear visualização de página

```typescript
import { trackPageView } from '@/lib/analytics'

trackPageView('/servicos/automacao-ia', 'Automação com IA')
```

### Rastrear conversão

```typescript
import { trackConversion } from '@/lib/analytics'

// Formulário enviado
trackConversion('form_submitted', 100, 'AOA')

// Compra realizada
trackConversion('purchase', 50000, 'AOA')
```

### Rastrear clique em CTA

```typescript
import { trackCTAClick } from '@/lib/analytics'

trackCTAClick('contact_form', 'header')
```

### Rastrear interação com chatbot

```typescript
import { trackChatbotInteraction } from '@/lib/analytics'

// Chatbot aberto
trackChatbotInteraction('opened')

// Mensagem enviada
trackChatbotInteraction('message_sent', {
  message_length: 50,
  response_time: 1200
})

// Chatbot fechado
trackChatbotInteraction('closed', {
  session_duration: 300000
})
```

## 🎣 Usando o Hook React

Para facilitar o uso em componentes React:

```typescript
'use client'

import { useAnalytics } from '@/hooks/useAnalytics'

export default function MyComponent() {
  const { trackEvent, trackCTAClick, trackConversion } = useAnalytics()

  const handleButtonClick = () => {
    trackCTAClick('contact_button', 'hero')
    // ... sua lógica
  }

  const handleFormSubmit = () => {
    trackConversion('contact_form_submitted', 100, 'AOA')
    // ... sua lógica
  }

  const handleServiceView = (serviceName: string) => {
    trackEvent('service_viewed', {
      service: serviceName,
      source: 'homepage'
    })
  }

  return (
    <button onClick={handleButtonClick}>
      Entre em Contato
    </button>
  )
}
```

### Rastreamento Automático de Páginas

O hook `useAnalytics` rastreia automaticamente mudanças de página usando `usePathname` do Next.js. Não é necessário chamar `trackPageView` manualmente quando usar o hook.

## 📝 Exemplos Práticos

### Exemplo 1: Rastrear visualização de serviço

```typescript
// app/servicos/automacao-ia/page.tsx
'use client'

import { useEffect } from 'react'
import { trackEvent } from '@/lib/analytics'

export default function AutomacaoIAPage() {
  useEffect(() => {
    trackEvent('service_viewed', {
      service: 'automacao-ia',
      page: '/servicos/automacao-ia',
      timestamp: new Date().toISOString()
    })
  }, [])

  return <div>...</div>
}
```

### Exemplo 2: Rastrear envio de formulário

```typescript
// components/ContactForm.tsx
'use client'

import { trackConversion, trackEvent } from '@/lib/analytics'

export default function ContactForm() {
  const handleSubmit = async (data: FormData) => {
    try {
      // Enviar formulário
      await submitForm(data)
      
      // Rastrear conversão
      trackConversion('contact_form_submitted', 100, 'AOA')
      
      // Rastrear evento adicional
      trackEvent('form_submitted', {
        form_type: 'contact',
        source: 'contact_page'
      })
    } catch (error) {
      trackEvent('form_error', {
        form_type: 'contact',
        error: error.message
      })
    }
  }

  return <form onSubmit={handleSubmit}>...</form>
}
```

### Exemplo 3: Rastrear interações com chatbot

```typescript
// components/ChatBot.tsx
'use client'

import { trackChatbotInteraction } from '@/lib/analytics'
import { useEffect } from 'react'

export default function ChatBot() {
  useEffect(() => {
    // Rastrear quando chatbot é montado (aberto)
    trackChatbotInteraction('opened')
  }, [])

  const handleMessageSent = (message: string) => {
    trackChatbotInteraction('message_sent', {
      message_length: message.length,
      timestamp: Date.now()
    })
  }

  const handleClose = () => {
    trackChatbotInteraction('closed', {
      session_duration: Date.now() - startTime
    })
  }

  return <div>...</div>
}
```

### Exemplo 4: Rastrear cliques em CTAs

```typescript
// components/FloatingCTA.tsx
'use client'

import { trackCTAClick } from '@/lib/analytics'

export default function FloatingCTA() {
  const handleClick = () => {
    trackCTAClick('floating_cta', 'floating')
    // Redirecionar ou abrir modal
  }

  return (
    <button onClick={handleClick}>
      Fale Conosco
    </button>
  )
}
```

## 🎯 Eventos Recomendados

### Eventos de Navegação
- `page_view` - Visualização de página
- `service_viewed` - Visualização de serviço
- `blog_post_viewed` - Visualização de post do blog

### Eventos de Interação
- `button_clicked` - Clique em botão
- `cta_click` - Clique em CTA
- `link_clicked` - Clique em link
- `video_played` - Vídeo reproduzido
- `form_started` - Formulário iniciado
- `form_submitted` - Formulário enviado

### Eventos de Conversão
- `conversion` - Conversão genérica
- `contact_form_submitted` - Formulário de contato enviado
- `quote_requested` - Solicitação de orçamento
- `demo_requested` - Solicitação de demonstração

### Eventos de Chatbot
- `chatbot_opened` - Chatbot aberto
- `chatbot_message_sent` - Mensagem enviada
- `chatbot_closed` - Chatbot fechado
- `chatbot_conversion` - Conversão via chatbot

## 🔧 Personalização

### Adicionar Novo Serviço de Analytics

Para adicionar suporte a outro serviço (ex: LinkedIn Insight Tag):

1. Adicione o tipo no `types/analytics.d.ts`:

```typescript
interface Window {
  // ... outros tipos
  _linkedin_partner_id?: string
  lint?: (...args: any[]) => void
}
```

2. Atualize `lib/analytics.ts`:

```typescript
export const trackEvent = (
  eventName: string,
  properties?: AnalyticsEventProperties
) => {
  // ... código existente

  // LinkedIn Insight Tag
  if (window.lint) {
    try {
      window.lint('track', { conversion_id: eventName, ...properties })
    } catch (error) {
      console.error('Erro ao enviar evento para LinkedIn:', error)
    }
  }
}
```

3. Adicione o script em `components/AnalyticsScripts.tsx`

## 🐛 Debugging

### Modo Desenvolvimento

Em desenvolvimento, todos os eventos são logados no console:

```
📊 Analytics Event: service_viewed { service: 'automacao-ia', source: 'homepage' }
📄 Page View: /servicos/automacao-ia Automação com IA
```

### Verificar se Scripts Estão Carregados

Abra o console do navegador e verifique:

```javascript
// Google Analytics
console.log(window.gtag) // Deve retornar uma função

// Facebook Pixel
console.log(window.fbq) // Deve retornar uma função
```

### Verificar Eventos no Google Analytics

1. Acesse [Google Analytics](https://analytics.google.com/)
2. Vá em **Reports** > **Realtime**
3. Veja eventos em tempo real

### Verificar Eventos no Facebook Pixel

1. Acesse [Facebook Events Manager](https://business.facebook.com/events_manager)
2. Selecione seu Pixel
3. Veja eventos em tempo real na aba **Test Events**

## ⚠️ Importante

- ✅ Use variáveis `NEXT_PUBLIC_*` apenas para IDs públicos (não sensíveis)
- ✅ Os scripts são carregados com `strategy="afterInteractive"` para não bloquear a renderização
- ✅ Em desenvolvimento, eventos são apenas logados no console
- ✅ Em produção, eventos são enviados para todos os serviços configurados
- ✅ Se um serviço não estiver configurado, o evento ainda será enviado para os outros

## 📚 Recursos Adicionais

- [Google Analytics Documentation](https://developers.google.com/analytics)
- [Facebook Pixel Documentation](https://developers.facebook.com/docs/facebook-pixel)
- [Next.js Script Component](https://nextjs.org/docs/app/api-reference/components/script)

