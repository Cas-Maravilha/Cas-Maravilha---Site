# Guia de Integração - API do Cas

## Configuração Recomendada

### Variáveis de Ambiente

```env
# .env.local
OPENAI_API_KEY=sk-...
# ou
ANTHROPIC_API_KEY=sk-ant-...

# Configurações
CHAT_MODEL=gpt-4
CHAT_TEMPERATURE=0.7
CHAT_MAX_TOKENS=150
```

### Exemplo de Implementação (API Route)

```typescript
// app/api/chat/route.ts
import { NextRequest, NextResponse } from 'next/server'
import { systemPrompt } from '@/lib/casPrompt'

export async function POST(request: NextRequest) {
  const { message, conversationHistory } = await request.json()
  
  // Usar OpenAI ou Anthropic
  const response = await processWithAI({
    systemPrompt,
    userMessage: message,
    history: conversationHistory,
  })
  
  return NextResponse.json({ response })
}
```

### Fallback para Respostas Locais

Se a API falhar, o sistema deve usar as respostas do `CasPersona.ts` como fallback.

