# ROICalculator - Guia de Stories

## 📋 Interface do Componente

O componente `ROICalculator` possui a seguinte interface:

```typescript
interface ROICalculatorProps {
  title?: string
  defaultValues?: {
    hoursPerWeek?: number      // Horas gastas por semana (padrão: 20)
    costPerHour?: number       // Custo por hora em AOA (padrão: 50)
    volume?: number            // Volume de processos/mês (padrão: 100)
    reductionPercentage?: number // Redução esperada % (padrão: 70)
  }
  customLabels?: {
    hoursLabel?: string
    costLabel?: string
    volumeLabel?: string
    reductionLabel?: string
  }
}
```

## ⚠️ Nota Importante

O componente **NÃO** possui as seguintes props:
- ❌ `defaultInvestment` - Não existe
- ❌ `currency` - A moeda é gerenciada internamente pelo hook `useCurrency`

A moeda pode ser alterada pelo usuário através do `CurrencySelector` que está integrado no componente.

## 📝 Exemplos de Stories

### Story Básica

```typescript
export const Default: Story = {
  args: {
    title: 'Calcule seu ROI',
  },
}
```

### Com Valores Padrão

```typescript
export const WithDefaultValues: Story = {
  args: {
    title: 'Calcule seu ROI',
    defaultValues: {
      hoursPerWeek: 30,
      costPerHour: 75,  // Em AOA (será convertido automaticamente)
      volume: 150,
      reductionPercentage: 80,
    },
  },
}
```

### Com Labels Customizados

```typescript
export const WithCustomLabels: Story = {
  args: {
    title: 'Calcule seu Retorno sobre Investimento',
    defaultValues: {
      hoursPerWeek: 20,
      costPerHour: 50,
      volume: 100,
      reductionPercentage: 70,
    },
    customLabels: {
      hoursLabel: 'Horas gastas por semana em tarefas repetitivas',
      costLabel: 'Custo médio por hora (colaborador)',
      volumeLabel: 'Volume de processos/mês',
      reductionLabel: 'Redução esperada com automação',
    },
  },
}
```

## 💱 Sobre a Moeda

- O componente usa o hook `useCurrency()` para obter a moeda atual
- O `CurrencySelector` está integrado e permite ao usuário alterar a moeda
- Valores de entrada são sempre em **AOA** e convertidos automaticamente para exibição
- A conversão é feita usando `convertCurrency()` da lib

## 🎯 Casos de Uso

### Para testar diferentes moedas no Storybook

1. Use o `CurrencySelector` no componente (já está integrado)
2. Ou configure o contexto de moeda no decorador da story:

```typescript
decorators: [
  (Story) => (
    <CurrencyProvider defaultCurrency="USD">
      <Story />
    </CurrencyProvider>
  ),
]
```

### Para simular diferentes cenários

```typescript
// Pequena empresa
export const SmallBusiness: Story = {
  args: {
    defaultValues: {
      hoursPerWeek: 10,
      costPerHour: 30,
      volume: 50,
      reductionPercentage: 60,
    },
  },
}

// Grande empresa
export const LargeEnterprise: Story = {
  args: {
    defaultValues: {
      hoursPerWeek: 40,
      costPerHour: 100,
      volume: 500,
      reductionPercentage: 85,
    },
  },
}
```

## 📚 Referências

- Componente: `components/ROICalculator.tsx`
- Hook de moeda: `hooks/useCurrency.ts`
- Conversão: `lib/currency.ts`
- Story atual: `components/ROICalculator.stories.tsx`

