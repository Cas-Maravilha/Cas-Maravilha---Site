/**
 * Exemplo de teste E2E (End-to-End)
 * 
 * Este é um arquivo de exemplo para demonstrar como escrever testes E2E com Playwright.
 * Você pode deletar este arquivo quando começar a escrever seus próprios testes.
 */

import { test, expect } from '@playwright/test'

test('exemplo de teste E2E', async ({ page }) => {
  // Navega para a página inicial
  await page.goto('/')

  // Verifica se a página carregou corretamente
  await expect(page).toHaveTitle(/CASMARAVILHA/i)
})

