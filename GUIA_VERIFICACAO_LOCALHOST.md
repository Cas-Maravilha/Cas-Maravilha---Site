# 🧪 Guia de Verificação no Localhost

Este guia ajuda você a verificar todas as funcionalidades do site antes do deploy.

## 📋 Pré-requisitos

1. **Instalar dependências**
   ```bash
   npm install
   ```

2. **Instalar navegadores do Playwright** (para testes E2E)
   ```bash
   npx playwright install
   ```

3. **Configurar variáveis de ambiente**
   - Criar arquivo `.env.local` na raiz do projeto
   - Adicionar `OPENAI_API_KEY=sk-...` (obrigatório para chatbot)

## 🚀 Passo 1: Iniciar o Servidor

```bash
npm run dev
```

Aguarde a mensagem:
```
▲ Next.js 14.2.33
- Local:        http://localhost:3000
```

## ✅ Passo 2: Verificar Rotas Principais

Abra o navegador e acesse cada rota:

### Homepage
- ✅ `http://localhost:3000` - Deve carregar em português
- ✅ `http://localhost:3000/en` - Deve carregar em inglês
- ✅ `http://localhost:3000/pt` - Deve carregar em português

**Verificar:**
- [ ] Página carrega sem erros
- [ ] Título da página está correto
- [ ] Navegação funciona
- [ ] Seções principais estão visíveis
- [ ] Imagens carregam corretamente
- [ ] Animações funcionam

### Páginas de Serviços
- ✅ `http://localhost:3000/servicos/automacao-ia`
- ✅ `http://localhost:3000/servicos/agentes-ia`
- ✅ `http://localhost:3000/servicos/marketing-digital`
- ✅ `http://localhost:3000/servicos/solucoes-personalizadas`

**Verificar:**
- [ ] Página carrega sem erros
- [ ] Conteúdo está completo
- [ ] CTAs funcionam
- [ ] Formulários estão presentes

### Outras Páginas
- ✅ `http://localhost:3000/contato` - Formulário de contato
- ✅ `http://localhost:3000/sobre` - Sobre a empresa
- ✅ `http://localhost:3000/casos` - Casos de sucesso
- ✅ `http://localhost:3000/blog` - Blog
- ✅ `http://localhost:3000/pwa-preview` - Preview PWA

## 🤖 Passo 3: Testar Chatbot

1. **Abrir chatbot**
   - [ ] Botão flutuante aparece na página
   - [ ] Clicar no botão abre o chatbot
   - [ ] Chatbot exibe mensagem inicial

2. **Enviar mensagem**
   - [ ] Digitar mensagem no input
   - [ ] Clicar em enviar ou pressionar Enter
   - [ ] Mensagem aparece na conversa
   - [ ] Bot responde (requer OPENAI_API_KEY)

3. **Qualificar lead**
   - [ ] Fornecer nome, email, empresa
   - [ ] Bot qualifica o lead
   - [ ] Score de qualificação aparece

4. **Fechar chatbot**
   - [ ] Botão X fecha o chatbot
   - [ ] Botão flutuante aparece novamente

## 🧮 Passo 4: Testar Calculadora de ROI

1. **Localizar calculadora**
   - [ ] Calculadora está visível na página
   - [ ] Valores padrão estão preenchidos

2. **Alterar valores**
   - [ ] Slider de horas por semana funciona
   - [ ] Slider de custo por hora funciona
   - [ ] Slider de redução funciona

3. **Verificar cálculos**
   - [ ] Custo mensal atualiza em tempo real
   - [ ] Custo anual atualiza em tempo real
   - [ ] Economia projetada atualiza
   - [ ] ROI percentual atualiza
   - [ ] Payback mostra 6 meses

4. **Trocar moeda**
   - [ ] Seletor de moeda funciona
   - [ ] Valores convertem corretamente

## 📝 Passo 5: Testar Formulário de Contato

1. **Acessar página de contato**
   - [ ] `http://localhost:3000/contato`

2. **Preencher formulário**
   - [ ] Nome (obrigatório)
   - [ ] Email (obrigatório)
   - [ ] Telefone (opcional)
   - [ ] Empresa (opcional)
   - [ ] Mensagem (opcional)

3. **Validar campos**
   - [ ] Email inválido mostra erro
   - [ ] Campos obrigatórios validados

