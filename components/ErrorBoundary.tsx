'use client'

import React from 'react'
import { AlertTriangle, RefreshCw, Home, Mail } from 'lucide-react'
import { Link } from '@/lib/navigation'

interface ErrorBoundaryProps {
  children: React.ReactNode
  fallback?: React.ReactNode | ((error: Error, resetError: () => void) => React.ReactNode)
  onError?: (error: Error, errorInfo: React.ErrorInfo) => void
}

interface ErrorBoundaryState {
  hasError: boolean
  error: Error | null
  errorInfo: React.ErrorInfo | null
}

export class ErrorBoundary extends React.Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props)
    this.state = {
      hasError: false,
      error: null,
      errorInfo: null,
    }
  }

  static getDerivedStateFromError(error: Error): Partial<ErrorBoundaryState> {
    return {
      hasError: true,
      error,
    }
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    // Log do erro no console
    console.error('Error caught by boundary:', error, errorInfo)

    // Atualizar estado com informações do erro
    this.setState({
      error,
      errorInfo,
    })

    // Chamar callback personalizado se fornecido
    if (this.props.onError) {
      this.props.onError(error, errorInfo)
    }

    // Enviar para Sentry se disponível
    if (typeof window !== 'undefined') {
      try {
        // @ts-ignore - Sentry pode não estar tipado globalmente
        if (window.Sentry) {
          // @ts-ignore
          window.Sentry.captureException(error, { 
            contexts: { 
              react: {
                componentStack: errorInfo.componentStack,
              } 
            } 
          })
        }
      } catch (sentryError) {
        // Se houver erro ao enviar para Sentry, apenas logar
        console.error('Erro ao enviar para Sentry:', sentryError)
      }
    }
  }

  handleReset = () => {
    this.setState({
      hasError: false,
      error: null,
      errorInfo: null,
    })
  }

  render() {
    if (this.state.hasError) {
      // Se um fallback customizado foi fornecido, usar ele
      // Se for uma função, passar error e resetError
      if (this.props.fallback) {
        if (typeof this.props.fallback === 'function') {
          return this.props.fallback(this.state.error!, this.handleReset)
        }
        return this.props.fallback
      }

      // Fallback padrão
      return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100 px-4">
          <div className="max-w-2xl w-full bg-white rounded-2xl shadow-xl p-8 md:p-12">
            {/* Ícone de Erro */}
            <div className="flex justify-center mb-6">
              <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center">
                <AlertTriangle className="w-10 h-10 text-red-600" />
              </div>
            </div>

            {/* Título */}
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 text-center mb-4">
              Ops! Algo deu errado
            </h1>

            {/* Descrição */}
            <p className="text-gray-600 text-center mb-8">
              Encontramos um problema inesperado. Não se preocupe, nossa equipe foi notificada e está trabalhando para resolver isso.
            </p>

            {/* Detalhes do Erro (apenas em desenvolvimento) */}
            {process.env.NODE_ENV === 'development' && this.state.error && (
              <div className="mb-8 p-4 bg-red-50 border border-red-200 rounded-lg">
                <h3 className="text-sm font-semibold text-red-900 mb-2">Detalhes do Erro (Desenvolvimento):</h3>
                <p className="text-xs text-red-800 font-mono mb-2">
                  {this.state.error.toString()}
                </p>
                {this.state.errorInfo && (
                  <details className="mt-2">
                    <summary className="text-xs text-red-700 cursor-pointer hover:text-red-900">
                      Stack Trace
                    </summary>
                    <pre className="mt-2 text-xs text-red-800 overflow-auto max-h-40">
                      {this.state.errorInfo.componentStack}
                    </pre>
                  </details>
                )}
              </div>
            )}

            {/* Ações */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={this.handleReset}
                className="flex items-center justify-center space-x-2 px-6 py-3 bg-primary-600 text-white rounded-lg font-semibold hover:bg-primary-700 transition-colors shadow-lg hover:shadow-xl touch-target"
                aria-label="Tentar novamente"
              >
                <RefreshCw className="w-5 h-5" />
                <span>Tentar Novamente</span>
              </button>

              <Link
                href="/"
                className="flex items-center justify-center space-x-2 px-6 py-3 bg-white text-primary-600 border-2 border-primary-600 rounded-lg font-semibold hover:bg-primary-50 transition-colors touch-target"
                aria-label="Voltar para página inicial"
              >
                <Home className="w-5 h-5" />
                <span>Ir para Início</span>
              </Link>

              <Link
                href="/contato"
                className="flex items-center justify-center space-x-2 px-6 py-3 bg-gray-100 text-gray-700 rounded-lg font-semibold hover:bg-gray-200 transition-colors touch-target"
                aria-label="Entrar em contato"
              >
                <Mail className="w-5 h-5" />
                <span>Contato</span>
              </Link>
            </div>

            {/* Informações Adicionais */}
            <div className="mt-8 pt-8 border-t border-gray-200">
              <p className="text-sm text-gray-500 text-center">
                Se o problema persistir, entre em contato conosco através do{' '}
                <Link href="/contato" className="text-primary-600 hover:text-primary-700 underline">
                  formulário de contato
                </Link>
                {' '}ou envie um email para{' '}
                <a href="mailto:contato@casmaravilha.com" className="text-primary-600 hover:text-primary-700 underline">
                  contato@casmaravilha.com
                </a>
              </p>
            </div>
          </div>
        </div>
      )
    }

    return this.props.children
  }
}

