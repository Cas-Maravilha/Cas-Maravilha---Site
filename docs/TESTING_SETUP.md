# 🧪 Configuração de Testes - Guia Completo

Este documento descreve a configuração completa do ambiente de testes do projeto CASMARAVILHA.

## 📦 Dependências Instaladas

### Testes Unitários
- `@testing-library/react` - Biblioteca para testar componentes React
- `@testing-library/jest-dom` - Matchers customizados do Jest para DOM
- `jest` - Framework de testes JavaScript
- `jest-environment-jsdom` - Ambiente DOM para Jest
- `@types/jest` - Tipos TypeScript para Jest

### Testes E2E
- `@playwright/test` - Framework para testes end-to-end

## 📁 Estrutura de Diretórios

```
├── __tests__/              # Testes unitários
│   ├── README.md          # Documentação dos testes unitários
│   ├── example.test.tsx   # Exemplo de teste unitário
│   └── ...                # Seus testes aqui
│
├── e2e/                   # Testes E2E (Playwright)
│   ├── README.md          # Documentação dos testes E2E
│   ├── example.spec.ts    # Exemplo de teste E2E
│   └── ...                # Seus testes E2E aqui
│
├── jest.config.js         # Configuração do Jest
├── jest.setup.js          # Setup global do Jest
└── playwright.config.ts   # Configuração do Playwright
```

## ⚙️ Arquivos de Configuração

### jest.config.js
Configuração do Jest otimizada para Next.js 14:
- Suporte a TypeScript
- Mapeamento de aliases (`@/*`)
- Configuração de cobertura de código
- Ambiente jsdom para testes de componentes React

### jest.setup.js
Setup global que inclui:
- Matchers customizados do `@testing-library/jest-dom`
- Mocks do Next.js router (`next/navigation`)
- Mocks de APIs do navegador (matchMedia, IntersectionObserver, ResizeObserver)
- Supressão de avisos do console durante testes

### playwright.config.ts
Configuração do Playwright com:
- Testes em múltiplos navegadores (Chrome, Firefox, Safari)
- Testes em dispositivos móveis (Pixel 5, iPhone 12)
- Servidor de desenvolvimento automático
- Screenshots e traces em falhas

## 🚀 Scripts Disponíveis

### Testes Unitários
```bash
# Executar todos os testes unitários
npm run test

# Executar em modo watch (re-executa ao salvar arquivos)
npm run test:watch

# Executar com relatório de cobertura
npm run test:coverage
```

### Testes E2E
```bash
# Executar todos os testes E2E
npm run test:e2e

# Executar com interface gráfica (UI Mode)
npm run test:e2e:ui

# Executar em modo debug
npm run test:e2e:debug
```

### Todos os Testes
```bash
# Executar testes unitários e E2E
npm run test:all
```

## 📝 Escrevendo Testes

### Teste Unitário de Componente

```tsx
// __tests__/components/Header.test.tsx
import { render, screen } from '@testing-library/react'
import { Header } from '@/components/Header'

describe('Header', () => {
  it('deve renderizar o logo', () => {
    render(<Header />)
    const logo = screen.getByAltText('Logo')
    expect(logo).toBeInTheDocument()
  })

  it('deve ter navegação funcional', () => {
    render(<Header />)
    const link = screen.getByRole('link', { name: /serviços/i })
    expect(link).toHaveAttribute('href', '/servicos')
  })
})
```

### Teste de Hook Customizado

```tsx
// __tests__/hooks/useAnalytics.test.ts
import { renderHook, act } from '@testing-library/react'
import { useAnalytics } from '@/hooks/useAnalytics'

describe('useAnalytics', () => {
  it('deve inicializar corretamente', () => {
    const { result } = renderHook(() => useAnalytics())
    expect(result.current).toBeDefined()
  })
})
```

### Teste E2E

```typescript
// e2e/homepage.spec.ts
import { test, expect } from '@playwright/test'

test('deve carregar a página inicial', async ({ page }) => {
  await page.goto('/')
  await expect(page).toHaveTitle(/CASMARAVILHA/i)
  
  // Verifica se elementos principais estão visíveis
  await expect(page.locator('h1')).toBeVisible()
  await expect(page.locator('nav')).toBeVisible()
})
```

## 🎯 Boas Práticas

### Testes Unitários
1. **Teste comportamento, não implementação**: Foque no que o componente faz, não em como faz
2. **Use queries semânticas**: Prefira `getByRole`, `getByLabelText` sobre `getByTestId`
3. **Isole os testes**: Cada teste deve ser independente
4. **Mock dependências externas**: APIs, serviços externos, etc.

### Testes E2E
1. **Teste fluxos críticos**: Foque em jornadas do usuário importantes
2. **Use seletores estáveis**: Evite seletores que mudam frequentemente
3. **Aguarde elementos**: Use `await expect()` para aguardar elementos aparecerem
4. **Mantenha testes rápidos**: Testes E2E são mais lentos, mantenha-os focados

## 📊 Cobertura de Código

O Jest está configurado para exigir 70% de cobertura em:
- Branches (ramificações)
- Functions (funções)
- Lines (linhas)
- Statements (declarações)

Para ver o relatório de cobertura:
```bash
npm run test:coverage
```

O relatório será gerado em `coverage/`.

## 🔧 Troubleshooting

### Erro: "Cannot find module"
- Verifique se os aliases do TypeScript estão corretos em `tsconfig.json`
- Certifique-se de que o caminho do módulo está correto

### Erro: "window is not defined"
- Use `jest-environment-jsdom` (já configurado)
- Verifique se `jest.setup.js` está sendo carregado

### Playwright não encontra o servidor
- Certifique-se de que a porta 3000 está livre
- Verifique se `npm run dev` funciona corretamente

## 📚 Recursos Adicionais

- [Jest Documentation](https://jestjs.io/docs/getting-started)
- [React Testing Library](https://testing-library.com/react)
- [Playwright Documentation](https://playwright.dev/docs/intro)
- [Next.js Testing](https://nextjs.org/docs/app/building-your-application/testing)

## ✅ Checklist de Implementação

- [x] Dependências instaladas
- [x] Arquivos de configuração criados
- [x] Scripts adicionados ao package.json
- [x] Estrutura de diretórios criada
- [x] Arquivos de exemplo criados
- [x] Documentação criada

## 🎉 Próximos Passos

1. Escreva testes para componentes críticos
2. Adicione testes E2E para fluxos principais
3. Configure CI/CD para executar testes automaticamente
4. Monitore a cobertura de código e aumente gradualmente