4. **Enviar formulário**
   - [ ] Botão enviar funciona
   - [ ] Mensagem de sucesso aparece
   - [ ] Formulário limpa após envio

## 🌐 Passo 6: Testar Internacionalização

1. **Trocar idioma**
   - [ ] Seletor de idioma no header
   - [ ] Clicar em "EN" muda para inglês
   - [ ] Clicar em "PT" muda para português

2. **Verificar traduções**
   - [ ] Textos mudam de idioma
   - [ ] URLs mantêm locale correto
   - [ ] Navegação funciona em ambos idiomas

## 📱 Passo 7: Testar Responsividade

1. **Mobile (375px)**
   - [ ] Abrir DevTools (F12)
   - [ ] Ativar modo responsivo
   - [ ] Selecionar iPhone 12 ou similar
   - [ ] Verificar layout
   - [ ] Menu mobile funciona
   - [ ] Chatbot funciona em mobile

2. **Tablet (768px)**
   - [ ] Layout adapta corretamente
   - [ ] Navegação funciona

3. **Desktop (1920px)**
   - [ ] Layout completo
   - [ ] Todas as seções visíveis

## 🔌 Passo 8: Testar APIs

### Chat API
```bash
curl -X POST http://localhost:3000/api/chat \
  -H "Content-Type: application/json" \
  -d '{"message": "Olá"}'
```

**Verificar:**
- [ ] Resposta retorna JSON
- [ ] Resposta contém campo `response`
- [ ] Rate limiting funciona (muitas requisições)

### Contact API
```bash
curl -X POST http://localhost:3000/api/contact \
  -H "Content-Type: application/json" \
  -d '{"name": "Teste", "email": "teste@example.com"}'
```

**Verificar:**
- [ ] Resposta de sucesso
- [ ] Validação de email funciona
- [ ] Campos obrigatórios validados

### Exchange Rates API
```bash
curl http://localhost:3000/api/exchange-rates
```

**Verificar:**
- [ ] Retorna taxas de câmbio
- [ ] JSON válido

## 🎨 Passo 9: Verificar Performance

1. **Lighthouse (Chrome DevTools)**
   - [ ] Abrir DevTools (F12)
   - [ ] Ir para aba "Lighthouse"
   - [ ] Executar análise
   - [ ] Verificar scores:
     - Performance > 90
     - Accessibility > 90
     - Best Practices > 90
     - SEO > 90

2. **Network Tab**
   - [ ] Verificar tamanho dos bundles
   - [ ] Verificar tempo de carregamento
   - [ ] Verificar imagens otimizadas

## 🧪 Passo 10: Executar Testes Automatizados

### Testes Unitários
```bash
npm test
```

**Verificar:**
- [ ] Todos os testes passam
- [ ] Coverage > 80%

### Testes E2E (com servidor rodando)
```bash
npm run test:e2e
```

**Verificar:**
- [ ] Todos os testes passam
- [ ] Screenshots de falhas (se houver)

## 🏗️ Passo 11: Verificar Build de Produção

```bash
npm run build
```

**Verificar:**
- [ ] Build completa sem erros
- [ ] Tamanho do bundle otimizado
- [ ] Warnings mínimos

## 📊 Resumo da Verificação

Após completar todos os passos, preencha:

- [ ] Todas as rotas funcionam
- [ ] Chatbot funciona
- [ ] Calculadora de ROI funciona
- [ ] Formulário de contato funciona
- [ ] Internacionalização funciona
- [ ] Responsividade OK
- [ ] APIs funcionam
- [ ] Performance OK
- [ ] Testes passam
- [ ] Build de produção OK

## ⚠️ Problemas Comuns

### Servidor não inicia
- Verificar se porta 3000 está livre
- Limpar cache: `rm -rf .next`
- Reinstalar: `npm install`

### Chatbot não funciona
- Verificar `OPENAI_API_KEY` no `.env.local`
- Verificar console do navegador para erros

### Testes E2E falham
- Verificar se servidor está rodando
- Instalar navegadores: `npx playwright install`

### Build falha
- Verificar erros no console
- Limpar cache: `rm -rf .next`
- Verificar variáveis de ambiente

---

**Última atualização**: $(Get-Date -Format "dd/MM/yyyy HH:mm")

