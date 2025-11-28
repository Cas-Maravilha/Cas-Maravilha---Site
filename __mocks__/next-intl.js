/**
 * Mock para next-intl (client-side)
 * Usado em testes de componentes
 */

module.exports = {
  useTranslations: jest.fn((namespace) => {
    const mockT = (key) => {
      if (namespace) {
        return `${namespace}.${key}`
      }
      return key
    }
    return mockT
  }),
  useLocale: jest.fn(() => 'pt'),
  useFormatter: jest.fn(() => ({
    dateTime: jest.fn((date) => String(date)),
    number: jest.fn((num) => String(num)),
    relativeTime: jest.fn((date) => String(date)),
  })),
  NextIntlClientProvider: ({ children }) => children,
}

