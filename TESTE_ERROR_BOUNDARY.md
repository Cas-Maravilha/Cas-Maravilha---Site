# 🧪 Guia de Teste - Error Boundary

## Como Testar o Error Boundary

### 1. Iniciar o Servidor

Se o servidor não estiver rodando:

```bash
npm run dev
```

O servidor estará disponível em: `http://localhost:3000`

---

### 2. Acessar a Página de Teste

Abra seu navegador e acesse:

```
http://localhost:3000/test-error
```

---

### 3. Testar o Error Boundary

#### Teste 1: Lançar Erro

1. Na página de teste, você verá um botão **"🐛 Lançar Erro"**
2. Clique no botão
3. **Resultado esperado**:
   - O componente verde desaparece
   - O ErrorFallback aparece com:
     - Ícone de alerta vermelho
     - Mensagem "Algo deu errado"
     - Mensagem do erro: "Erro de teste do Error Boundary! 🐛"
     - Botão "Tentar Novamente"

#### Teste 2: Verificar Detalhes do Erro (Desenvolvimento)

1. Com o erro ativo, verifique o console do navegador (F12)
2. **Resultado esperado**:
   - Log: `Error caught by boundary: Error: Erro de teste do Error Boundary! 🐛`
   - Informações completas do erro e stack trace

#### Teste 3: Recuperação

1. Com o erro ativo, clique no botão **"Tentar Novamente"**
2. **Resultado esperado**:
   - O ErrorBoundary reseta
   - O componente verde volta a aparecer
   - O botão muda para "✅ Restaurar Componente"

#### Teste 4: Restaurar Manualmente

1. Com o erro ativo, clique no botão **"✅ Restaurar Componente"**
2. **Resultado esperado**:
   - O estado `shouldThrow` volta para `false`
   - O componente verde aparece novamente
   - O botão muda para "🐛 Lançar Erro"

---

### 4. Testar Error Boundary Global

Para testar o Error Boundary que protege toda a aplicação:

#### Opção A: Criar um componente que falha

1. Crie um componente que lance erro:

```tsx
// components/BuggyTest.tsx
'use client'

export default function BuggyTest() {
  throw new Error('Erro global!')
  return <div>Nunca será renderizado</div>
}
```

2. Use em qualquer página:

```tsx
import BuggyTest from '@/components/BuggyTest'

export default function Page() {
  return <BuggyTest />
}
```

3. **Resultado esperado**:
   - A página inteira mostra o fallback padrão do ErrorBoundary
   - Botões de ação: "Tentar Novamente", "Ir para Início", "Contato"
   - Em desenvolvimento, detalhes do erro são exibidos

#### Opção B: Simular erro em componente existente

1. Modifique temporariamente um componente para lançar erro
2. Acesse a página que usa esse componente
3. Verifique se o ErrorBoundary captura o erro

---

### 5. Verificar Funcionalidades

#### ✅ Checklist de Verificação

- [ ] Página `/test-error` carrega sem erros
- [ ] Botão "Lançar Erro" funciona
- [ ] ErrorFallback aparece quando erro é lançado
- [ ] Mensagem do erro é exibida corretamente
- [ ] Botão "Tentar Novamente" reseta o erro
- [ ] Botão "Restaurar Componente" funciona
- [ ] Console mostra log do erro
- [ ] Em desenvolvimento, detalhes do erro são visíveis
- [ ] Ações de navegação funcionam (se testar fallback global)

---

### 6. Testar em Produção

Para testar como aparece em produção:

```bash
npm run build
npm run start
```

**Diferenças esperadas**:
- Detalhes técnicos do erro NÃO são exibidos
- Apenas mensagem amigável é mostrada
- Stack trace não aparece na UI

---

## 🐛 Troubleshooting

### Problema: Página não carrega

**Solução**: Verifique se o servidor está rodando e se há erros no console

### Problema: Erro não é capturado

**Possíveis causas**:
- Erro está em event handler (precisa try/catch)
- Erro está em código assíncrono (precisa try/catch)
- ErrorBoundary não está envolvendo o componente

**Solução**: Verifique a estrutura do componente e onde o erro está sendo lançado

### Problema: Fallback não aparece

**Solução**: 
- Verifique se o ErrorBoundary está envolvendo o componente
- Verifique se o erro está sendo lançado durante renderização
- Verifique o console para erros do React

---

## 📝 Notas

- Error Boundaries **NÃO** capturam erros em:
  - Event handlers
  - Código assíncrono (setTimeout, promises)
  - Server-side rendering
  - No próprio Error Boundary

- Para esses casos, use `try/catch` tradicional

---

**Boa sorte com os testes! 🚀**

