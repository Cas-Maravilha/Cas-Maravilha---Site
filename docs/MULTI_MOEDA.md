# 💱 Suporte Multi-moeda

Este documento descreve o sistema de suporte multi-moeda implementado para o site CASMARAVILHA, permitindo que usuários visualizem valores monetários em diferentes moedas (AOA, USD, EUR).

## 🎯 Objetivo

Permitir que usuários escolham a moeda de preferência para visualizar valores monetários em todo o site, facilitando a compreensão de preços e valores para clientes internacionais e locais.

## 🔧 Implementação

### Biblioteca de Formatação

**Localização**: `lib/currency.ts`

Biblioteca completa para formatação e conversão de moedas.

#### Funcionalidades

- ✅ Formatação de valores em AOA, USD e EUR
- ✅ Conversão automática entre moedas
- ✅ Localização apropriada para Angola (pt-AO)
- ✅ Taxas de câmbio configuráveis
- ✅ Símbolos e nomes das moedas

#### Funções Principais

```typescript
// Formatar valor monetário
formatCurrency(1000, 'AOA') // "Kz 1.000,00"
formatCurrency(1000, 'USD') // "$ 1.000,00"
formatCurrency(1000, 'EUR') // "€ 1.000,00"

// Converter entre moedas
convertCurrency(100, 'USD', 'AOA') // 83000 (assumindo 1 USD = 830 AOA)

// Formatar com conversão
formatCurrencyConverted(100, 'USD', 'AOA') // "Kz 83.000,00"
```

### Hook `useCurrency`

**Localização**: `hooks/useCurrency.ts`

Hook React para gerenciar a moeda selecionada pelo usuário.

#### Funcionalidades

- ✅ Persistência no localStorage
- ✅ Formatação automática de valores
- ✅ Conversão automática de valores
- ✅ Estado de carregamento

#### Uso

```tsx
import { useCurrency } from '@/hooks/useCurrency'

function MyComponent() {
  const { currency, setCurrency, format, convert, isLoaded } = useCurrency()

  return (
    <div>
      <p>Valor formatado: {format(1000)}</p>
      <button onClick={() => setCurrency('USD')}>USD</button>
    </div>
  )
}
```

### Componente `CurrencySelector`

**Localização**: `components/CurrencySelector.tsx`

Componente de UI para seleção de moeda.

#### Variantes

1. **default**: Seletor completo com ícone e nome da moeda
2. **compact**: Versão compacta com apenas símbolo
3. **minimal**: Versão mínima apenas com símbolo

#### Uso

```tsx
import CurrencySelector from '@/components/CurrencySelector'

// Variante padrão
<CurrencySelector />

// Variante compacta
<CurrencySelector variant="compact" />

// Variante mínima
<CurrencySelector variant="minimal" />
```

## 📦 Componentes Integrados

### 1. ROICalculator

**Localização**: `components/ROICalculator.tsx`

**Integração**:
- ✅ Valores de entrada em AOA (convertidos automaticamente)
- ✅ Todos os valores exibidos na moeda selecionada
- ✅ Seletor de moeda integrado no componente
- ✅ Conversão automática em tempo real

**Comportamento**:
- Valores de entrada são sempre em AOA
- Conversão automática para moeda selecionada
- Formatação apropriada para cada moeda

### 2. ComparisonTable

**Localização**: `components/ComparisonTable.tsx`

**Integração**:
- ✅ Detecta automaticamente valores monetários (ícone 'cost')
- ✅ Formata valores monetários na moeda selecionada
- ✅ Mantém formatação padrão para valores não monetários

**Comportamento**:
- Valores com ícone 'cost' são formatados como moeda
- Outros valores mantêm formatação numérica padrão

### 3. Header

**Localização**: `components/Header.tsx`

**Integração**:
- ✅ Seletor de moeda no header (desktop e mobile)
- ✅ Acessível de qualquer página
- ✅ Variante minimal no desktop
- ✅ Variante default no mobile

## 💱 Moedas Suportadas

### AOA - Kwanza Angolano
- **Símbolo**: Kz
- **Código**: AOA
- **Taxa de câmbio**: 1 (moeda base)

### USD - Dólar Americano
- **Símbolo**: $
- **Código**: USD
- **Taxa de câmbio**: ~830 AOA (configurável)

