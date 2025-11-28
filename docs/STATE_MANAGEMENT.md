# 🏗️ Gerenciamento de Estado com Zustand

Este documento descreve a implementação do gerenciamento de estado global usando Zustand no projeto CASMARAVILHA.

## 📋 Índice

1. [Visão Geral](#visão-geral)
2. [Instalação](#instalação)
3. [Estrutura da Store](#estrutura-da-store)
4. [Uso no ChatBot](#uso-no-chatbot)
5. [Persistência](#persistência)
6. [Benefícios](#benefícios)
7. [Próximos Passos](#próximos-passos)

---

## 🎯 Visão Geral

Zustand foi escolhido para gerenciar o estado do ChatBot devido a:

- ✅ **Simplicidade**: API minimalista e fácil de usar
- ✅ **Performance**: Re-renderizações otimizadas
- ✅ **TypeScript**: Suporte completo nativo
- ✅ **Persistência**: Middleware integrado para localStorage
- ✅ **Tamanho**: Biblioteca leve (~1KB gzipped)

---

## 📦 Instalação

```bash
npm install zustand
```

**Versão instalada**: `^4.4.7` (ou superior)

---

## 🏪 Estrutura da Store

### Localização

```
stores/
  └── chatStore.ts
```

### Interface da Store

```typescript
interface ChatStore {
  // Estado
  messages: Message[]
  isOpen: boolean
  leadData: LeadData
  isTyping: boolean
  conversationFlow: 'normal' | 'happyPath' | 'awaitingChoice'
  showDemo: boolean
  showCalendly: boolean

  // Actions
  addMessage: (message: Message) => void
  addBotMessage: (text: string) => void
  addUserMessage: (text: string) => void
  toggleChat: () => void
  openChat: () => void
  closeChat: () => void
  setLeadData: (data: LeadData | ((prev: LeadData) => LeadData)) => void
  setIsTyping: (typing: boolean) => void
  setConversationFlow: (flow: 'normal' | 'happyPath' | 'awaitingChoice') => void
  setShowDemo: (show: boolean) => void
  setShowCalendly: (show: boolean) => void
  clearMessages: () => void
  resetChat: () => void
}
```

### Tipos Exportados

```typescript
export interface Message {
  id: string
  type: 'bot' | 'user'
  text: string
  timestamp: Date
}

export interface LeadData {
  name?: string
  email?: string
  company?: string
  need?: string
  budget?: string
  priority: 'high' | 'medium' | 'low'
  score: number
}
```

---

## 💻 Uso no ChatBot

### Antes (useState)

```typescript
const [isOpen, setIsOpen] = useState(false)
const [messages, setMessages] = useState<Message[]>([])
const [leadData, setLeadData] = useState<LeadData>({...})
// ... muitos outros estados
```

### Depois (Zustand)

```typescript
const {
  messages,
  isOpen,
  leadData,
  addBotMessage,
  addUserMessage,
  openChat,
  closeChat,
  setLeadData,
} = useChatStore()
```

### Exemplo Completo

```typescript
'use client'

import { useChatStore } from '@/stores/chatStore'

export default function ChatBot() {
  // Estado local apenas para input (não precisa persistir)
  const [inputValue, setInputValue] = useState('')

  // Estado global da store
  const {
    messages,
    isOpen,
    leadData,
    isTyping,
    addBotMessage,
    addUserMessage,
    openChat,
    closeChat,
    setLeadData,
  } = useChatStore()

  const handleSend = () => {
    addUserMessage(inputValue)
    // ... lógica de processamento
    addBotMessage(response)
  }

  return (
    <>
      {!isOpen && (
        <button onClick={openChat}>Abrir Chat</button>
      )}
      {/* ... resto do componente */}
    </>
  )
}
```

---

## 💾 Persistência

### Configuração

A store usa o middleware `persist` do Zustand para salvar automaticamente no `localStorage`:

```typescript
export const useChatStore = create<ChatStore>()(
  persist(
    (set, get) => ({
      // ... estado e actions
    }),
    {
      name: 'chat-storage',
      // Persistir apenas mensagens e leadData
      partialize: (state) => ({
        messages: state.messages.map(msg => ({
          ...msg,
          timestamp: msg.timestamp instanceof Date 
            ? msg.timestamp.toISOString() 
            : msg.timestamp,
        })),
        leadData: state.leadData,
      }),
      // Deserializar ao carregar
      onRehydrateStorage: () => (state) => {
        if (state?.messages) {
          state.messages = state.messages.map(msg => ({
            ...msg,
            timestamp: typeof msg.timestamp === 'string' 
              ? new Date(msg.timestamp) 
              : msg.timestamp,
          }))
        }
      },
    }
  )
)
```

### O que é Persistido

- ✅ **Mensagens**: Histórico completo da conversa
- ✅ **LeadData**: Dados de qualificação do lead

### O que NÃO é Persistido

- ❌ **isOpen**: Estado de UI (aberto/fechado)
- ❌ **isTyping**: Estado temporário de digitação
- ❌ **conversationFlow**: Estado de fluxo da conversa
- ❌ **showDemo/showCalendly**: Estados de modais

### Serialização de Date

Como `Date` não é serializável diretamente em JSON, a store:

1. **Ao salvar**: Converte `Date` para `ISO string`
2. **Ao carregar**: Converte `ISO string` de volta para `Date`

---

## ✅ Benefícios

### 1. Estado Centralizado

- ✅ Todo o estado do chat em um único lugar
- ✅ Fácil de debugar e rastrear mudanças
- ✅ Reduz prop drilling

### 2. Persistência Automática

- ✅ Mensagens persistem entre sessões
- ✅ Dados do lead são mantidos
- ✅ Experiência contínua para o usuário

### 3. Performance

- ✅ Re-renderizações otimizadas
- ✅ Componentes só atualizam quando necessário
- ✅ Selectores granulares disponíveis

### 4. TypeScript

- ✅ Type-safety completo
- ✅ Autocomplete no IDE
- ✅ Erros em tempo de compilação

### 5. Manutenibilidade

- ✅ Código mais limpo e organizado
- ✅ Lógica de estado separada da UI
- ✅ Fácil de testar

---

## 🔄 Próximos Passos

### Outras Stores Potenciais

1. **Theme Store** (Dark Mode)
   ```typescript
   // stores/themeStore.ts
   interface ThemeStore {
     isDark: boolean
     toggleTheme: () => void
   }
   ```

2. **User Preferences Store**
   ```typescript
   // stores/preferencesStore.ts
   interface PreferencesStore {
     language: string
     notifications: boolean
     // ...
   }
   ```

3. **Form Store** (Multi-step forms)
   ```typescript
   // stores/formStore.ts
   interface FormStore {
     currentStep: number
     formData: FormData
     // ...
   }
   ```

### Melhorias Futuras

- [ ] Adicionar DevTools para debug
- [ ] Implementar middleware de logging
- [ ] Adicionar testes unitários para stores
- [ ] Criar stores para outros componentes complexos

---

## 📚 Recursos

- [Zustand Documentation](https://zustand-demo.pmnd.rs/)
- [Zustand GitHub](https://github.com/pmndrs/zustand)
- [Zustand TypeScript Guide](https://github.com/pmndrs/zustand#typescript)

---

## 🧪 Testando

### Verificar Persistência

1. Abra o chat e envie algumas mensagens
2. Feche o navegador
3. Reabra o site
4. As mensagens devem estar preservadas

### Verificar no DevTools

```javascript
// No console do navegador
localStorage.getItem('chat-storage')
// Deve retornar JSON com mensagens e leadData
```

---

**Última atualização**: Implementação inicial com Zustand

