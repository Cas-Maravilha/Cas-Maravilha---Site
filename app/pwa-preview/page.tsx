'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import { CheckCircle, XCircle, AlertCircle, Download, Smartphone } from 'lucide-react'

/**
 * Página de Preview e Teste do PWA
 * Acesse: /pwa-preview
 */
export default function PWAPreviewPage() {
  const [isInstallable, setIsInstallable] = useState(false)
  const [installPrompt, setInstallPrompt] = useState<any>(null)
  const [swStatus, setSwStatus] = useState<'checking' | 'registered' | 'error'>('checking')
  const [manifestStatus, setManifestStatus] = useState<'checking' | 'valid' | 'error'>('checking')

  const iconSizes = [72, 96, 128, 144, 152, 192, 384, 512]

  useEffect(() => {
    // Verificar Service Worker
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.getRegistration()
        .then((registration) => {
          if (registration) {
            setSwStatus('registered')
          } else {
            setSwStatus('error')
          }
        })
        .catch(() => setSwStatus('error'))
    }

    // Verificar Manifest
    fetch('/manifest.json')
      .then((res) => {
        if (res.ok) {
          setManifestStatus('valid')
        } else {
          setManifestStatus('error')
        }
      })
      .catch(() => setManifestStatus('error'))

    // Detectar evento de instalação
    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault()
      setInstallPrompt(e)
      setIsInstallable(true)
    }

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt)

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt)
    }
  }, [])

  const handleInstall = async () => {
    if (!installPrompt) return

    installPrompt.prompt()
    const { outcome } = await installPrompt.userChoice

    if (outcome === 'accepted') {
      setIsInstallable(false)
      setInstallPrompt(null)
      alert('PWA instalado com sucesso!')
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-primary-50 pt-20 pb-20">
      <div className="container-custom">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Preview e Teste do <span className="gradient-text">PWA</span>
          </h1>
          <p className="text-xl text-gray-600">
            Verifique ícones, manifest e funcionalidades do Progressive Web App
          </p>
        </div>

        {/* Status Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {/* Service Worker Status */}
          <div className="bg-white rounded-xl p-6 shadow-lg border-2 border-gray-100">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold">Service Worker</h3>
              {swStatus === 'registered' && <CheckCircle className="w-6 h-6 text-green-500" />}
              {swStatus === 'error' && <XCircle className="w-6 h-6 text-red-500" />}
              {swStatus === 'checking' && <AlertCircle className="w-6 h-6 text-yellow-500 animate-pulse" />}
            </div>
            <p className="text-gray-600 text-sm">
              {swStatus === 'registered' && '✅ Registrado e ativo'}
              {swStatus === 'error' && '❌ Não registrado'}
              {swStatus === 'checking' && '⏳ Verificando...'}
            </p>
          </div>

          {/* Manifest Status */}
          <div className="bg-white rounded-xl p-6 shadow-lg border-2 border-gray-100">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold">Manifest</h3>
              {manifestStatus === 'valid' && <CheckCircle className="w-6 h-6 text-green-500" />}
              {manifestStatus === 'error' && <XCircle className="w-6 h-6 text-red-500" />}
              {manifestStatus === 'checking' && <AlertCircle className="w-6 h-6 text-yellow-500 animate-pulse" />}
            </div>
            <p className="text-gray-600 text-sm">
              {manifestStatus === 'valid' && '✅ Válido e acessível'}
              {manifestStatus === 'error' && '❌ Erro ao carregar'}
              {manifestStatus === 'checking' && '⏳ Verificando...'}
            </p>
          </div>

          {/* Installable Status */}
          <div className="bg-white rounded-xl p-6 shadow-lg border-2 border-gray-100">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold">Instalável</h3>
              {isInstallable && <CheckCircle className="w-6 h-6 text-green-500" />}
              {!isInstallable && <AlertCircle className="w-6 h-6 text-gray-400" />}
            </div>
            <p className="text-gray-600 text-sm mb-4">
              {isInstallable ? '✅ Pronto para instalar' : '⏳ Aguardando critérios'}
            </p>
            {isInstallable && (
              <button
                onClick={handleInstall}
                className="w-full px-4 py-2 bg-gradient-to-r from-primary-600 to-secondary-500 text-white rounded-lg font-semibold hover:opacity-90 transition-opacity flex items-center justify-center space-x-2"
              >
                <Download className="w-5 h-5" />
                <span>Instalar PWA</span>
              </button>
            )}
          </div>
        </div>

        {/* Ícones Preview */}
        <div className="bg-white rounded-xl p-8 shadow-lg mb-12">
          <h2 className="text-2xl font-bold mb-6">Preview dos Ícones PWA</h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-4 lg:grid-cols-4 gap-6">
            {iconSizes.map((size) => (
              <div key={size} className="text-center">
                <div className="bg-gray-100 rounded-lg p-4 mb-2 flex items-center justify-center min-h-[120px]">
                  <Image
                    src={`/icons/icon-${size}x${size}.png`}
                    alt={`Ícone ${size}x${size}`}
                    width={size > 192 ? 96 : size}
                    height={size > 192 ? 96 : size}
                    className="object-contain"
                    priority={size <= 192} // Priorizar ícones menores (mais comuns)
                    quality={90}
                    placeholder="blur"
                    blurDataURL="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg=="
                    onError={(e) => {
                      const target = e.target as HTMLImageElement
                      target.style.display = 'none'
                      target.parentElement!.innerHTML = `<div class="text-red-500 text-sm">Erro</div>`
                    }}
                  />
                </div>
                <p className="text-sm font-semibold text-gray-700">{size}x{size}</p>
                <p className="text-xs text-gray-500">
                  {size <= 96 && 'Baixa densidade'}
                  {size > 96 && size <= 192 && 'Média/Alta densidade'}
                  {size > 192 && 'Extra alta densidade'}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Instruções de Teste */}
        <div className="bg-gradient-to-br from-primary-50 to-secondary-50 rounded-xl p-8 shadow-lg border-2 border-primary-200">
          <h2 className="text-2xl font-bold mb-6 flex items-center space-x-2">
            <Smartphone className="w-6 h-6" />
            <span>Como Testar em Dispositivo Real</span>
          </h2>
          
          <div className="space-y-4">
            <div className="bg-white rounded-lg p-4">
              <h3 className="font-bold mb-2">1. Descobrir IP do Computador</h3>
              <code className="block bg-gray-100 p-2 rounded text-sm">
                Windows: ipconfig<br />
                Mac/Linux: ifconfig
              </code>
            </div>

            <div className="bg-white rounded-lg p-4">
              <h3 className="font-bold mb-2">2. Acessar no Dispositivo</h3>
              <p className="text-sm text-gray-600 mb-2">
                No dispositivo móvel (mesma Wi-Fi), acesse:
              </p>
              <code className="block bg-gray-100 p-2 rounded text-sm">
                http://SEU_IP:3000
              </code>
            </div>

            <div className="bg-white rounded-lg p-4">
              <h3 className="font-bold mb-2">3. Instalar PWA</h3>
              <ul className="text-sm text-gray-600 space-y-1 list-disc list-inside">
                <li><strong>Android:</strong> Menu → "Adicionar à tela inicial"</li>
                <li><strong>iOS:</strong> Compartilhar → "Adicionar à Tela de Início"</li>
              </ul>
            </div>

            <div className="bg-white rounded-lg p-4">
              <h3 className="font-bold mb-2">4. Verificar Instalação</h3>
              <ul className="text-sm text-gray-600 space-y-1 list-disc list-inside">
                <li>Ícone aparece na tela inicial</li>
                <li>Abre em modo standalone (sem barra do navegador)</li>
                <li>Funciona offline (após primeiro acesso)</li>
              </ul>
            </div>
          </div>

          <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
            <p className="text-sm text-yellow-800">
              <strong>💡 Dica:</strong> Para testar de qualquer lugar, use ngrok:
              <code className="block bg-yellow-100 p-2 rounded mt-2 text-xs">
                npm install -g ngrok && ngrok http 3000
              </code>
            </p>
          </div>
        </div>

        {/* Links Úteis */}
        <div className="mt-12 text-center">
          <h3 className="text-xl font-bold mb-4">Documentação</h3>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="/docs/PWA_TESTING_GUIDE.md"
              target="_blank"
              className="px-6 py-3 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow font-semibold text-gray-700"
            >
              Guia Completo de Testes
            </a>
            <a
              href="/docs/PWA_SETUP_COMPLETE.md"
              target="_blank"
              className="px-6 py-3 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow font-semibold text-gray-700"
            >
              Setup Completo
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}

