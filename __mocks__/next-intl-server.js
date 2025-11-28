/**
 * Mock para next-intl/server
 * Usado apenas em testes
 */

module.exports = {
  getLocale: jest.fn(() => Promise.resolve('pt')),
}

