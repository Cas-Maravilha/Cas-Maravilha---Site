# 🌍 Configurações de Locale

Este documento descreve as configurações específicas por locale implementadas no sistema de localização.

## 🎯 Objetivo

Fornecer configurações específicas por locale (moeda padrão, formato de data, prefixo telefônico, etc.) que são automaticamente aplicadas baseadas no idioma selecionado pelo usuário.

## 🔧 Configurações Disponíveis

### Por Locale

Cada locale tem suas próprias configurações definidas em `messages/{locale}.json`:

```json
{
  "common": {
    "currency": "AOA",           // Moeda padrão
    "phonePrefix": "+244",       // Prefixo telefônico
    "dateFormat": "dd/MM/yyyy",  // Formato de data
    "timeFormat": "HH:mm",       // Formato de hora
    "datetimeFormat": "dd/MM/yyyy HH:mm", // Formato data+hora
    "country": "Angola",         // Nome do país
    "countryCode": "AO"          // Código do país
  }
}
```

### Locales Suportados

#### Português (pt)
- **Moeda**: AOA (Kwanza Angolano)
- **Prefixo Telefônico**: +244
- **Formato de Data**: dd/MM/yyyy
- **Formato de Hora**: HH:mm (24h)
- **País**: Angola

#### Inglês (en)
- **Moeda**: USD (Dólar Americano)
- **Prefixo Telefônico**: +1
- **Formato de Data**: MM/dd/yyyy
- **Formato de Hora**: h:mm a (12h com AM/PM)
- **País**: Angola

## 📦 Utilitários

### Hook `useLocaleConfig`

**Localização**: `hooks/useLocaleConfig.ts`

Hook React para acessar configurações do locale atual.

```tsx
import { useLocaleConfig } from '@/hooks/useLocaleConfig'

function MyComponent() {
  const { currency, phonePrefix, dateFormat, country } = useLocaleConfig()
  
  return (
    <div>
      <p>Moeda: {currency}</p>
      <p>Telefone: {phonePrefix} 923 456 789</p>
      <p>País: {country}</p>
    </div>
  )
}
```

### Funções Utilitárias

**Localização**: `lib/localeConfig.ts`

#### `formatPhone(phone, locale)`

Formata número de telefone com prefixo do locale.

```tsx
import { formatPhone } from '@/lib/localeConfig'

const formatted = formatPhone('923456789', 'pt') // "+244 923456789"
```

#### `formatDate(date, locale, format?)`

Formata data de acordo com o locale.

```tsx
import { formatDate } from '@/lib/localeConfig'

const formatted = formatDate(new Date(), 'pt') // "27/11/2024"
const formattedUS = formatDate(new Date(), 'en') // "11/27/2024"
```

#### `getDefaultCurrency(locale)`

Obtém moeda padrão do locale.

```tsx
import { getDefaultCurrency } from '@/lib/localeConfig'

const currency = getDefaultCurrency('pt') // "AOA"
const currencyEN = getDefaultCurrency('en') // "USD"
```

## 🔄 Integração com Sistema de Moedas

O hook `useCurrency` agora usa automaticamente a moeda padrão do locale:

```tsx
import { useCurrency } from '@/hooks/useCurrency'

// Se locale for 'pt', moeda padrão será 'AOA'
// Se locale for 'en', moeda padrão será 'USD'
const { currency } = useCurrency()
```

## 📝 Exemplos de Uso

### Exemplo Básico

```tsx
import { useLocaleConfig } from '@/hooks/useLocaleConfig'

function MyComponent() {
  const { currency, phonePrefix, dateFormat, country } = useLocaleConfig()
  
  return (
    <div>
      <p>Moeda: {currency}</p>
      <p>Telefone: {phonePrefix} 923 456 789</p>
      <p>País: {country}</p>
    </div>
  )
}
```

### 1. Campo de Telefone com Prefixo

```tsx
import { useLocaleConfig } from '@/hooks/useLocaleConfig'

function PhoneInput() {
  const { phonePrefix } = useLocaleConfig()
  
  return (
    <div className="relative">
      <span className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-500 font-medium">
        {phonePrefix}
      </span>
      <input 
        type="tel" 
        className="pl-16 pr-4 py-3 border border-gray-300 rounded-lg"
        placeholder="923 456 789"
      />
      <p className="mt-1 text-xs text-gray-500">
        Formato: {phonePrefix} XXX XXX XXX
      </p>
    </div>
  )
}
```

