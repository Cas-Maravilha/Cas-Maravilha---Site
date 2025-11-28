'use client'

import { useState, useEffect, useCallback } from 'react'
import { saveFormOffline, getPendingFormsCount, hasPendingForms } from '@/lib/offlineForms'

interface UseOfflineFormOptions {
  onOfflineSave?: (formId: string) => void
  onSyncSuccess?: () => void
  onSyncError?: (error: Error) => void
}

/**
 * Hook para gerenciar envio de formulários com suporte offline
 * 
 * @example
 * const { submitForm, isOnline, pendingCount } = useOfflineForm({
 *   onOfflineSave: (id) => console.log('Formulário salvo offline:', id),
 *   onSyncSuccess: () => console.log('Formulário sincronizado!'),
 * })
 * 
 * await submitForm('/api/contact', { name: 'João', email: 'joao@example.com' })
 */
export function useOfflineForm(options: UseOfflineFormOptions = {}) {
  const [isOnline, setIsOnline] = useState(true)
  const [pendingCount, setPendingCount] = useState(0)
  const [isSyncing, setIsSyncing] = useState(false)

  // Verificar status online/offline
  useEffect(() => {
    const updateOnlineStatus = () => {
      setIsOnline(navigator.onLine)
    }

    updateOnlineStatus()
    window.addEventListener('online', updateOnlineStatus)
    window.addEventListener('offline', updateOnlineStatus)

    return () => {
      window.removeEventListener('online', updateOnlineStatus)
      window.removeEventListener('offline', updateOnlineStatus)
    }
  }, [])

  // Atualizar contador de formulários pendentes
  useEffect(() => {
    const updateCount = async () => {
      try {
        const count = await getPendingFormsCount()
        setPendingCount(count)
      } catch (error) {
        console.error('Erro ao buscar contador:', error)
      }
    }

    updateCount()
    const interval = setInterval(updateCount, 5000) // Atualizar a cada 5 segundos

    return () => clearInterval(interval)
  }, [])

  // Escutar mensagens do service worker sobre sincronização
  useEffect(() => {
    if (typeof window === 'undefined' || !('serviceWorker' in navigator)) {
      return
    }

    const handleMessage = (event: MessageEvent) => {
      if (event.data?.type === 'FORM_SYNC_SUCCESS') {
        setPendingCount((prev) => Math.max(0, prev - 1))
        options.onSyncSuccess?.()
      }
    }

    navigator.serviceWorker.addEventListener('message', handleMessage)

    return () => {
      navigator.serviceWorker.removeEventListener('message', handleMessage)
    }
  }, [options])

  /**
   * Submete formulário - tenta online primeiro, salva offline se necessário
   */
  const submitForm = useCallback(
    async (
      url: string,
      data: Record<string, any>,
      method: string = 'POST',
      headers: Record<string, string> = {}
    ): Promise<{ success: boolean; offline?: boolean; formId?: string }> => {
      // Se online, tentar enviar diretamente
      if (isOnline) {
        try {
          const response = await fetch(url, {
            method,
            headers: {
              'Content-Type': 'application/json',
              ...headers,
            },
            body: JSON.stringify(data),
          })

          if (response.ok) {
            return { success: true }
          } else {
            throw new Error(`HTTP ${response.status}`)
          }
        } catch (error) {
          // Se falhar, salvar offline
          console.warn('Falha ao enviar formulário, salvando offline:', error)
        }
      }

      // Salvar offline
      try {
        const formId = await saveFormOffline(url, data, method, headers)
        setPendingCount((prev) => prev + 1)
        options.onOfflineSave?.(formId)

        // Registrar sync no service worker
        if ('serviceWorker' in navigator && 'sync' in window.ServiceWorkerRegistration.prototype) {
          try {
            const registration = await navigator.serviceWorker.ready
            // Background Sync API (experimental)
            if ('sync' in registration && typeof (registration as any).sync?.register === 'function') {
              await (registration as any).sync.register('sync-forms')
            }
          } catch (syncError) {
            console.warn('Erro ao registrar sync:', syncError)
          }
        }

        return { success: true, offline: true, formId }
      } catch (error) {
        console.error('Erro ao salvar formulário offline:', error)
        options.onSyncError?.(error as Error)
        return { success: false }
      }
    },
    [isOnline, options]
  )

  /**
   * Força sincronização manual de formulários pendentes
   */
  const syncPendingForms = useCallback(async () => {
    if (!isOnline) {
      return { success: false, error: 'Offline' }
    }

    setIsSyncing(true)
    try {
      if ('serviceWorker' in navigator) {
        const registration = await navigator.serviceWorker.ready
        if ('sync' in registration && typeof (registration as any).sync?.register === 'function') {
          await (registration as any).sync.register('sync-forms')
          return { success: true }
        }
      }
      return { success: false, error: 'Sync não suportado' }
    } catch (error) {
      console.error('Erro ao sincronizar:', error)
      options.onSyncError?.(error as Error)
      return { success: false, error }
    } finally {
      setIsSyncing(false)
    }
  }, [isOnline, options])

  return {
    submitForm,
    syncPendingForms,
    isOnline,
    pendingCount,
    isSyncing,
    hasPending: pendingCount > 0,
  }
}

