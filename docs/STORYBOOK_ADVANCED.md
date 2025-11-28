# 🚀 Storybook Avançado - Testes e Acessibilidade

Guia completo sobre testes de interação e acessibilidade no Storybook.

## 📋 Índice

1. [Testes de Interação](#testes-de-interação)
2. [Testes de Acessibilidade](#testes-de-acessibilidade)
3. [Guias de Design Visual](#guias-de-design-visual)
4. [Boas Práticas](#boas-práticas)

## 🧪 Testes de Interação

### O que são?

Testes de interação permitem simular ações do usuário (cliques, digitação, etc.) e verificar se o componente responde corretamente.

### Exemplo Básico

```typescript
import { userEvent, within, expect } from '@storybook/test'

export const WithInteraction: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)

    // Preencher campo
    const input = canvas.getByLabelText('Nome')
    await userEvent.type(input, 'João Silva')

    // Clicar em botão
    const button = canvas.getByRole('button', { name: /enviar/i })
    await userEvent.click(button)

    // Verificar resultado
    await expect(canvas.getByText('Sucesso!')).toBeInTheDocument()
  },
}
```

### Componentes com Testes de Interação

#### MultiStepForm

Testa o fluxo completo de um formulário multi-step:

```typescript
play: async ({ canvasElement }) => {
  const canvas = within(canvasElement)

  // Preencher primeiro passo
  await userEvent.type(canvas.getByLabelText('Nome'), 'João')
  await userEvent.click(canvas.getByRole('button', { name: /próximo/i }))

  // Preencher segundo passo
  await userEvent.type(canvas.getByLabelText('Email'), 'joao@email.com')
  await userEvent.click(canvas.getByRole('button', { name: /enviar/i }))
}
```

#### Sandbox

Testa o processamento de texto:

```typescript
play: async ({ canvasElement }) => {
  const canvas = within(canvasElement)

  // Usar texto de exemplo
  await userEvent.click(canvas.getByRole('button', { name: /usar texto de exemplo/i }))

  // Processar
  await userEvent.click(canvas.getByRole('button', { name: /resumir/i }))

  // Aguardar resultados
  await expect(canvas.getByText('Resultados Processados')).toBeInTheDocument()
}
```

### Queries Disponíveis

- `getByRole`: Buscar por role (button, textbox, etc.)
- `getByLabelText`: Buscar por label
- `getByPlaceholderText`: Buscar por placeholder
- `getByText`: Buscar por texto
- `getByTestId`: Buscar por data-testid

### Ações do Usuário

- `userEvent.click()`: Clicar em elemento
- `userEvent.type()`: Digitar texto
- `userEvent.clear()`: Limpar campo
- `userEvent.selectOptions()`: Selecionar opção
- `userEvent.keyboard()`: Simular teclado

## ♿ Testes de Acessibilidade

### Addon Instalado

O projeto usa `@storybook/addon-a11y` para testar acessibilidade automaticamente.

### Como Funciona

1. Abra uma story no Storybook
2. Vá para a aba "Accessibility" no painel inferior
3. O addon verifica automaticamente:
   - Contraste de cores
   - ARIA labels
   - Estrutura semântica
   - Navegação por teclado
   - Leitores de tela

### Exemplo de Verificação

```typescript
export const Accessible: Story = {
  parameters: {
    a11y: {
      config: {
        rules: [
          {
            id: 'color-contrast',
            enabled: true,
          },
          {
            id: 'keyboard-navigation',
            enabled: true,
          },
        ],
      },
    },
  },
}
```

### Regras WCAG Verificadas

- **1.4.3 Contraste**: Texto deve ter contraste mínimo de 4.5:1
- **2.1.1 Teclado**: Todas as funcionalidades devem ser acessíveis via teclado
- **2.4.4 Propósito do Link**: Links devem ter propósito claro
- **3.2.4 Consistência**: Componentes similares devem funcionar de forma consistente
- **4.1.2 Nome, Função, Valor**: Elementos devem ter nome, função e valor programáticos

### Correções Comuns

#### Adicionar ARIA Labels

```tsx
// ❌ Ruim
<button onClick={handleClick}>Clique aqui</button>

// ✅ Bom
<button 
  onClick={handleClick}
  aria-label="Fechar modal de contato"
>
  <XIcon aria-hidden="true" />
</button>
```

#### Melhorar Contraste

```tsx
// ❌ Ruim - Contraste baixo
<div style={{ color: '#999', backgroundColor: '#fff' }}>Texto</div>

// ✅ Bom - Contraste adequado
<div style={{ color: '#374151', backgroundColor: '#fff' }}>Texto</div>
```

#### Navegação por Teclado

```tsx
// ✅ Suporte a teclado
<button
  onKeyDown={(e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      handleClick()
    }
  }}
>
  Ação
</button>
```

## 🎨 Guias de Design Visual

### Design Tokens

Localização: `Design System/Design Tokens`

Documenta todos os tokens de design:
- Cores e paletas
- Tipografia
- Espaçamento
- Breakpoints
- Sombras
- Bordas
- Animações

### Cores

Localização: `Design System/Cores`

Guia completo do sistema de cores:
- Paleta principal (Primary, Secondary, Tertiary, Accent)
- Escala de cinzas
- Uso semântico
- Acessibilidade (WCAG)
- Modo escuro

### Tipografia

Localização: `Design System/Tipografia`

Sistema de tipografia:
- Fontes (Poppins, Inter, JetBrains Mono)
- Tamanhos fluidos
- Hierarquia
- Line height e letter spacing
- Exemplos de uso

## 📝 Boas Práticas

### 1. Sempre Teste Interações

```typescript
export const Interactive: Story = {
  play: async ({ canvasElement }) => {
    // Teste sempre as interações principais
  },
}
```

### 2. Verifique Acessibilidade

Use o addon a11y em todas as stories:

```typescript
parameters: {
  a11y: {
    config: {
      rules: [{ id: 'color-contrast', enabled: true }],
    },
  },
}
```

### 3. Documente Estados

Crie stories para diferentes estados:

```typescript
export const Default: Story = { ... }
export const Loading: Story = { ... }
export const Error: Story = { ... }
export const Success: Story = { ... }
```

### 4. Use Decoradores

Para contexto adicional:

```typescript
decorators: [
  (Story) => (
    <div className="p-8 bg-gray-50">
      <Story />
    </div>
  ),
]
```

### 5. Mock Dependências

Para componentes que dependem de APIs ou stores:

```typescript
// Mock do analytics
jest.mock('@/lib/analytics', () => ({
  trackEvent: fn(),
}))
```

## 🔧 Troubleshooting

### Testes não executam

- Verifique se `@storybook/test` está instalado
- Confirme que a função `play` está definida
- Verifique erros no console

### Acessibilidade não aparece

- Confirme que `@storybook/addon-a11y` está instalado
- Verifique se está adicionado em `.storybook/main.ts`
- Recarregue o Storybook

### Erros de importação

- Use imports do `@storybook/test`:
  ```typescript
  import { userEvent, within, expect } from '@storybook/test'
  ```

## 📚 Recursos

- [Documentação Storybook Testing](https://storybook.js.org/docs/react/writing-tests/interaction-testing)
- [WCAG Guidelines](https://www.w3.org/WAI/WCAG21/quickref/)
- [Testing Library Queries](https://testing-library.com/docs/queries/about)

---

**Última atualização**: Testes de interação e acessibilidade configurados e funcionando.

