// Sentry é opcional - apenas inicializa se estiver instalado
try {
  const Sentry = require('@sentry/nextjs');
  Sentry.init({
    dsn: process.env.NEXT_PUBLIC_SENTRY_DSN,
    tracesSampleRate: 0.1,
    environment: process.env.NODE_ENV,
    integrations: [
      new Sentry.BrowserTracing(),
      new Sentry.Replay(),
    ],
  });
} catch (e) {
  // Sentry não está instalado, ignorar
  console.log('Sentry não está instalado, ignorando configuração');
}

