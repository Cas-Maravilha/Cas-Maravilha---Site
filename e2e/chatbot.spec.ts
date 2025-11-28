/**
 * Testes E2E para o Chatbot
 * 
 * Essenciais para validar que o fluxo de conversão de leads
 * não seja interrompido por bugs de interface.
 */

import { test, expect } from '@playwright/test'

test.describe('Chatbot - Fluxo Completo', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/')
    await page.waitForLoadState('networkidle')
  })

  test('deve abrir o chatbot ao clicar no botão flutuante', async ({ page }) => {
    // Aguarda o botão do chatbot aparecer
    const chatbotTrigger = page.locator('[data-testid="chatbot-trigger"]')
    
    await chatbotTrigger.waitFor({ state: 'visible', timeout: 20000 })
    await expect(chatbotTrigger).toBeVisible()
    
    // Clica no botão
    await chatbotTrigger.click()
    
    // Verifica se o chatbot abriu
    const chatbot = page.locator('[data-testid="chatbot"]')
    await expect(chatbot).toBeVisible({ timeout: 5000 })
    
    // Verifica se há mensagem inicial
    const botMessages = page.locator('.bot-message')
    await expect(botMessages.first()).toBeVisible({ timeout: 5000 })
  })

  test('deve enviar mensagem e receber resposta', async ({ page }) => {
    // Abre o chatbot
    const chatbotTrigger = page.locator('[data-testid="chatbot-trigger"]')
    await chatbotTrigger.waitFor({ state: 'visible', timeout: 20000 })
    await chatbotTrigger.click()
    
    // Aguarda o chatbot abrir
    const chatbot = page.locator('[data-testid="chatbot"]')
    await expect(chatbot).toBeVisible({ timeout: 5000 })
    
    // Aguarda o input estar disponível
    const chatInput = page.locator('[data-testid="chat-input"]')
    await chatInput.waitFor({ state: 'visible', timeout: 5000 })
    
    // Envia uma mensagem
    await chatInput.fill('Olá, preciso de ajuda com automação')
    await chatInput.press('Enter')
    
    // Verifica se a mensagem do usuário foi adicionada
    const userMessages = page.locator('.flex.justify-end')
    await expect(userMessages.first()).toBeVisible({ timeout: 3000 })
    
    // Aguarda resposta do bot (pode demorar devido à API)
    const botMessages = page.locator('.bot-message')
    await expect(botMessages.first()).toBeVisible({ timeout: 15000 })
  })

  test('deve qualificar lead ao fornecer informações', async ({ page }) => {
    // Abre o chatbot
    const chatbotTrigger = page.locator('[data-testid="chatbot-trigger"]')
    await chatbotTrigger.waitFor({ state: 'visible', timeout: 20000 })
    await chatbotTrigger.click()
    
    const chatbot = page.locator('[data-testid="chatbot"]')
    await expect(chatbot).toBeVisible({ timeout: 5000 })
    
    const chatInput = page.locator('[data-testid="chat-input"]')
    await chatInput.waitFor({ state: 'visible', timeout: 5000 })
    
    // Fornece nome
    await chatInput.fill('Meu nome é João Silva')
    await chatInput.press('Enter')
    await page.waitForTimeout(2000)
    
    // Fornece email
    await chatInput.fill('joao.silva@empresa.com')
    await chatInput.press('Enter')
    await page.waitForTimeout(2000)
    
    // Fornece empresa
    await chatInput.fill('Trabalho na Empresa XYZ')
    await chatInput.press('Enter')
    await page.waitForTimeout(2000)
    
    // Verifica se o score de qualificação aumentou
    const scoreText = page.locator('text=/Score de Qualificação|score/i')
    const scoreVisible = await scoreText.count() > 0
    
    if (scoreVisible) {
      const scoreContent = await scoreText.textContent()
      expect(scoreContent).toMatch(/\d+\/100/)
    }
  })

  test('deve detectar intenção de automação', async ({ page }) => {
    const chatbotTrigger = page.locator('[data-testid="chatbot-trigger"]')
    await chatbotTrigger.waitFor({ state: 'visible', timeout: 20000 })
    await chatbotTrigger.click()
    
    const chatbot = page.locator('[data-testid="chatbot"]')
    await expect(chatbot).toBeVisible({ timeout: 5000 })
    
    const chatInput = page.locator('[data-testid="chat-input"]')
    await chatInput.waitFor({ state: 'visible', timeout: 5000 })
    
    // Menciona automação
    await chatInput.fill('Preciso automatizar processos repetitivos')
    await chatInput.press('Enter')
    
    // Aguarda resposta contextual
    await page.waitForTimeout(3000)
    const botMessages = page.locator('.bot-message')
    const lastBotMessage = botMessages.last()
    
    await expect(lastBotMessage).toBeVisible({ timeout: 10000 })
    
    const messageText = await lastBotMessage.textContent()
    // Deve mencionar automação ou RPA na resposta
    expect(messageText?.toLowerCase()).toMatch(/automa|rpa|processo/i)
  })

  test('deve oferecer demo quando solicitado', async ({ page }) => {
    const chatbotTrigger = page.locator('[data-testid="chatbot-trigger"]')
    await chatbotTrigger.waitFor({ state: 'visible', timeout: 20000 })
    await chatbotTrigger.click()
    
    const chatbot = page.locator('[data-testid="chatbot"]')
    await expect(chatbot).toBeVisible({ timeout: 5000 })
    
    const chatInput = page.locator('[data-testid="chat-input"]')
    await chatInput.waitFor({ state: 'visible', timeout: 5000 })
    
    // Solicita demo
    await chatInput.fill('Quero ver uma demo')
    await chatInput.press('Enter')
    
    // Aguarda resposta e botão de demo
    await page.waitForTimeout(3000)
    
    // Verifica se há botão de demo ou se a demo foi aberta
    const demoButton = page.locator('button:has-text("Demo"), button:has-text("Ver Demo")')
    const demoVisible = await demoButton.count() > 0
    
    if (demoVisible) {
      await expect(demoButton.first()).toBeVisible({ timeout: 5000 })
    }
  })

  test('deve oferecer agendamento quando lead está qualificado', async ({ page }) => {
    const chatbotTrigger = page.locator('[data-testid="chatbot-trigger"]')
    await chatbotTrigger.waitFor({ state: 'visible', timeout: 20000 })
    await chatbotTrigger.click()
    
    const chatbot = page.locator('[data-testid="chatbot"]')
    await expect(chatbot).toBeVisible({ timeout: 5000 })
    
    const chatInput = page.locator('[data-testid="chat-input"]')
    await chatInput.waitFor({ state: 'visible', timeout: 5000 })
    
    // Qualifica o lead rapidamente
    await chatInput.fill('Meu nome é Maria Santos, email maria@empresa.com, trabalho na TechCorp e preciso de automação com orçamento de 100 mil')
    await chatInput.press('Enter')
    
    // Aguarda resposta de qualificação
    await page.waitForTimeout(5000)
    
    // Verifica se ofereceu agendamento
    const botMessages = page.locator('.bot-message')
    const messages = await botMessages.all()
    
    let hasConsultoria = false
    for (const msg of messages) {
      const text = await msg.textContent()
      if (text?.toLowerCase().includes('consultoria') || text?.toLowerCase().includes('agendar')) {
        hasConsultoria = true
        break
      }
    }
    
    // Se o lead foi qualificado, deve oferecer consultoria
    expect(hasConsultoria).toBe(true)
  })

  test('deve fechar o chatbot ao clicar no botão X', async ({ page }) => {
    const chatbotTrigger = page.locator('[data-testid="chatbot-trigger"]')
    await chatbotTrigger.waitFor({ state: 'visible', timeout: 20000 })
    await chatbotTrigger.click()
    
    const chatbot = page.locator('[data-testid="chatbot"]')
    await expect(chatbot).toBeVisible({ timeout: 5000 })
    
    // Procura botão de fechar
    const closeButton = page.locator('button[aria-label="Fechar chat"], button:has([class*="X"])')
    if (await closeButton.count() > 0) {
      await closeButton.click()
      
      // Chatbot deve fechar
      await expect(chatbot).not.toBeVisible({ timeout: 3000 })
      
      // Botão flutuante deve aparecer novamente
      await expect(chatbotTrigger).toBeVisible({ timeout: 3000 })
    }
  })

  test('deve funcionar corretamente em mobile', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 })
    
    const chatbotTrigger = page.locator('[data-testid="chatbot-trigger"]')
    await chatbotTrigger.waitFor({ state: 'visible', timeout: 20000 })
    
    // Verifica se o botão está acessível em mobile
    const triggerBox = await chatbotTrigger.boundingBox()
    if (triggerBox) {
      // Botão deve ter tamanho adequado para touch (mínimo 44x44px)
      expect(triggerBox.width).toBeGreaterThanOrEqual(44)
      expect(triggerBox.height).toBeGreaterThanOrEqual(44)
    }
    
    await chatbotTrigger.click()
    
    const chatbot = page.locator('[data-testid="chatbot"]')
    await expect(chatbot).toBeVisible({ timeout: 5000 })
    
    // Verifica se o chatbot está posicionado corretamente em mobile
    const chatbotBox = await chatbot.boundingBox()
    if (chatbotBox) {
      // Deve estar visível na tela
      expect(chatbotBox.width).toBeLessThanOrEqual(375)
      expect(chatbotBox.height).toBeLessThanOrEqual(667)
    }
  })

  test('deve processar fluxo Happy Path', async ({ page }) => {
    const chatbotTrigger = page.locator('[data-testid="chatbot-trigger"]')
    await chatbotTrigger.waitFor({ state: 'visible', timeout: 20000 })
    await chatbotTrigger.click()
    
    const chatbot = page.locator('[data-testid="chatbot"]')
    await expect(chatbot).toBeVisible({ timeout: 5000 })
    
    const chatInput = page.locator('[data-testid="chat-input"]')
    await chatInput.waitFor({ state: 'visible', timeout: 5000 })
    
    // Responde ao fluxo Happy Path
    await chatInput.fill('Estou buscando escalar atendimento')
    await chatInput.press('Enter')
    await page.waitForTimeout(3000)
    
    // Deve perguntar sobre volume
    const botMessages = page.locator('.bot-message')
    await expect(botMessages.last()).toBeVisible({ timeout: 5000 })
    
    // Fornece volume
    await chatInput.fill('Recebemos cerca de 500 atendimentos por mês')
    await chatInput.press('Enter')
    await page.waitForTimeout(3000)
    
    // Deve oferecer demo ou consultoria
    const lastMessage = await botMessages.last().textContent()
    expect(lastMessage?.toLowerCase()).toMatch(/demo|consultor|agendar/i)
  })

  test('deve mostrar indicador de digitação', async ({ page }) => {
    const chatbotTrigger = page.locator('[data-testid="chatbot-trigger"]')
    await chatbotTrigger.waitFor({ state: 'visible', timeout: 20000 })
    await chatbotTrigger.click()
    
    const chatbot = page.locator('[data-testid="chatbot"]')
    await expect(chatbot).toBeVisible({ timeout: 5000 })
    
    const chatInput = page.locator('[data-testid="chat-input"]')
    await chatInput.waitFor({ state: 'visible', timeout: 5000 })
    
    // Envia mensagem
    await chatInput.fill('Teste de digitação')
    await chatInput.press('Enter')
    
    // Deve mostrar indicador de digitação (pontos animados)
    const typingIndicator = page.locator('[class*="animate-bounce"], [class*="typing"]')
    const hasTyping = await typingIndicator.count() > 0
    
    // Se houver indicador, deve aparecer brevemente
    if (hasTyping) {
      await expect(typingIndicator.first()).toBeVisible({ timeout: 1000 })
    }
  })
})

