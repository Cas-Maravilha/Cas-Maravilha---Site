import { defineConfig, devices } from '@playwright/test'

/**
 * Leia a documentação do Playwright: https://playwright.dev/docs/test-configuration
 */
export default defineConfig({
  testDir: './e2e',
  /* Execute testes em arquivos em paralelo */
  fullyParallel: true,
  /* Falhe a build no CI se você deixar test.only no código */
  forbidOnly: !!process.env.CI,
  /* Retry em CI se você tiver falhas */
  retries: process.env.CI ? 2 : 0,
  /* Opt out of parallel tests on CI. */
  workers: process.env.CI ? 1 : undefined,
  /* Configuração do reporter */
  reporter: 'html',
  /* Opções compartilhadas para todos os projetos abaixo. */
  use: {
    /* URL base para usar em ações como `await page.goto('/')`. */
    // Tenta usar porta 3000, se não estiver disponível, usa 3001
    baseURL: process.env.PLAYWRIGHT_TEST_BASE_URL || 'http://localhost:3000',
    /* Coleta trace quando retentar o teste. Veja https://playwright.dev/docs/trace-viewer */
    trace: 'on-first-retry',
    /* Screenshot apenas em falhas */
    screenshot: 'only-on-failure',
  },

  /* Configure projetos para principais navegadores */
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },

    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },

    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
    },

    /* Teste em dispositivos móveis. */
    {
      name: 'Mobile Chrome',
      use: { ...devices['Pixel 5'] },
    },
    {
      name: 'Mobile Safari',
      use: { ...devices['iPhone 12'] },
    },
  ],

  /* Execute o servidor de desenvolvimento antes de iniciar os testes */
  // Comentado para usar servidor existente - descomente se precisar que o Playwright inicie o servidor
  // webServer: {
  //   command: 'npm run dev',
  //   url: 'http://localhost:3000',
  //   reuseExistingServer: true,
  //   timeout: 180 * 1000,
  //   stdout: 'pipe',
  //   stderr: 'pipe',
  // },
})

