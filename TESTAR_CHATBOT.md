# 🧪 Como Testar o Chatbot

## ✅ Verificação Rápida

### 1. Servidor Rodando

O servidor deve estar rodando em: **http://localhost:3000**

Se não estiver, execute:
```bash
npm run dev
```

### 2. Acessar o Site

1. Abra seu navegador
2. Acesse: **http://localhost:3000**
3. Você verá a homepage do site

### 3. Abrir o Chatbot

1. Procure pelo **botão de chat** no canto inferior direito da tela
2. É um botão circular com ícone de mensagem (💬)
3. Clique nele para abrir o chatbot

### 4. Testar o Chatbot

#### Teste Básico
- Digite: "Olá" ou "Oi"
- O chatbot deve responder com uma saudação

#### Teste de Qualificação de Lead
- Digite: "Preciso de automação"
- O chatbot deve fazer perguntas para qualificar o lead

#### Teste com API (se configurada)
- Se você configurou a `OPENAI_API_KEY`, o chatbot usará IA
- Caso contrário, usará respostas locais (fallback)

## 🔍 Verificar se a API está Funcionando

### No Console do Navegador (F12)

1. Abra o DevTools (F12)
2. Vá na aba **Network**
3. Envie uma mensagem no chatbot
4. Procure por requisições para `/api/chat`
5. Se aparecer **200 OK**, a API está funcionando!

### Verificar Logs do Servidor

No terminal onde o servidor está rodando, você verá:
- ✅ Requisições bem-sucedidas
- ❌ Erros (se houver)
- 📊 Métricas de rate limiting

## 🐛 Problemas Comuns

### Chatbot não aparece
- Verifique se o JavaScript está habilitado
- Recarregue a página (Ctrl+F5)
- Verifique o console do navegador (F12) para erros

### "Erro ao processar mensagem"
- Verifique se `OPENAI_API_KEY` está configurada no `.env.local`
- Verifique os logs do servidor
- O sistema deve usar fallback local se a API falhar

### Rate Limit (429)
- Você excedeu o limite de requisições
- Aguarde 1 minuto e tente novamente
- Ou configure rate limiting distribuído

## 📊 Testar Funcionalidades Avançadas

### Rate Limiting
1. Faça 11 requisições rapidamente
2. A 11ª deve retornar erro 429
3. Aguarde 1 minuto e tente novamente

### Monitoramento
1. Acesse: **http://localhost:3000/api/monitoring/stats**
2. Veja as estatísticas da API

### Autenticação (se habilitada)
1. Configure `API_AUTH_REQUIRED=true` no `.env.local`
2. Tente usar a API sem header `x-api-key`
3. Deve retornar erro 401
4. Adicione header: `x-api-key: sua-chave`

## ✅ Checklist de Teste

- [ ] Servidor iniciado (`npm run dev`)
- [ ] Site acessível (http://localhost:3000)
- [ ] Botão de chat visível
- [ ] Chatbot abre ao clicar
- [ ] Mensagens são enviadas
- [ ] Respostas são recebidas
- [ ] API funciona (se configurada)
- [ ] Fallback funciona (se API falhar)

## 🎯 Próximos Passos

Após testar:
1. Configure rate limiting distribuído (se necessário)
2. Configure monitoramento e alertas
3. Configure autenticação por API key (se necessário)
4. Veja `docs/ADVANCED_SECURITY_SETUP.md` para mais opções

