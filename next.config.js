let withSentryConfig;
try {
  withSentryConfig = require('@sentry/nextjs').withSentryConfig;
} catch (e) {
  // Se @sentry/nextjs não estiver instalado, usa uma função identidade
  withSentryConfig = (config) => config;
}

const withBundleAnalyzer = require('@next/bundle-analyzer')({
  enabled: process.env.ANALYZE === 'true',
})

let createNextIntlPlugin
let withNextIntl

try {
  // Tentar carregar o plugin do next-intl
  createNextIntlPlugin = require('next-intl/plugin')
  
  // Verificar se o arquivo i18n.ts existe
  const path = require('path')
  const fs = require('fs')
  
  // Tentar diferentes caminhos
  const possiblePaths = [
    path.resolve(process.cwd(), 'i18n.ts'),
    path.resolve(__dirname, 'i18n.ts'),
    './i18n.ts',
    'i18n.ts'
  ]
  
  let i18nPath = null
  for (const testPath of possiblePaths) {
    if (fs.existsSync(testPath)) {
      i18nPath = testPath
      break
    }
  }
  
  if (!i18nPath) {
    throw new Error(`Arquivo i18n.ts não encontrado. Tentou: ${possiblePaths.join(', ')}`)
  }
  
  // Usar caminho relativo (o Next.js resolve a partir da raiz do projeto)
  // O plugin do next-intl espera um caminho relativo à raiz do projeto
  withNextIntl = createNextIntlPlugin('./i18n.ts')
  
  console.log('✅ next-intl plugin carregado com sucesso')
} catch (e) {
  // Se next-intl não estiver instalado ou houver erro, usa uma função identidade
  console.warn('⚠️  next-intl/plugin não pôde ser carregado:', e.message)
  console.warn('⚠️  Continuando sem internacionalização...')
  withNextIntl = (config) => config
}

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Garantir que estamos usando apenas App Router
  experimental: {
    // Desabilitar Pages Router se necessário
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
      {
        protocol: 'https',
        hostname: 'via.placeholder.com',
      },
    ],
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    minimumCacheTTL: 60,
    dangerouslyAllowSVG: true,
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
  },
  // Configuração do webpack para evitar conflitos
  webpack: (config, { isServer }) => {
    // Garantir que não há conflitos com Pages Router
    if (!isServer) {
      config.resolve.fallback = {
        ...config.resolve.fallback,
        fs: false,
      }
    }
    return config
  },
}

const sentryWebpackPluginOptions = {
  // For all available options, see:
  // https://github.com/getsentry/sentry-webpack-plugin#options

  // Suppresses source map uploading logs during build
  silent: true,
  org: process.env.SENTRY_ORG,
  project: process.env.SENTRY_PROJECT,
}

module.exports = withSentryConfig(
  withBundleAnalyzer(
    withNextIntl(nextConfig)
  ),
  sentryWebpackPluginOptions
)

