# 💱 API de Câmbio em Tempo Real

Este documento descreve a integração com APIs de câmbio para atualização automática de taxas de câmbio em tempo real.

## 🎯 Objetivo

Manter as taxas de câmbio sempre atualizadas usando APIs de câmbio em tempo real, garantindo que os valores monetários exibidos no site estejam sempre precisos.

## 🔧 Implementação

### Serviço de Taxas de Câmbio

**Localização**: `lib/exchangeRates.ts`

Serviço completo para buscar e gerenciar taxas de câmbio de múltiplas APIs.

#### Funcionalidades

- ✅ Suporte a múltiplas APIs (ExchangeRate-API, Fixer.io, etc.)
- ✅ Fallback automático entre APIs
- ✅ Cache local (localStorage) por 1 hora
- ✅ Atualização automática periódica
- ✅ Taxas padrão como fallback final

### Hook `useExchangeRates`

**Localização**: `hooks/useExchangeRates.ts`

Hook React para gerenciar taxas de câmbio no frontend.

#### Funcionalidades

- ✅ Carrega taxas automaticamente
- ✅ Atualiza a cada hora
- ✅ Força atualização manual
- ✅ Estado de loading e erro
- ✅ Timestamp da última atualização

#### Uso

```tsx
import { useExchangeRates } from '@/hooks/useExchangeRates'

function MyComponent() {
  const { rates, isLoading, error, lastUpdated, refresh } = useExchangeRates()

  return (
    <div>
      {isLoading && <p>Carregando taxas...</p>}
      {error && <p>Erro: {error}</p>}
      {lastUpdated && <p>Atualizado: {lastUpdated.toLocaleString()}</p>}
      <button onClick={refresh}>Atualizar</button>
    </div>
  )
}
```

## 🔑 APIs Suportadas

### 1. ExchangeRate-API.com (Recomendado)

**URL**: https://www.exchangerate-api.com/

**Plano Gratuito**:
- ✅ 1.500 requisições/mês
- ✅ Taxas atualizadas diariamente
- ✅ Sem necessidade de cartão de crédito

**Configuração**:
```env
EXCHANGE_RATE_API_KEY=sua-chave-aqui
```

**Como obter**:
1. Acesse: https://www.exchangerate-api.com/
2. Clique em "Get Free Key"
3. Crie uma conta gratuita
4. Copie sua API key
5. Adicione no `.env.local`

### 2. Fixer.io (Alternativa)

**URL**: https://fixer.io/

**Plano Gratuito**:
- ✅ 100 requisições/mês
- ✅ Taxas atualizadas diariamente

**Configuração**:
```env
EXCHANGE_API_KEY=sua-chave-aqui
```

**Como obter**:
1. Acesse: https://fixer.io/
2. Crie uma conta gratuita
3. Obtenha sua API key
4. Adicione no `.env.local`

### 3. CurrencyAPI.net (Alternativa)

**URL**: https://currencyapi.net/

**Plano Gratuito**:
- ✅ 300 requisições/mês
- ✅ Taxas atualizadas em tempo real

**Configuração**:
```env
CURRENCY_API_KEY=sua-chave-aqui
```

## 🔄 Fluxo de Atualização

1. **Cache Local**: Verifica se há taxas em cache (válidas por 1 hora)
2. **API Primária**: Tenta buscar da ExchangeRate-API.com
3. **API Secundária**: Se falhar, tenta Fixer.io
4. **Taxas Padrão**: Se todas falharem, usa taxas padrão
5. **Atualização Automática**: Atualiza a cada hora

## 📊 Moedas Suportadas

O sistema suporta as seguintes moedas:

- 🇦🇴 **AOA** - Kwanza Angolano (base)
- 🇺🇸 **USD** - Dólar Americano
- 🇪🇺 **EUR** - Euro
- 🇬🇧 **GBP** - Libra Esterlina
- 🇿🇦 **ZAR** - Rand Sul-Africano
- 🇨🇦 **CAD** - Dólar Canadense
- 🇦🇺 **AUD** - Dólar Australiano
- 🇨🇭 **CHF** - Franco Suíço
- 🇯🇵 **JPY** - Iene Japonês
- 🇨🇳 **CNY** - Yuan Chinês