### 2. Exibir Data Formatada

```tsx
import { useLocaleConfig } from '@/hooks/useLocaleConfig'
import { formatDate } from '@/lib/localeConfig'
import { useLocale } from 'next-intl'

function DateDisplay({ date }: { date: Date }) {
  const locale = useLocale()
  const { dateFormat } = useLocaleConfig()
  const formatted = formatDate(date, locale as Locale, dateFormat)
  
  return <span>{formatted}</span>
}
```

### 3. Footer com Informações Locais

```tsx
import { useLocaleConfig } from '@/hooks/useLocaleConfig'
import { formatPhone } from '@/lib/localeConfig'

function Footer() {
  const { phonePrefix, country } = useLocaleConfig()
  const phone = formatPhone('923456789', locale)
  
  return (
    <footer>
      <p>Telefone: {phone}</p>
      <p>Localização: Luanda, {country}</p>
    </footer>
  )
}
```

## 🎨 Componentes Atualizados

### Footer

- ✅ Usa prefixo telefônico do locale
- ✅ Exibe país do locale
- ✅ Formata telefone automaticamente

### Formulário de Contato

- ✅ Campo de telefone com prefixo pré-preenchido
- ✅ Placeholder formatado
- ✅ Validação baseada no locale

### CurrencySelector

- ✅ Moeda padrão baseada no locale
- ✅ Fallback para moeda do locale se não houver preferência salva

## 🔍 Adicionar Novo Locale

### 1. Criar Arquivo de Mensagens

```json
// messages/fr.json
{
  "common": {
    "currency": "EUR",
    "phonePrefix": "+33",
    "dateFormat": "dd/MM/yyyy",
    "timeFormat": "HH:mm",
    "datetimeFormat": "dd/MM/yyyy HH:mm",
    "country": "Angola",
    "countryCode": "AO"
  }
}
```

### 2. Atualizar Configuração

```typescript
// i18n.ts
export const locales = ['pt', 'en', 'fr'] as const
```

### 3. Adicionar ao LanguageSelector

```typescript
// components/LanguageSelector.tsx
const languageNames = {
  // ...
  fr: { name: 'French', native: 'Français', flag: '🇫🇷' },
}
```

### 4. Atualizar localeConfig

```typescript
// lib/localeConfig.ts
const configs: Record<Locale, LocaleConfig> = {
  // ...
  fr: {
    currency: 'EUR',
    phonePrefix: '+33',
    dateFormat: 'dd/MM/yyyy',
    timeFormat: 'HH:mm',
    datetimeFormat: 'dd/MM/yyyy HH:mm',
    country: 'Angola',
    countryCode: 'AO',
  },
}
```

## 📊 Benefícios

### Para Usuários

- ✅ Formato de telefone familiar
- ✅ Moeda padrão apropriada
- ✅ Formato de data local
- ✅ Experiência personalizada

### Para o Negócio

- ✅ Melhor conversão (formato familiar)
- ✅ Menos erros em formulários
- ✅ Profissionalismo
- ✅ Alcance internacional

## 🔄 Próximas Melhorias

- [ ] Suporte a mais formatos de data/hora
- [ ] Validação de telefone por país
- [ ] Máscara de telefone dinâmica
- [ ] Integração com biblioteca de formatação (date-fns, libphonenumber)
- [ ] Configurações de fuso horário

## 🎨 Página de Demonstração

Uma página de exemplos foi criada para demonstrar o uso do sistema de configurações de locale:

**URL**: `/exemplos` ou `/en/exemplos`

A página inclui:
- ✅ Componente `LocaleConfigExample` em ação
- ✅ Exemplos de código práticos
- ✅ Documentação interativa
- ✅ Cards explicativos

Para ver a demonstração ao vivo, acesse:
```tsx
// A página já está disponível em:
// /pt/exemplos ou /en/exemplos
```

## 📚 Recursos

- [Intl.DateTimeFormat - MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/DateTimeFormat)
- [libphonenumber-js](https://github.com/catamphetamine/libphonenumber-js)
- [date-fns](https://date-fns.org/)

---

**Última atualização**: Implementação de configurações específicas por locale 🌍

