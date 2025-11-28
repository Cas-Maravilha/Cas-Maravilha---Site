import type { ReactNode } from 'react'

/**
 * Layout raiz - Next.js requer tags <html> e <body> no layout raiz
 * 
 * Com next-intl usando App Router, o layout raiz deve ter as tags HTML básicas,
 * e o layout de locale (app/[locale]/layout.tsx) também terá suas próprias tags HTML.
 * 
 * O Next.js pode avisar sobre tags duplicadas, mas isso é necessário
 * para o funcionamento correto do next-intl com App Router.
 */
export default function RootLayout({
  children,
}: {
  children: ReactNode
}) {
  return (
    <html lang="pt" suppressHydrationWarning>
      <body suppressHydrationWarning>
        {children}
      </body>
    </html>
  )
}

