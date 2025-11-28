'use client'

import { useEffect, useRef } from 'react'
import { usePathname } from 'next/navigation'

/**
 * Hook que detecta quando o usuário está em uma página de serviços por X segundos
 * e dispara um callback para iniciar conversa proativa
 */
export function useServicePageTrigger(
  onTrigger: () => void,
  delaySeconds: number = 10
) {
  const pathname = usePathname()
  const timerRef = useRef<NodeJS.Timeout | null>(null)
  const hasTriggeredRef = useRef(false)

  useEffect(() => {
    // Reset quando mudar de página
    hasTriggeredRef.current = false
    
    // Verificar se está em uma página de serviços
    const isServicePage = pathname?.startsWith('/servicos')
    
    if (!isServicePage) {
      // Limpar timer se não estiver em página de serviços
      if (timerRef.current) {
        clearTimeout(timerRef.current)
        timerRef.current = null
      }
      return
    }

    // Iniciar timer de 10 segundos
    timerRef.current = setTimeout(() => {
      if (!hasTriggeredRef.current) {
        hasTriggeredRef.current = true
        onTrigger()
      }
    }, delaySeconds * 1000)

    // Cleanup
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current)
        timerRef.current = null
      }
    }
  }, [pathname, onTrigger, delaySeconds])
}

