# 📚 Guia do Storybook

Este guia explica como usar o Storybook para visualizar, testar e documentar os componentes React do projeto.

## 🚀 Iniciando o Storybook

### Desenvolvimento
```bash
npm run storybook
```

O Storybook será aberto em `http://localhost:6006`

### Build de Produção
```bash
npm run build-storybook
```

Gera uma versão estática do Storybook na pasta `storybook-static/`

## 📁 Estrutura

```
.storybook/
  ├── main.ts          # Configuração principal
  └── preview.ts       # Configuração de preview e decoradores

components/
  ├── ComponentName.tsx
  └── ComponentName.stories.tsx  # Stories do componente
```

## 📝 Criando Stories

### Exemplo Básico

```typescript
import type { Meta, StoryObj } from '@storybook/react'
import ComponentName from './ComponentName'

const meta: Meta<typeof ComponentName> = {
  title: 'Components/ComponentName',
  component: ComponentName,
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: 'Descrição do componente',
      },
    },
  },
  tags: ['autodocs'],
}

export default meta
type Story = StoryObj<typeof ComponentName>

export const Default: Story = {
  args: {
    prop1: 'value1',
    prop2: 'value2',
  },
}
```

## 🎨 Componentes com Stories

### ✅ Componentes Documentados

1. **ROICalculator**
   - Default
   - WithDefaultValues
   - WithCustomLabels

2. **ServiceHero**
   - AutomacaoIA
   - AgentesIA
   - MarketingDigital
   - SolucoesPersonalizadas

3. **HowItWorks**
   - Default
   - CustomLabels

4. **DataVisualization**
   - Default
   - InContainer

## 🛠️ Recursos Disponíveis

### Addons Instalados

- **@storybook/addon-essentials**: Conjunto essencial de addons
  - Controls: Editar props interativamente
  - Actions: Capturar eventos
  - Viewport: Testar diferentes tamanhos de tela
  - Backgrounds: Alternar fundos
  - Docs: Documentação automática

- **@storybook/addon-interactions**: Testar interações
- **@storybook/addon-links**: Navegação entre stories

### Configurações

#### Backgrounds
- Light (`#ffffff`)
- Dark (`#0F172A`)
- Gray (`#F9FAFB`)

#### Layout
- `fullscreen`: Componente ocupa tela inteira
- `padded`: Com padding padrão
- `centered`: Centralizado

## 📖 Boas Práticas

### 1. Nomenclatura de Stories
```typescript
export const Default: Story = { ... }
export const WithCustomProps: Story = { ... }
export const ErrorState: Story = { ... }
export const LoadingState: Story = { ... }
```

### 2. Documentação
```typescript
parameters: {
  docs: {
    description: {
      component: 'Descrição detalhada do componente',
    },
  },
}
```

### 3. Tags
```typescript
tags: ['autodocs']  // Gera documentação automática
```

### 4. Decoradores
```typescript
decorators: [
  (Story) => (
    <div className="p-8 bg-gray-50">
      <Story />
    </div>
  ),
]
```

## 🎯 Casos de Uso

### Visualizar Componentes
- Ver todos os estados visuais
- Testar diferentes props
- Verificar responsividade

### Desenvolvimento
- Desenvolver componentes isoladamente
- Testar interações
- Validar acessibilidade

### Documentação
- Documentar props e uso
- Criar guias visuais
- Compartilhar com equipe

### Testes
- Testes visuais
- Testes de interação
- Testes de acessibilidade

## 🔧 Troubleshooting

### Erro: "Cannot find module"
- Verifique se todas as dependências estão instaladas
- Execute `npm install`

### Estilos não aparecem
- Verifique se `globals.css` está importado em `.storybook/preview.ts`
- Confirme que Tailwind está configurado corretamente

### Componentes Next.js não funcionam
- Use `@storybook/nextjs` como framework
- Configure `nextjs.appDirectory: true` no preview

## 📚 Recursos Adicionais

- [Documentação do Storybook](https://storybook.js.org/docs)
- [Guia de Addons](https://storybook.js.org/addons)
- [Best Practices](https://storybook.js.org/docs/react/writing-stories/introduction)

## 🧪 Testes de Interação

Stories com testes de interação permitem simular ações do usuário:

- **MultiStepForm**: Testa fluxo completo de formulário
- **Sandbox**: Testa processamento de texto
- **LiveDemo**: Testa controles de reprodução

**📖 Guia Completo**: Veja [docs/STORYBOOK_ADVANCED.md](docs/STORYBOOK_ADVANCED.md)

## ♿ Acessibilidade

O addon `@storybook/addon-a11y` está configurado e verifica automaticamente:

- Contraste de cores (WCAG AA)
- ARIA labels
- Navegação por teclado
- Estrutura semântica

Abra qualquer story e vá para a aba "Accessibility" no painel inferior.

## 🎨 Guias de Design Visual

Guias completos disponíveis no Storybook:

- **Design Tokens**: Cores, tipografia, espaçamento, breakpoints
- **Cores**: Paleta completa com exemplos
- **Tipografia**: Sistema de fontes e tamanhos

Acesse em: `Design System/` no menu lateral do Storybook.

## 🚀 Próximos Passos

- [x] Adicionar stories para componentes principais
- [x] Configurar testes de interação
- [x] Adicionar testes de acessibilidade
- [x] Criar guias de design visual
- [ ] Adicionar stories para componentes restantes
- [ ] Configurar Chromatic para visual regression testing

---

**Última atualização**: Storybook configurado com 8 componentes documentados, testes de interação e acessibilidade funcionando.

