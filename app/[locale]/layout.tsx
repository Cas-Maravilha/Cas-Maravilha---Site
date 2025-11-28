import type { ReactNode } from 'react'
import { NextIntlClientProvider } from 'next-intl'
import { getMessages, getTranslations } from 'next-intl/server'
import { notFound } from 'next/navigation'
import { locales, isValidLocale } from '@/i18n'
import type { Metadata } from 'next'
import { Inter, Poppins } from 'next/font/google'
import { Analytics } from '@vercel/analytics/react'
import { SpeedInsights } from '@vercel/speed-insights/next'
import '../globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import FloatingCTA from '@/components/FloatingCTA'
import MotionProvider from '@/components/MotionProvider'
import { ErrorBoundary } from '@/components/ErrorBoundary'
import AnalyticsScripts from '@/components/AnalyticsScripts'
import ExchangeRatesInitializer from '@/components/ExchangeRatesInitializer'
import ChatBotClient from '@/components/ChatBotClient'
import StructuredData from '@/components/StructuredData'

// Fontes
const inter = Inter({ 
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-inter',
  display: 'swap',
})

const interBold = Inter({
  subsets: ['latin'],
  weight: ['700', '800'],
  variable: '--font-inter-bold',
  display: 'swap',
})

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['700'],
  variable: '--font-poppins',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://casmaravilha.com'),
  title: {
    default: 'CASMARAVILHA - Automação com IA em Angola',
    template: '%s | CASMARAVILHA',
  },
  description: 'Agência especializada em automação de processos com IA, criação de agentes de IA personalizados e soluções de marketing digital inteligente em Angola.',
  keywords: ['automação', 'IA', 'Angola', 'RPA', 'chatbot', 'marketing digital'],
  authors: [{ name: 'CASMARAVILHA' }],
  creator: 'CASMARAVILHA',
  publisher: 'CASMARAVILHA',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: 'website',
    locale: 'pt_AO',
    url: 'https://casmaravilha.com',
    siteName: 'CASMARAVILHA',
    title: 'CASMARAVILHA - Automação com IA em Angola',
    description: 'Transforme seus processos com automação e inteligência artificial',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'CASMARAVILHA',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'CASMARAVILHA - Automação com IA em Angola',
    description: 'Transforme seus processos com automação e inteligência artificial',
    images: ['/twitter-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  category: 'technology',
}

interface LocaleLayoutProps {
  children: ReactNode
  params: Promise<{ locale: string }>
}

export default async function LocaleLayout({
  children,
  params,
}: LocaleLayoutProps) {
  // No Next.js 15+, params é uma Promise e precisa ser aguardada
  const { locale } = await params
  
  // Validar locale
  if (!isValidLocale(locale)) {
    notFound()
  }

  // Carregar mensagens para o locale
  // No next-intl, getMessages() precisa receber o locale explicitamente
  let messages
  try {
    // Passar locale explicitamente para getMessages()
    messages = await getMessages({ locale })
  } catch (error: any) {
    // Se getMessages() falhar, usar fallback direto
    console.warn('getMessages() falhou, usando import direto:', error?.message || error)
    try {
      messages = (await import(`@/messages/${locale}.json`)).default
    } catch (importError) {
      console.error('Erro ao importar mensagens diretamente:', importError)
      // Fallback final: mensagens vazias
      messages = {}
    }
  }

  return (
    <html lang={locale} suppressHydrationWarning>
      <head>
        {/* Dados Estruturados (JSON-LD) para SEO - Organization, Service e FAQPage */}
        <StructuredData locale={locale} />
        <link rel="manifest" href="/manifest.json" />
        <link rel="icon" href="/favicon-32x32.png" sizes="32x32" />
        <link rel="icon" href="/favicon-16x16.png" sizes="16x16" />
        <link rel="apple-touch-icon" href="/icons/icon-192x192.png" />
        <meta name="theme-color" content="#0A2463" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="apple-mobile-web-app-title" content="CASMARAVILHA" />
        <AnalyticsScripts />
      </head>
      <body className={`${inter.variable} ${interBold.variable} ${poppins.variable} ${inter.className}`}>
        <NextIntlClientProvider locale={locale} messages={messages}>
          <ErrorBoundary>
            <MotionProvider>
              <a 
                href="#main-content" 
                className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-primary-600 focus:text-white focus:rounded-lg focus:shadow-lg"
                aria-label="Pular para o conteúdo principal"
              >
                Pular para o conteúdo principal
              </a>
              <ExchangeRatesInitializer />
              <Header />
              <main id="main-content" className="min-h-screen" role="main" aria-label="Conteúdo principal">
                {children}
              </main>
              <Footer />
              <FloatingCTA />
              <ChatBotClient />
            </MotionProvider>
          </ErrorBoundary>
        </NextIntlClientProvider>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  )
}

// Gerar rotas estáticas para todos os locales
export function generateStaticParams() {
  return locales.map((locale) => ({ locale }))
}

