# 🧪 Testes e Qualidade de Código (QA)

Este documento descreve a configuração completa de testes e qualidade de código implementada no projeto.

## 📋 Índice

- [Testes Unitários](#testes-unitários)
- [Testes E2E](#testes-e2e)
- [Husky & Lint-staged](#husky--lint-staged)
- [Executando Testes](#executando-testes)
- [Cobertura de Código](#cobertura-de-código)

## 🧪 Testes Unitários

### Configuração

Os testes unitários são executados com **Jest** e **React Testing Library**.

**Arquivo de configuração**: `jest.config.js`

### Testes Críticos

#### Calculadora de ROI (`__tests__/components/ROICalculator.test.tsx`)

**Por que é crítico**: Se a calculadora de ROI der resultados errados, pode prejudicar a credibilidade da agência.

**Casos de teste implementados**:

- ✅ Renderização correta do componente
- ✅ Cálculos críticos de ROI (custo mensal/anual, economia projetada, ROI percentual)
- ✅ Atualização em tempo real ao alterar valores
- ✅ Validação de valores extremos (mínimos e máximos)
- ✅ Validação de limites (slider 30-90%, horas 0-168)
- ✅ Integração com sistema de moedas
- ✅ Casos de borda (valores zero, conversão de moedas)

**Executar testes da Calculadora de ROI**:

```bash
npm test -- ROICalculator
```

### Estrutura de Testes

```
__tests__/
├── components/
│   └── ROICalculator.test.tsx  # Testes críticos da calculadora
├── example.test.tsx
└── localeConfig.test.ts
```

## 🎭 Testes E2E

### Configuração

Os testes E2E são executados com **Playwright**.

**Arquivo de configuração**: `playwright.config.ts`

### Testes Implementados

#### 1. Formulário Multi-step (`e2e/multistep-form.spec.ts`)

**Por que é essencial**: Valida que a conversão de leads não seja interrompida por bugs de interface.

**Casos de teste**:

- ✅ Exibição correta do formulário
- ✅ Validação de campos obrigatórios
- ✅ Navegação entre etapas
- ✅ Indicador de progresso
- ✅ Validação de formato de email
- ✅ Submissão completa com sucesso
- ✅ Funcionamento em mobile
- ✅ Preservação de dados entre etapas

**Executar testes do formulário**:

```bash
npm run test:e2e -- multistep-form
```

#### 2. Chatbot (`e2e/chatbot.spec.ts`)

**Por que é essencial**: Valida que o fluxo de conversão de leads não seja interrompido.

**Casos de teste**:

- ✅ Abertura do chatbot
- ✅ Envio de mensagem e recebimento de resposta
- ✅ Qualificação de leads
- ✅ Detecção de intenções (automação, etc.)
- ✅ Oferecimento de demo
- ✅ Oferecimento de agendamento para leads qualificados
- ✅ Fechamento do chatbot
- ✅ Funcionamento em mobile
- ✅ Fluxo Happy Path
- ✅ Indicador de digitação

**Executar testes do chatbot**:

```bash
npm run test:e2e -- chatbot
```

#### 3. Outros Testes E2E

- `e2e/homepage.spec.ts` - Testes da página inicial
- `e2e/navigation.spec.ts` - Testes de navegação

**Executar todos os testes E2E**:

```bash
npm run test:e2e
```

## 🪝 Husky & Lint-staged

### Configuração

**Husky** e **lint-staged** estão configurados para prevenir commits com código quebrado ou fora do padrão.

### Arquivos de Configuração

- `.husky/pre-commit` - Hook executado antes de cada commit
- `.lintstagedrc.json` - Configuração do lint-staged

### O que acontece no pre-commit?

1. **Lint automático**: Executa `eslint --fix` em arquivos modificados
2. **Formatação**: Executa `prettier --write` em arquivos modificados
3. **Testes relacionados**: Executa testes unitários relacionados aos arquivos modificados

### Configuração do lint-staged

```json
{
  "*.{js,jsx,ts,tsx}": [
    "eslint --fix",
    "prettier --write"
  ],
  "*.{json,md,yml,yaml}": [
    "prettier --write"
  ],
  "**/__tests__/**/*.{js,jsx,ts,tsx}": [
    "jest --findRelatedTests --passWithNoTests"
  ],
  "components/**/*.{ts,tsx}": [
    "jest --findRelatedTests --passWithNoTests"
  ]
}
```

### Como funciona

1. Você faz alterações em arquivos
2. Você tenta fazer commit: `git commit -m "mensagem"`
3. Husky intercepta o commit
4. lint-staged executa lint, formatação e testes apenas nos arquivos modificados
5. Se tudo passar, o commit é realizado
6. Se houver erros, o commit é bloqueado

### Pular hooks (não recomendado)

Se precisar pular os hooks (apenas em emergências):

```bash
git commit --no-verify -m "mensagem"
```

⚠️ **Atenção**: Use apenas em casos excepcionais. O objetivo é manter a qualidade do código.

## 🚀 Executando Testes

### Testes Unitários

```bash
# Executar todos os testes
npm test

# Executar em modo watch
npm run test:watch

# Executar com cobertura
npm run test:coverage

# Executar teste específico
npm test -- ROICalculator
```

### Testes E2E

```bash
# Executar todos os testes E2E
npm run test:e2e

# Executar com UI interativa
npm run test:e2e:ui

# Executar em modo debug
npm run test:e2e:debug

# Executar teste específico
npm run test:e2e -- chatbot
```

### Todos os Testes

```bash
# Executar testes unitários + E2E
npm run test:all
```

## 📊 Cobertura de Código

### Gerar Relatório de Cobertura

```bash
npm run test:coverage
```

O relatório será gerado em:
- `coverage/lcov-report/index.html` - Relatório HTML
- `coverage/lcov.info` - Dados LCOV
- `coverage/coverage-final.json` - Dados JSON

### Visualizar Relatório

Abra o arquivo `coverage/lcov-report/index.html` no navegador.

### Cobertura Atual

A cobertura é coletada para:
- `lib/**/*.{js,jsx,ts,tsx}`
- `hooks/**/*.{js,jsx,ts,tsx}`

## 🎯 Boas Práticas

### Testes Unitários

1. **Foque em lógica crítica**: Teste cálculos, validações e transformações de dados
2. **Use mocks apropriados**: Mock dependências externas (APIs, hooks, etc.)
3. **Teste casos de borda**: Valores zero, valores máximos, strings vazias, etc.
4. **Mantenha testes isolados**: Cada teste deve ser independente

### Testes E2E

1. **Teste fluxos completos**: Do início ao fim do processo
2. **Teste em diferentes dispositivos**: Mobile e desktop
3. **Use seletores estáveis**: Prefira `data-testid` a seletores CSS
4. **Aguarde elementos aparecerem**: Use `waitFor` quando necessário

### Commits

1. **Faça commits pequenos**: Facilita identificar problemas
2. **Mensagens descritivas**: Explique o que e por que
3. **Deixe os hooks fazerem o trabalho**: Não pule validações

## 🔧 Troubleshooting

### Testes falhando

1. Verifique se o servidor está rodando (para testes E2E)
2. Limpe o cache: `npm test -- --clearCache`
3. Reinstale dependências: `rm -rf node_modules && npm install`

### Husky não está funcionando

1. Reinstale o Husky: `npm run prepare`
2. Verifique permissões do arquivo `.husky/pre-commit`
3. No Windows, pode ser necessário executar: `git config core.hooksPath .husky`

### Lint-staged não está rodando

1. Verifique se o arquivo `.lintstagedrc.json` existe
2. Verifique se está no formato JSON válido
3. Tente executar manualmente: `npx lint-staged`

## 📚 Recursos Adicionais

- [Jest Documentation](https://jestjs.io/docs/getting-started)
- [Playwright Documentation](https://playwright.dev/docs/intro)
- [Husky Documentation](https://typicode.github.io/husky/)
- [lint-staged Documentation](https://github.com/okonet/lint-staged)

---

**Última atualização**: Configuração completa de testes e QA implementada.

