'use client'

import { useCallback } from 'react'
import { usePathname } from 'next/navigation'
import { useEffect } from 'react'
import {
  trackEvent,
  trackPageView,
  trackConversion,
  trackCTAClick,
  trackChatbotInteraction,
  type AnalyticsEventProperties,
} from '@/lib/analytics'

/**
 * Hook React para facilitar o uso de analytics
 * 
 * @example
 * const { trackEvent, trackCTAClick } = useAnalytics()
 * 
 * // Rastrear evento
 * trackEvent('button_clicked', { button_name: 'contact' })
 * 
 * // Rastrear CTA
 * trackCTAClick('contact_form', 'header')
 */
export function useAnalytics() {
  const pathname = usePathname()

  // Rastrear mudanças de página automaticamente
  useEffect(() => {
    if (pathname) {
      trackPageView(pathname)
    }
  }, [pathname])

  // Wrapper para trackEvent com memoização
  const track = useCallback(
    (eventName: string, properties?: AnalyticsEventProperties) => {
      trackEvent(eventName, properties)
    },
    []
  )

  // Wrapper para trackConversion
  const trackConv = useCallback(
    (conversionName: string, value?: number, currency?: string) => {
      trackConversion(conversionName, value, currency)
    },
    []
  )

  // Wrapper para trackCTAClick
  const trackCTA = useCallback((ctaName: string, location?: string) => {
    trackCTAClick(ctaName, location)
  }, [])

  // Wrapper para trackChatbotInteraction
  const trackChatbot = useCallback(
    (action: string, properties?: AnalyticsEventProperties) => {
      trackChatbotInteraction(action, properties)
    },
    []
  )

  return {
    trackEvent: track,
    trackPageView,
    trackConversion: trackConv,
    trackCTAClick: trackCTA,
    trackChatbotInteraction: trackChatbot,
  }
}

