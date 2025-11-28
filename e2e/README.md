# Testes E2E (End-to-End)

Este diretório contém os testes end-to-end usando Playwright.

## ⚠️ Nota Importante

Os testes E2E requerem que o servidor Next.js esteja rodando. O Playwright está configurado para iniciar o servidor automaticamente, mas se houver problemas de compilação, você pode:

1. **Iniciar o servidor manualmente primeiro:**
   ```bash
   npm run dev
   ```

2. **Em outro terminal, executar os testes:**
   ```bash
   npm run test:e2e
   ```

## Estrutura

Coloque seus arquivos de teste E2E aqui com a extensão `.spec.ts`.

## Exemplos

### Teste Básico de Navegação

```typescript
import { test, expect } from '@playwright/test'

test('deve navegar para a página de serviços', async ({ page }) => {
  await page.goto('/')
  await page.click('text=Serviços')
  await expect(page).toHaveURL('/servicos')
})
```

### Teste de Formulário

```typescript
import { test, expect } from '@playwright/test'

test('deve enviar formulário de contato', async ({ page }) => {
  await page.goto('/contato')
  await page.fill('input[name="nome"]', 'João Silva')
  await page.fill('input[name="email"]', 'joao@example.com')
  await page.click('button[type="submit"]')
  await expect(page.locator('.success-message')).toBeVisible()
})
```

## Executar Testes E2E

```bash
# Executar todos os testes E2E
npm run test:e2e

# Executar com interface gráfica
npm run test:e2e:ui

# Executar em modo debug
npm run test:e2e:debug
```

## Navegadores Suportados

Os testes são executados nos seguintes navegadores:
- Chromium (Desktop Chrome)
- Firefox
- WebKit (Safari)
- Mobile Chrome (Pixel 5)
- Mobile Safari (iPhone 12)

## Configuração

A configuração do Playwright está em `playwright.config.ts` na raiz do projeto.

## Troubleshooting

Se os testes falharem ao iniciar o servidor:

1. Verifique se todas as dependências estão instaladas: `npm install`
2. Tente iniciar o servidor manualmente: `npm run dev`
3. Verifique se há erros de compilação no console
4. Certifique-se de que a porta 3000 está livre
