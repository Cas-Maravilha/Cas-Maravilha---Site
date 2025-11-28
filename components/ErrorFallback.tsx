'use client'

import { AlertTriangle, RefreshCw } from 'lucide-react'

interface ErrorFallbackProps {
  error?: Error
  resetError?: () => void
}

/**
 * Componente de fallback simples para erros
 * Pode ser usado como fallback customizado no ErrorBoundary
 * 
 * @example
 * <ErrorBoundary fallback={<ErrorFallback />}>
 *   <ComponenteQuePodeFalhar />
 * </ErrorBoundary>
 */
export default function ErrorFallback({ 
  error, 
  resetError 
}: ErrorFallbackProps = {}) {
  const handleReset = () => {
    if (resetError) {
      resetError()
    } else {
      // Fallback: recarregar página se resetError não for fornecido
      window.location.reload()
    }
  }

  return (
    <div className="min-h-[400px] flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-lg shadow-lg p-6 text-center">
        <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <AlertTriangle className="w-8 h-8 text-red-600" />
        </div>
        
        <h2 className="text-xl font-bold text-gray-900 mb-2">
          Algo deu errado
        </h2>
        
        <p className="text-gray-600 mb-6">
          {error?.message || 'Ocorreu um erro inesperado. Por favor, tente novamente.'}
        </p>
        
        <button
          onClick={handleReset}
          className="px-6 py-2 bg-primary-600 text-white rounded-lg font-semibold hover:bg-primary-700 transition-colors flex items-center space-x-2 mx-auto touch-target"
          aria-label="Tentar novamente"
        >
          <RefreshCw className="w-4 h-4" />
          <span>Tentar Novamente</span>
        </button>
      </div>
    </div>
  )
}

