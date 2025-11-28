// Jest configuration for localeConfig tests
// We don't use next/jest here to avoid loading next.config.js which requires next-intl

module.exports = {
  preset: 'ts-jest',
  // Use jsdom for component tests, node for other tests
  testEnvironment: 'jsdom',
  setupFilesAfterEnv: ['<rootDir>/jest.setup.js'],
  moduleNameMapper: {
    '^@/(.*)$': '<rootDir>/$1',
    '^next-intl/server$': '<rootDir>/__mocks__/next-intl-server.js',
    '^next-intl$': '<rootDir>/__mocks__/next-intl.js',
    '^next-intl/navigation$': '<rootDir>/__mocks__/next-intl-navigation.js',
  },
  transformIgnorePatterns: [
    'node_modules/(?!(next-intl)/)',
  ],
  testMatch: [
    '**/__tests__/**/*.test.[jt]s?(x)',
    '!**/e2e/**',
    '!**/node_modules/**',
  ],
  testPathIgnorePatterns: [
    '/node_modules/',
    '/e2e/',
    '/.next/',
  ],
  collectCoverageFrom: [
    'lib/**/*.{js,jsx,ts,tsx}',
    'hooks/**/*.{js,jsx,ts,tsx}',
    '!**/*.d.ts',
    '!**/node_modules/**',
  ],
  transform: {
    '^.+\\.tsx?$': ['ts-jest', {
      tsconfig: {
        esModuleInterop: true,
        allowSyntheticDefaultImports: true,
      },
    }],
  },
  moduleFileExtensions: ['ts', 'tsx', 'js', 'jsx', 'json'],
}
