/**
 * Mock para next-intl/navigation
 * Usado em testes
 */

module.exports = {
  createNavigation: jest.fn((config) => ({
    Link: ({ children, href, ...props }) => {
      const MockLink = require('react').default.createElement('a', { href, ...props }, children)
      return MockLink
    },
    redirect: jest.fn(),
    usePathname: jest.fn(() => '/'),
    useRouter: jest.fn(() => ({
      push: jest.fn(),
      replace: jest.fn(),
      back: jest.fn(),
    })),
  })),
}