### EUR - Euro
- **Símbolo**: €
- **Código**: EUR
- **Taxa de câmbio**: ~900 AOA (configurável)

## 🔄 Taxas de Câmbio

As taxas de câmbio estão definidas em `lib/currency.ts`:

```typescript
export const EXCHANGE_RATES: Record<Currency, number> = {
  AOA: 1,
  USD: 830,  // 1 USD = 830 AOA
  EUR: 900,  // 1 EUR = 900 AOA
}
```

**⚠️ Importante**: Em produção, essas taxas devem ser atualizadas regularmente, preferencialmente via API de câmbio.

### Atualizar Taxas de Câmbio

Para atualizar as taxas de câmbio:

1. Editar `lib/currency.ts`
2. Atualizar valores em `EXCHANGE_RATES`
3. Ou implementar integração com API de câmbio

## 📝 Como Usar em Novos Componentes

### Exemplo 1: Formatação Simples

```tsx
import { useCurrency } from '@/hooks/useCurrency'

function PriceDisplay({ priceInAOA }) {
  const { format } = useCurrency()
  
  return <div>{format(priceInAOA)}</div>
}
```

### Exemplo 2: Conversão e Formatação

```tsx
import { useCurrency } from '@/hooks/useCurrency'
import { convertCurrency } from '@/lib/currency'

function PriceDisplay({ priceInAOA }) {
  const { currency, format } = useCurrency()
  const convertedPrice = convertCurrency(priceInAOA, 'AOA', currency)
  
  return <div>{format(convertedPrice)}</div>
}
```

### Exemplo 3: Seletor de Moeda

```tsx
import CurrencySelector from '@/components/CurrencySelector'

function MyComponent() {
  return (
    <div>
      <CurrencySelector variant="compact" />
      {/* Conteúdo */}
    </div>
  )
}
```

## 🎨 Variantes do Seletor

### Default
```tsx
<CurrencySelector variant="default" />
```
- Mostra ícone, símbolo e nome da moeda
- Melhor para áreas com espaço suficiente
- Ideal para mobile

### Compact
```tsx
<CurrencySelector variant="compact" />
```
- Mostra ícone e símbolo
- Versão intermediária
- Ideal para headers e sidebars

### Minimal
```tsx
<CurrencySelector variant="minimal" />
```
- Apenas símbolo da moeda
- Versão mais compacta
- Ideal para headers desktop

## 🔍 Persistência

A moeda selecionada é persistida no `localStorage` com a chave `casmaraavilha-currency`.

- ✅ Persiste entre sessões
- ✅ Sincroniza entre abas
- ✅ Fallback para AOA se não houver preferência

## 🧪 Testando

### Verificar Formatação

1. Abrir o site
2. Selecionar diferentes moedas no header
3. Verificar que valores são formatados corretamente
4. Verificar que valores são convertidos corretamente

### Verificar Persistência

1. Selecionar uma moeda
2. Fechar o navegador
3. Reabrir o site
4. Verificar que a moeda selecionada foi mantida

### Verificar Conversão

1. Abrir a calculadora de ROI
2. Inserir um valor em AOA
3. Mudar para USD
4. Verificar que o valor foi convertido corretamente

## 📊 Benefícios

### Para Usuários

- ✅ Visualização em moeda familiar
- ✅ Facilita comparação de preços
- ✅ Melhor compreensão de valores
- ✅ Preferência persistida

### Para o Negócio

- ✅ Atende clientes internacionais
- ✅ Melhor experiência do usuário
- ✅ Transparência em preços
- ✅ Profissionalismo

## 🔄 Próximas Melhorias

- [ ] Integração com API de câmbio em tempo real
- [ ] Atualização automática de taxas
- [ ] Histórico de conversões
- [ ] Suporte a mais moedas (GBP, ZAR, etc.)
- [ ] Gráficos de conversão
- [ ] Calculadora de câmbio dedicada

## 📚 Recursos

- [Intl.NumberFormat - MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/NumberFormat)
- [Currency Codes - ISO 4217](https://www.iso.org/iso-4217-currency-codes.html)
- [Angola Currency - Banco Nacional de Angola](https://www.bna.ao/)

---

**Última atualização**: Implementação inicial de suporte multi-moeda 💱

