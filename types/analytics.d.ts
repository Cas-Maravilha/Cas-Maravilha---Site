/**
 * TypeScript definitions para Google Analytics (gtag) e Facebook Pixel (fbq)
 */

interface Window {
  // Google Analytics
  gtag?: (
    command: 'config' | 'event' | 'set' | 'js',
    targetId: string | Date,
    config?: Record<string, any>
  ) => void

  // Facebook Pixel
  fbq?: (
    command: 'track' | 'trackCustom' | 'init' | 'PageView',
    eventName?: string,
    properties?: Record<string, any>
  ) => void

  // DataLayer para Google Tag Manager (opcional)
  dataLayer?: any[]
}