## 🚀 Como Funciona

### Inicialização Automática

O sistema inicializa automaticamente ao carregar o site:

```typescript
// app/layout.tsx
import { initializeExchangeRates } from '@/lib/exchangeRates'

// Inicializa ao montar
if (typeof window !== 'undefined') {
  initializeExchangeRates()
}
```

### Atualização Periódica

As taxas são atualizadas automaticamente:
- ✅ Ao carregar o site
- ✅ A cada 1 hora
- ✅ Manualmente via botão "Atualizar taxas"

### Cache Inteligente

- ✅ Cache no localStorage por 1 hora
- ✅ Reduz requisições à API
- ✅ Melhora performance
- ✅ Funciona offline (com cache)

## 🧪 Testando

### Verificar se API está configurada

1. Abra o console do navegador
2. Verifique se há mensagens sobre taxas de câmbio
3. Se não houver API key, verá: "Usando taxas de câmbio padrão"

### Testar Atualização Manual

1. Abra o seletor de moeda no header
2. Clique em "Atualizar taxas"
3. Verifique o timestamp de atualização

### Verificar Cache

```javascript
// No console do navegador
localStorage.getItem('casmaraavilha-exchange-rates')
// Deve retornar JSON com taxas e timestamp
```

## 📝 Configuração

### Variáveis de Ambiente

Adicione no `.env.local`:

```env
# ExchangeRate-API.com (Recomendado)
EXCHANGE_RATE_API_KEY=sua-chave-aqui

# Ou Fixer.io
EXCHANGE_API_KEY=sua-chave-aqui

# Ou CurrencyAPI.net
CURRENCY_API_KEY=sua-chave-aqui
```

### Sem API Key

Se não configurar uma API key:
- ✅ Sistema funciona normalmente
- ✅ Usa taxas padrão (aproximadas)
- ✅ Valores podem não estar 100% precisos
- ✅ Recomendado para desenvolvimento

## 🔍 Monitoramento

### Logs

O sistema registra:
- ✅ Sucesso ao buscar taxas
- ✅ Erros ao buscar taxas
- ✅ Uso de taxas padrão
- ✅ Atualizações de cache

### Verificar Status

```typescript
import { getCurrentExchangeRates } from '@/lib/exchangeRates'

const rates = getCurrentExchangeRates()
console.log('Taxas atuais:', rates)
```

## 🚨 Tratamento de Erros

### Erros Comuns

1. **API Key inválida**
   - Verifique se a chave está correta
   - Verifique se a conta está ativa

2. **Limite de requisições excedido**
   - Aguarde o próximo mês
   - Ou atualize para plano pago

3. **Erro de rede**
   - Sistema usa taxas padrão
   - Tenta novamente na próxima atualização

### Fallback Automático

O sistema sempre tem um fallback:
1. Cache local (se válido)
2. Taxas padrão (sempre disponíveis)
3. Nunca quebra a experiência do usuário

## 📊 Performance

### Otimizações

- ✅ Cache local reduz requisições
- ✅ Atualização em background
- ✅ Não bloqueia renderização
- ✅ Fallback instantâneo

### Limites de API

- **ExchangeRate-API**: 1.500 req/mês (gratuito)
- **Fixer.io**: 100 req/mês (gratuito)
- **CurrencyAPI.net**: 300 req/mês (gratuito)

**Recomendação**: Use ExchangeRate-API.com para melhor limite gratuito.

## 🔄 Próximas Melhorias

- [ ] Suporte a mais APIs
- [ ] Webhook para atualizações push
- [ ] Histórico de taxas
- [ ] Gráficos de evolução
- [ ] Alertas de mudanças significativas
- [ ] Taxas de câmbio históricas

## 📚 Recursos

- [ExchangeRate-API Documentation](https://www.exchangerate-api.com/docs)
- [Fixer.io Documentation](https://fixer.io/documentation)
- [CurrencyAPI.net Documentation](https://currencyapi.net/documentation)

---

**Última atualização**: Implementação de API de câmbio em tempo real 💱

