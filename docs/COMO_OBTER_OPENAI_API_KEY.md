# 🔑 Como Obter sua OpenAI API Key

## 📋 Passo a Passo

### 1. Criar Conta na OpenAI

1. Acesse: [https://platform.openai.com/](https://platform.openai.com/)
2. Clique em **"Sign up"** para criar uma conta
3. Ou faça **"Log in"** se já tiver conta

### 2. Acessar a Área de API Keys

1. Após fazer login, clique no seu **perfil** (canto superior direito)
2. Selecione **"API keys"** ou **"View API keys"**
3. Ou acesse diretamente: [https://platform.openai.com/api-keys](https://platform.openai.com/api-keys)

### 3. Criar uma Nova API Key

1. Clique em **"Create new secret key"**
2. Dê um nome descritivo (ex: "Cas Maravilha - Site")
3. Clique em **"Create secret key"**
4. **⚠️ IMPORTANTE**: Copie a chave imediatamente! Ela só será mostrada uma vez.

### 4. Configurar no Projeto

1. Abra o arquivo `.env.local` na raiz do projeto
2. Substitua `sk-sua-chave-openai-aqui` pela chave que você copiou:

```env
OPENAI_API_KEY=sk-proj-abc123def456ghi789jkl012mno345pqr678stu901vwx234yz
```

3. Salve o arquivo
4. Reinicie o servidor (`npm run dev`)

## 🔒 Segurança

- ✅ **NUNCA** compartilhe sua API key
- ✅ **NUNCA** commite o arquivo `.env.local` no Git
- ✅ **NUNCA** exponha a chave no frontend
- ✅ Use apenas no servidor (backend)

## 💰 Custos

A OpenAI cobra por uso da API. Modelos recomendados:

- **gpt-4o-mini**: Mais econômico, recomendado para este projeto
- **gpt-4**: Mais caro, mas mais poderoso

### Configurar Limite de Gastos

1. Acesse: [https://platform.openai.com/account/billing/limits](https://platform.openai.com/account/billing/limits)
2. Configure um **hard limit** ou **soft limit**
3. Recomendado: Começar com um limite baixo para testes

## 🧪 Testar se Está Funcionando

Após configurar, inicie o servidor:

```bash
npm run dev
```

E teste o chatbot no site. Se funcionar, a API key está configurada corretamente!

## ❓ Problemas Comuns

### "API key não configurada"
- Verifique se o arquivo `.env.local` existe
- Verifique se a variável está escrita corretamente: `OPENAI_API_KEY=sk-...`
- Reinicie o servidor após alterar

### "Insufficient quota"
- Você atingiu o limite de créditos
- Adicione créditos em: [https://platform.openai.com/account/billing](https://platform.openai.com/account/billing)

### "Invalid API key"
- Verifique se copiou a chave completa
- Verifique se não há espaços extras
- Gere uma nova chave se necessário

## 📚 Mais Informações

- [Documentação OpenAI](https://platform.openai.com/docs)
- [Preços da API](https://openai.com/api/pricing/)
- [Guia de Segurança](https://help.openai.com/en/articles/5112595-best-practices-for-api-key-safety)

