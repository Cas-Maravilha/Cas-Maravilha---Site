/**
 * Custom Analytics - Sistema unificado de rastreamento de eventos
 * 
 * Suporta:
 * - Google Analytics (gtag)
 * - Facebook Pixel (fbq)
 * - Console logging (desenvolvimento)
 * - Extensível para outros serviços
 */

export interface AnalyticsEventProperties {
  [key: string]: string | number | boolean | null | undefined
}

/**
 * Rastreia um evento em todos os serviços de analytics configurados
 * 
 * @param eventName - Nome do evento (ex: 'service_viewed', 'button_clicked')
 * @param properties - Propriedades adicionais do evento
 * 
 * @example
 * trackEvent('service_viewed', {
 *   service: 'automacao-ia',
 *   source: 'homepage',
 *   category: 'services'
 * })
 */
export const trackEvent = (
  eventName: string,
  properties?: AnalyticsEventProperties
) => {
  // Verificar se estamos no browser
  if (typeof window === 'undefined') {
    return
  }

  // Google Analytics (gtag)
  if (window.gtag) {
    try {
      window.gtag('event', eventName, properties || {})
    } catch (error) {
      console.error('Erro ao enviar evento para Google Analytics:', error)
    }
  }

  // Facebook Pixel (fbq)
  if (window.fbq) {
    try {
      window.fbq('track', eventName, properties || {})
    } catch (error) {
      console.error('Erro ao enviar evento para Facebook Pixel:', error)
    }
  }

  // Custom tracking - Console em desenvolvimento
  if (process.env.NODE_ENV === 'development') {
    console.log('📊 Analytics Event:', eventName, properties || {})
  }
}

/**
 * Rastreia uma visualização de página
 * 
 * @param pagePath - Caminho da página (ex: '/servicos/automacao-ia')
 * @param pageTitle - Título da página (opcional)
 */
export const trackPageView = (pagePath: string, pageTitle?: string) => {
  if (typeof window === 'undefined') {
    return
  }

  // Google Analytics
  if (window.gtag) {
    try {
      window.gtag('config', process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || '', {
        page_path: pagePath,
        page_title: pageTitle,
      })
    } catch (error) {
      console.error('Erro ao rastrear page view no GA:', error)
    }
  }

  // Facebook Pixel
  if (window.fbq) {
    try {
      window.fbq('track', 'PageView')
    } catch (error) {
      console.error('Erro ao rastrear page view no FB Pixel:', error)
    }
  }

  // Custom tracking
  if (process.env.NODE_ENV === 'development') {
    console.log('📄 Page View:', pagePath, pageTitle || '')
  }
}

/**
 * Rastreia uma conversão (ex: formulário enviado, compra, etc.)
 * 
 * @param conversionName - Nome da conversão
 * @param value - Valor da conversão (opcional)
 * @param currency - Moeda (padrão: 'AOA')
 */
export const trackConversion = (
  conversionName: string,
  value?: number,
  currency: string = 'AOA'
) => {
  trackEvent('conversion', {
    conversion_name: conversionName,
    value,
    currency,
  })
}

/**
 * Rastreia um clique em CTA (Call to Action)
 * 
 * @param ctaName - Nome do CTA
 * @param location - Localização do CTA (ex: 'header', 'hero', 'footer')
 */
export const trackCTAClick = (ctaName: string, location?: string) => {
  trackEvent('cta_click', {
    cta_name: ctaName,
    location: location || 'unknown',
  })
}

/**
 * Rastreia uma interação com o chatbot
 * 
 * @param action - Ação realizada (ex: 'opened', 'message_sent', 'closed')
 * @param properties - Propriedades adicionais
 */
export const trackChatbotInteraction = (
  action: string,
  properties?: AnalyticsEventProperties
) => {
  trackEvent('chatbot_interaction', {
    action,
    ...properties,
  })
}

