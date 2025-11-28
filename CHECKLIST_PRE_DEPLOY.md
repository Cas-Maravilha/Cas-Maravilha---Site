# ✅ Checklist de Pré-Deploy

## 🔒 Segurança Crítica (OBRIGATÓRIO)

> **📋 Ordem Recomendada de Consulta:**
> 
> 1. Este documento (**CHECKLIST_PRE_DEPLOY.md**) - Checklist completo
> 2. **[VERIFICACAO_SEGURANCA_CRITICA.md](VERIFICACAO_SEGURANCA_CRITICA.md)** - Verificação de segurança crítica
> 3. **[docs/SECURITY.md](docs/SECURITY.md)** - Detalhes completos de segurança

Antes de cada deploy, **SEMPRE** consulte os documentos acima na ordem recomendada.

### ⚠️ Verificações de Segurança Obrigatórias

- [ ] **API Keys Protegidas**
  - [ ] Nenhuma API key exposta no frontend
  - [ ] `OPENAI_API_KEY` configurada apenas no backend (sem `NEXT_PUBLIC_`)
  - [ ] Verificar: `grep -r "NEXT_PUBLIC_OPENAI" app/ components/ lib/` (não deve retornar resultados)
  - [ ] Verificar: `grep -r "process.env.OPENAI_API_KEY" app/ components/ lib/` (deve retornar apenas em `app/api/`)

- [ ] **Variáveis de Ambiente**
  - [ ] `.env.local` não foi commitado no Git
  - [ ] Todas as variáveis sensíveis configuradas na plataforma de deploy
  - [ ] Nenhuma variável `NEXT_PUBLIC_*` contém credenciais sensíveis

- [ ] **Build de Produção**
  - [ ] Build executado com sucesso: `npm run build`
  - [ ] Nenhuma API key aparece no bundle do cliente
  - [ ] Verificar: `grep -r "sk-" .next/static/chunks/ || echo "✅ OK"`

## 🧪 Testes

- [ ] **Testes Locais**
  - [ ] Servidor de desenvolvimento funciona: `npm run dev`
  - [ ] Build de produção funciona: `npm run build && npm run start`
  - [ ] Nenhum erro no console
  - [ ] Linter passa: `npm run lint`

- [ ] **Funcionalidades Críticas**
  - [ ] Chatbot funciona corretamente
  - [ ] Formulários funcionam
  - [ ] PWA funciona (se aplicável)
  - [ ] Analytics configurado (se aplicável)

## 📦 Build e Análise

- [ ] **Build de Produção**
  ```bash
  npm run build
  ```
  - [ ] Build completa sem erros
  - [ ] Nenhum warning crítico
  - [ ] Tamanho do bundle dentro do esperado

- [ ] **Análise de Bundle** (Opcional)
  ```bash
  npm run analyze
  ```
  - [ ] Verificar tamanhos dos chunks
  - [ ] Identificar possíveis otimizações

## 🌐 Configuração de Deploy

### Variáveis de Ambiente em Produção

Certifique-se de configurar todas as variáveis na plataforma de deploy:

#### Obrigatórias
- [ ] `OPENAI_API_KEY` - Chave da API OpenAI (sem `NEXT_PUBLIC_`)

#### Opcionais (mas recomendadas)
- [ ] `UPSTASH_REDIS_REST_URL` - Para rate limiting distribuído
- [ ] `UPSTASH_REDIS_REST_TOKEN` - Token do Upstash
- [ ] `RATE_LIMIT_MAX_REQUESTS` - Limite de requisições (padrão: 10)
- [ ] `RATE_LIMIT_WINDOW_MS` - Janela de tempo (padrão: 60000ms)
- [ ] `ALLOWED_ORIGIN` - Origem permitida (se usar validação)
- [ ] `NEXT_PUBLIC_SITE_URL` - URL do site (pública)
- [ ] `NEXT_PUBLIC_GA_MEASUREMENT_ID` - Google Analytics (pública)
- [ ] `NEXT_PUBLIC_FB_PIXEL_ID` - Facebook Pixel (pública)
- [ ] `VAPID_PRIVATE_KEY` - Chave privada VAPID (push notifications)
- [ ] `NEXT_PUBLIC_VAPID_PUBLIC_KEY` - Chave pública VAPID (pública, OK expor)

### Plataformas Recomendadas

- [ ] **Vercel** (Recomendado)
  - [ ] Projeto conectado
  - [ ] Variáveis de ambiente configuradas
  - [ ] Domínio configurado (se aplicável)

- [ ] **Netlify**
  - [ ] Site configurado
  - [ ] Variáveis de ambiente configuradas
  - [ ] Build settings corretos

- [ ] **AWS Amplify**
  - [ ] App configurado
  - [ ] Variáveis de ambiente configuradas
  - [ ] Build settings corretos

## 🔍 Verificação Pós-Deploy

Após o deploy, verificar:

- [ ] Site carrega corretamente
- [ ] Chatbot funciona
- [ ] Formulários funcionam
- [ ] Analytics está coletando dados (se configurado)
- [ ] Console do navegador sem erros críticos
- [ ] Performance aceitável (Lighthouse)

## 📚 Documentação de Referência

### Segurança
- **[VERIFICACAO_SEGURANCA_CRITICA.md](VERIFICACAO_SEGURANCA_CRITICA.md)** - Verificação completa de segurança
- **[docs/SECURITY.md](docs/SECURITY.md)** - Guia completo de segurança
- **[docs/ADVANCED_SECURITY_SETUP.md](docs/ADVANCED_SECURITY_SETUP.md)** - Configuração avançada

### Configuração
- **[CONFIGURAR_ENV.md](CONFIGURAR_ENV.md)** - Guia de variáveis de ambiente
- **[GUIA_RAPIDO_CONFIGURACAO.md](GUIA_RAPIDO_CONFIGURACAO.md)** - Configuração rápida

### Testes
- **[GUIA_VERIFICACAO_LOCALHOST.md](GUIA_VERIFICACAO_LOCALHOST.md)** - Verificação completa
- **[VERIFICACAO_COMPLETA.md](VERIFICACAO_COMPLETA.md)** - Relatório de verificação

## 🚨 Ações Imediatas em Caso de Problema

### Se encontrar API key exposta:

1. **Remover imediatamente** do código
2. **Mover para backend** (`app/api/chat/route.ts`)
3. **Atualizar variável de ambiente** (remover `NEXT_PUBLIC_`)
4. **Revogar a API key** exposta e criar uma nova
5. **Verificar logs** para ver se a key foi comprometida
6. **NÃO fazer deploy** até resolver o problema

### Se build falhar:

1. Verificar erros no console
2. Verificar variáveis de ambiente
3. Verificar dependências: `npm install`
4. Limpar cache: `rm -rf .next node_modules && npm install`
5. Tentar build novamente

## ✅ Checklist Rápido (Copy-Paste)

```markdown
## Pré-Deploy - [Data]

### Segurança
- [ ] Verificado: VERIFICACAO_SEGURANCA_CRITICA.md
- [ ] Nenhuma API key exposta no frontend
- [ ] Variáveis de ambiente configuradas

### Build
- [ ] `npm run build` executado com sucesso
- [ ] Nenhum erro crítico
- [ ] Linter passa

### Deploy
- [ ] Variáveis configuradas na plataforma
- [ ] Deploy realizado
- [ ] Site funcionando após deploy

### Pós-Deploy
- [ ] Site carrega corretamente
- [ ] Funcionalidades críticas testadas
- [ ] Console sem erros
```

---

**Última atualização:** Janeiro 2024  
**Versão:** 1.0.0

