'use client'

import { useState } from 'react'
import { ErrorBoundary } from '@/components/ErrorBoundary'
import ErrorFallback from '@/components/ErrorFallback'

// Componente que lança erro propositalmente
function BuggyComponent({ shouldThrow }: { shouldThrow: boolean }) {
  if (shouldThrow) {
    throw new Error('Erro de teste do Error Boundary! 🐛')
  }
  return (
    <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
      <p className="text-green-800">✅ Componente funcionando normalmente!</p>
    </div>
  )
}

export default function TestErrorPage() {
  const [shouldThrow, setShouldThrow] = useState(false)

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            Teste de Error Boundary
          </h1>
          <p className="text-gray-600 mb-6">
            Esta página demonstra o funcionamento do Error Boundary. 
            Clique no botão abaixo para simular um erro.
          </p>

          <div className="mb-6">
            <button
              onClick={() => setShouldThrow(!shouldThrow)}
              className="px-6 py-3 bg-primary-600 text-white rounded-lg font-semibold hover:bg-primary-700 transition-colors touch-target"
            >
              {shouldThrow ? '✅ Restaurar Componente' : '🐛 Lançar Erro'}
            </button>
          </div>

          <div className="border-2 border-dashed border-gray-300 rounded-lg p-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">
              Componente Protegido:
            </h2>
            
            <ErrorBoundary
              fallback={(error, resetError) => (
                <ErrorFallback
                  error={error}
                  resetError={() => {
                    resetError()
                    setShouldThrow(false)
                  }}
                />
              )}
            >
              <BuggyComponent shouldThrow={shouldThrow} />
            </ErrorBoundary>
          </div>
        </div>

        <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-blue-900 mb-2">
            ℹ️ Informações
          </h3>
          <ul className="list-disc list-inside text-blue-800 space-y-2">
            <li>O Error Boundary captura erros durante a renderização</li>
            <li>O fallback é exibido em vez de quebrar toda a aplicação</li>
            <li>Em desenvolvimento, detalhes do erro são exibidos</li>
            <li>Em produção, apenas uma mensagem amigável é mostrada</li>
          </ul>
        </div>
      </div>
    </div>
  )
}

