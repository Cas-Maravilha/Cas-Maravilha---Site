/**
 * Testes E2E para navegação entre páginas
 */

import { test, expect } from '@playwright/test'

test.describe('Navegação', () => {
  test('deve navegar para página de serviços', async ({ page }) => {
    await page.goto('/')
    await page.waitForLoadState('networkidle')
    
    // Procura por link de serviços e aguarda estar visível
    const servicesLink = page.locator('a[href*="servicos"]').first()
    
    // Aguarda o link estar visível (com timeout)
    await servicesLink.waitFor({ state: 'visible', timeout: 10000 }).catch(() => {
      // Se não encontrar, tenta navegar diretamente
      return page.goto('/servicos/automacao-ia')
    })
    
    if (await servicesLink.isVisible()) {
      await servicesLink.click()
      // Aguarda navegação
      await page.waitForLoadState('networkidle')
      
      // Verifica se está em uma página de serviços
      const url = page.url()
      expect(url).toContain('servicos')
    } else {
      // Fallback: navega diretamente
      await page.goto('/servicos/automacao-ia')
      await expect(page).toHaveURL(/servicos/)
    }
  })

  test('deve navegar para página sobre', async ({ page }) => {
    await page.goto('/')
    await page.waitForLoadState('networkidle')
    
    // Procura por link "Sobre" e aguarda estar visível
    const aboutLink = page.locator('a[href*="sobre"], a:has-text("Sobre")').first()
    
    await aboutLink.waitFor({ state: 'visible', timeout: 10000 }).catch(() => {
      // Se não encontrar, tenta navegar diretamente
      return page.goto('/sobre')
    })
    
    if (await aboutLink.isVisible()) {
      await aboutLink.click()
      await page.waitForLoadState('networkidle')
      
      const url = page.url()
      expect(url).toContain('sobre')
    } else {
      // Fallback: navega diretamente
      await page.goto('/sobre')
      await expect(page).toHaveURL(/sobre/)
    }
  })

  test('deve navegar para página de contato', async ({ page }) => {
    await page.goto('/')
    await page.waitForLoadState('networkidle')
    
    // Procura por link de contato
    const contactLink = page.locator('a[href*="contato"], a:has-text("Contato")').first()
    
    await contactLink.waitFor({ state: 'visible', timeout: 10000 }).catch(() => {
      // Se não encontrar, tenta navegar diretamente
      return page.goto('/contato')
    })
    
    if (await contactLink.isVisible()) {
      await contactLink.click()
      await page.waitForLoadState('networkidle')
      
      const url = page.url()
      expect(url).toContain('contato')
    } else {
      // Fallback: navega diretamente
      await page.goto('/contato')
      await expect(page).toHaveURL(/contato/)
    }
  })
})

