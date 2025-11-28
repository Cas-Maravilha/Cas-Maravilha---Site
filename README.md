# CASMARAVILHA - Site Institucional

Site institucional da **CASMARAVILHA**, agência especializada em automação de processos com IA, criação de agentes de IA personalizados e soluções de marketing digital inteligente em Angola.

## 🚀 Sobre o Projeto

O site apresenta os serviços da CASMARAVILHA com foco em transformar processos empresariais através de inteligência artificial e automação. Desenvolvido com Next.js 16, oferece uma experiência moderna, responsiva e otimizada para todos os dispositivos.

## ✨ Funcionalidades Principais

### 🎯 Serviços Oferecidos
- **Automação de Processos com IA**: RPA, workflows inteligentes e integração de sistemas
- **Agentes de IA Personalizados**: Chatbots inteligentes, assistentes virtuais e análise preditiva
- **Marketing Digital Inteligente**: Campanhas automatizadas, análise de dados avançada e SEO com IA
- **Soluções Personalizadas**: Apps, SaaS e CRM customizados

### 🎨 Recursos do Site
- ✅ **PWA (Progressive Web App)**: Instalável em dispositivos móveis e funciona offline
- ✅ **Dark Mode**: Tema escuro com persistência de preferência
- ✅ **Animações Fluidas**: Animações suaves com Framer Motion
- ✅ **Design Responsivo**: Mobile-first, otimizado para todos os tamanhos de tela
- ✅ **Otimizações para Angola 🇦🇴**: Carregamento adaptativo baseado na qualidade de conexão
- ✅ **Suporte Multi-moeda 💱**: Visualização de valores em 10 moedas (AOA, USD, EUR, GBP, ZAR, etc.)
- ✅ **Taxas de Câmbio em Tempo Real**: Integração com APIs de câmbio para atualização automática
- ✅ **Localização Completa (i18n)**: Suporte a múltiplos idiomas (Português, Inglês)
- ✅ **Chatbot Integrado**: Assistente virtual para atendimento ao cliente com qualificação de leads
- ✅ **Formulários Multi-step**: Formulários interativos e otimizados
- ✅ **Formulários Offline**: Salvamento automático quando offline com sincronização posterior
- ✅ **Push Notifications**: Sistema completo de notificações push
- ✅ **Calculadora de ROI**: Ferramenta interativa para calcular retorno sobre investimento
- ✅ **Vídeos de Casos de Sucesso**: Demonstrações visuais dos resultados
- ✅ **Sandbox Interativo**: Demonstração técnica das soluções
- ✅ **Hero Video/Image**: Vídeo otimizado para desktop, imagem para mobile
- ✅ **Gestos Swipe**: Suporte a gestos swipe em carrosséis mobile
- ✅ **Error Boundaries**: Tratamento robusto de erros
- ✅ **Analytics Integrado**: Vercel Analytics e Speed Insights
- ✅ **Sentry Integration**: Rastreamento de erros em produção

## 🛠️ Tecnologias Utilizadas

### Core
- **Next.js 16**: Framework React com App Router
- **React 18**: Biblioteca JavaScript para interfaces
- **TypeScript 5.3**: Tipagem estática para JavaScript

### Estilização
- **Tailwind CSS**: Framework CSS utility-first
- **Framer Motion**: Biblioteca de animações para React

### Ícones e UI
- **Lucide React**: Biblioteca de ícones moderna

### Funcionalidades
- **OpenAI API**: Integração para chatbot inteligente
- **Service Worker**: Cache e funcionalidade offline (PWA)
- **Zustand**: Gerenciamento de estado global
- **react-use**: Hooks utilitários (detecção de rede para otimizações)
- **next-intl**: Internacionalização completa
- **IndexedDB**: Armazenamento local para formulários offline
- **Web Push API**: Push notifications
- **Playwright**: Testes end-to-end
- **Jest**: Testes unitários
- **Storybook**: Documentação e visualização de componentes
- **Husky**: Git hooks para qualidade de código
- **lint-staged**: Linting automático antes de commits

## 📁 Estrutura do Projeto

```
├── app/                      # Páginas e rotas (App Router)
│   ├── [locale]/             # Rotas com internacionalização
│   │   ├── page.tsx          # Homepage
│   │   ├── blog/             # Páginas do blog
│   │   ├── casos/            # Casos de sucesso
│   │   ├── contato/          # Página de contato
│   │   ├── servicos/         # Páginas de serviços
│   │   │   ├── automacao-ia/
│   │   │   ├── agentes-ia/
│   │   │   ├── marketing-digital/
│   │   │   └── solucoes-personalizadas/
│   │   └── sobre/            # Sobre a empresa
│   ├── api/                  # API Routes
│   │   ├── chat/             # Endpoint do chatbot (OpenAI)
│   │   ├── contact/          # Endpoint de formulário de contato
│   │   ├── exchange-rates/   # Taxas de câmbio em tempo real
│   │   └── push/             # Push notifications
│   │       ├── subscribe/    # Registrar subscription
│   │       ├── send/         # Enviar notificação
│   │       └── test/         # Testar sistema
│   ├── pwa-preview/          # Preview do PWA
│   ├── offline/              # Página offline
│   ├── test-error/           # Página de teste de erros
│   ├── layout.tsx            # Layout raiz
│   ├── register-sw.ts        # Registro do Service Worker
│   └── globals.css           # Estilos globais
├── components/               # Componentes React reutilizáveis
│   ├── ChatBot.tsx           # Chatbot integrado
│   ├── ChatBotClient.tsx     # Cliente do chatbot
│   ├── DataVisualization.tsx # Visualização de dados
│   ├── FloatingCTA.tsx       # CTA flutuante
│   ├── Header.tsx            # Cabeçalho
│   ├── Footer.tsx            # Rodapé
│   ├── ROICalculator.tsx     # Calculadora de ROI
│   ├── Sandbox.tsx           # Demonstração interativa
│   ├── MultiStepForm.tsx     # Formulário multi-etapas
│   ├── HeroVideo.tsx         # Hero com vídeo/imagem
│   ├── SwipeableCarousel.tsx # Carrossel com gestos
│   ├── ErrorBoundary.tsx     # Tratamento de erros
│   └── ...                   # Outros componentes
├── docs/                     # Documentação completa do projeto
├── hooks/                    # Custom hooks React
│   ├── useCurrency.ts        # Hook para moedas
│   ├── useExchangeRates.ts   # Hook para taxas de câmbio
│   ├── useLocaleConfig.ts    # Hook para configuração de locale
│   ├── useOfflineForm.ts     # Hook para formulários offline
│   └── ...                   # Outros hooks
├── lib/                      # Utilitários e helpers
│   ├── casPrompt.ts          # System prompt do chatbot
│   ├── localeConfig.ts       # Configuração de locales
│   ├── offlineForms.ts       # Gerenciamento de formulários offline
│   ├── pushSubscriptions.ts  # Gerenciamento de push subscriptions
│   └── ...                   # Outros utilitários
├── stores/                   # Estado global (Zustand)
│   └── chatStore.ts          # Store do chatbot
├── types/                    # Definições de tipos TypeScript
├── __tests__/                # Testes unitários
├── e2e/                      # Testes end-to-end (Playwright)
├── public/                   # Arquivos estáticos
│   ├── icons/                # Ícones PWA
│   ├── images/               # Imagens
│   ├── videos/               # Vídeos
│   ├── manifest.json         # Manifest PWA
│   └── sw.js                 # Service Worker
├── scripts/                  # Scripts utilitários
│   ├── *.ps1                 # Scripts PowerShell
│   ├── *.js                  # Scripts Node.js
│   └── *.md                  # Documentação dos scripts
└── messages/                 # Traduções (i18n)
    ├── pt.json               # Português
    └── en.json               # Inglês
```

## 🚀 Como Iniciar

### Pré-requisitos
- Node.js 18+ instalado
- npm ou yarn
- Git (para clonar o repositório)

### Instalação

1. Clone o repositório:
```bash
git clone <url-do-repositorio>
cd "Cas Maravilha - Site"
```

2. Instale as dependências:
```bash
npm install
```

3. Instale os navegadores do Playwright (para testes E2E):
```bash
npx playwright install
```

4. Configure as variáveis de ambiente:
```bash
# Um arquivo .env.local já foi criado com todas as configurações
# Edite o arquivo .env.local e preencha seus valores:

# OBRIGATÓRIO:
OPENAI_API_KEY=sk-sua-chave-aqui

# OPCIONAL - Rate Limiting Distribuído (Upstash):
UPSTASH_REDIS_REST_URL=https://seu-redis.upstash.io
UPSTASH_REDIS_REST_TOKEN=seu-token

# OPCIONAL - Redis Tradicional:
# REDIS_URL=redis://localhost:6379
```

**📋 Referência Completa**: Veja `.env.local.example` para todas as opções disponíveis.

**⚠️ IMPORTANTE**: 
- Nunca exponha API keys no frontend
- Use apenas variáveis de ambiente sem o prefixo `NEXT_PUBLIC_` para chaves sensíveis
- O arquivo `.env.local` está no `.gitignore` e não será versionado

5. Execute o servidor de desenvolvimento:
```bash
npm run dev
```

6. Acesse o site em: `http://localhost:3000`

### Scripts Disponíveis

#### Desenvolvimento
- `npm run dev`: Inicia o servidor de desenvolvimento
- `npm run dev:clean`: Inicia o servidor limpando cache (.next)
- `npm run dev:safe`: Inicia o servidor com verificação de porta e processos
- `npm run dev:auto`: Inicia o servidor automaticamente (PowerShell)
- `npm run dev:kill`: Mata todos os processos Node.js em execução

#### Build e Produção
- `npm run build`: Gera a build de produção
- `npm run start`: Inicia o servidor de produção
- `npm run analyze`: Analisa o tamanho dos bundles

#### Qualidade de Código
- `npm run lint`: Executa o linter

#### Testes
- `npm test`: Executa testes unitários (Jest)
- `npm run test:watch`: Executa testes em modo watch
- `npm run test:coverage`: Executa testes com relatório de cobertura
- `npm run test:e2e`: Executa testes end-to-end (Playwright)
- `npm run test:e2e:ui`: Executa testes E2E com interface gráfica
- `npm run test:e2e:debug`: Executa testes E2E em modo debug
- `npm run test:all`: Executa todos os testes (unitários + E2E)
- `npm run test-mobile`: Testa funcionalidades móveis
- `npm run test-endpoints`: Testa endpoints da API

#### Storybook
- `npm run storybook`: Inicia o Storybook (porta 6006)
- `npm run build-storybook`: Gera build do Storybook

#### Utilitários
- `npm run generate-vapid-keys`: Gera chaves VAPID para push notifications

### 📚 Guias Rápidos

- **[GUIA_VERIFICACAO_LOCALHOST.md](GUIA_VERIFICACAO_LOCALHOST.md)**: Guia completo para verificar todas as funcionalidades no localhost
- **[START_SERVER.md](START_SERVER.md)**: Guia rápido para iniciar o servidor
- **[VERIFICACAO_COMPLETA.md](VERIFICACAO_COMPLETA.md)**: Relatório completo de verificação do projeto

## 📱 PWA (Progressive Web App)

O site é um PWA completo, permitindo:
- Instalação em dispositivos móveis
- Funcionamento offline (cache de páginas principais)
- Ícones personalizados na home screen
- Experiência app-like

### Configuração PWA
- Manifest: `public/manifest.json`
- Service Worker: `public/sw.js`
- Ícones: `public/icons/`

## 🎨 Design System

### Cores Principais
- **Primary**: Roxo/Violeta (#8B5CF6)
- **Secondary**: Ciano (#06B6D4)
- **Accent**: Verde/Teal
- **Tertiary**: Gradientes personalizados

### Tipografia
- **Headlines**: Poppins (Bold 700)
- **Body Text**: Inter (Regular 400, Medium 500)
- **Bold Text**: Inter (Bold 700, Extra Bold 800)

### Breakpoints Responsivos
- `xs`: 360px - Mobile pequeno
- `sm`: 640px - Mobile grande
- `md`: 768px - Tablet
- `lg`: 1024px - Desktop pequeno
- `xl`: 1280px - Desktop médio

## 🔧 Configurações Importantes

### Next.js Config
O projeto está configurado com:
- React Strict Mode ativado
- Otimização de imagens
- Domínios permitidos para imagens externas
- Internacionalização com next-intl
- Service Worker para PWA
- Bundle analyzer para otimização

### TypeScript
- Strict mode ativado
- Path aliases configurados (`@/*` aponta para raiz)
- Tipos para Node.js e React incluídos

## 🔍 SEO e Acessibilidade

O site está otimizado para mecanismos de busca e acessibilidade:

### ✅ Otimizações SEO Implementadas

- **Metadata Dinâmica**: Títulos, descrições e keywords configurados
- **Open Graph**: Tags para compartilhamento em redes sociais
- **Twitter Cards**: Cards otimizados para Twitter
- **Schema.org Structured Data**: Dados estruturados JSON-LD para rich snippets
- **Canonical URLs**: URLs canônicas para evitar conteúdo duplicado
- **Robots Meta**: Configuração otimizada para indexação
- **Sitemap**: Estrutura otimizada para crawlers

### ✅ Melhorias de Acessibilidade

- **Skip Links**: Link para pular para conteúdo principal
- **ARIA Labels**: Atributos semânticos para leitores de tela
- **Idioma**: Configurado para `pt-AO` (Angola)
- **Contraste**: Cores seguem padrões WCAG AA
- **Navegação por Teclado**: Suporte completo a navegação via teclado

### 🧪 Validação de Dados Estruturados

Após o deploy, valide os dados estruturados usando:

1. **Google Rich Results Test**
   - URL: https://search.google.com/test/rich-results
   - Testa se os dados estruturados são detectados corretamente
   - Mostra como o site aparecerá nos resultados de busca

2. **Schema.org Validator**
   - URL: https://validator.schema.org/
   - Valida a sintaxe e estrutura do JSON-LD
   - Verifica se está de acordo com o Schema.org

3. **Google Search Console**
   - URL: https://search.google.com/search-console
   - Verifica se os dados estruturados são detectados após indexação
   - Monitora erros e avisos de dados estruturados
   - Acompanha o desempenho nos resultados de busca

### 📋 Checklist de Validação

- [ ] Testar com Google Rich Results Test
- [ ] Validar com Schema.org Validator
- [ ] Verificar no Google Search Console
- [ ] Confirmar que imagens OG estão acessíveis (`/og-image.jpg`)
- [ ] Confirmar que imagem Twitter está acessível (`/twitter-image.jpg`)
- [ ] Verificar que logo está acessível (`/logo.png`)

## 🔌 APIs Disponíveis

O projeto inclui várias APIs para funcionalidades avançadas:

### `/api/chat` (POST)
**Descrição**: Endpoint do chatbot com integração OpenAI
- Qualificação automática de leads
- Histórico de conversa
- Rate limiting (10 req/min por IP)
- Validação de entrada

**Body**:
```json
{
  "message": "Olá, preciso de ajuda",
  "history": []
}
```

### `/api/contact` (POST)
**Descrição**: Endpoint para formulários de contato
- Validação de dados
- Suporte a formulários offline
- Pronto para integração com banco de dados/email

**Body**:
```json
{
  "name": "João Silva",
  "email": "joao@example.com",
  "phone": "+244 923 456 789",
  "company": "Empresa XYZ",
  "message": "Mensagem de contato"
}
```

### `/api/exchange-rates` (GET)
**Descrição**: Taxas de câmbio em tempo real
- Suporte a múltiplas moedas
- Cache para otimização
- Atualização automática

**Response**:
```json
{
  "rates": {
    "USD": 1.0,
    "AOA": 830.5,
    "EUR": 0.92
  },
  "lastUpdated": "2024-01-01T00:00:00Z"
}
```

### `/api/push/subscribe` (POST)
**Descrição**: Registrar subscription para push notifications
- Persistência de subscriptions
- Validação de VAPID keys

### `/api/push/send` (POST)
**Descrição**: Enviar push notifications
- Envio para todos ou subscription específica
- Remoção automática de subscriptions inválidas

### `/api/push/test` (GET)
**Descrição**: Verificar status do sistema de push
- Estatísticas de subscriptions
- Configuração atual

**📖 Documentação Completa**: Veja [docs/API_INTEGRATION.md](docs/API_INTEGRATION.md) para mais detalhes.

## 🔒 Segurança

O projeto implementa medidas robustas de segurança para proteger a API:

### ✅ Medidas Implementadas

- **API Keys no Backend**: Chaves sensíveis armazenadas apenas no servidor
- **Rate Limiting**: Proteção contra abuso (10 req/min por IP)
- **Rate Limiting Distribuído**: Suporte a Redis/Upstash para múltiplas instâncias
- **Validação de Origem**: Bloqueio de requisições não autorizadas
- **Sanitização de Inputs**: Validação e limpeza de todos os dados de entrada
- **Validação de Tamanho**: Limites para mensagens e histórico
- **Monitoramento e Alertas**: Sistema completo de métricas e notificações
- **Autenticação por API Key**: Suporte a API keys por cliente (opcional)

### 📋 Documentação de Segurança

Para detalhes completos, consulte: **[docs/SECURITY.md](docs/SECURITY.md)**

> **🔒 SEGURANÇA CRÍTICA - ANTES DO DEPLOY**
> 
> **⚠️ NUNCA use `NEXT_PUBLIC_` para variáveis que contenham API keys ou credenciais sensíveis.**
> 
> ```typescript
> // ❌ ERRADO - Expõe no cliente
> const apiKey = process.env.NEXT_PUBLIC_OPENAI_API_KEY
> 
> // ✅ CORRETO - Apenas no backend
> const apiKey = process.env.OPENAI_API_KEY // Sem NEXT_PUBLIC_
> ```
> 
> **Verificação Completa:** Consulte **[VERIFICACAO_SEGURANCA_CRITICA.md](VERIFICACAO_SEGURANCA_CRITICA.md)** antes de fazer deploy.

## 📚 Storybook

O projeto inclui Storybook para visualização e documentação de componentes.

### Iniciar Storybook
```bash
npm run storybook
```

Acesse em: `http://localhost:6006`

### Build do Storybook
```bash
npm run build-storybook
```

### Componentes Documentados
- ROICalculator
- ServiceHero
- HowItWorks
- DataVisualization

**📖 Guia Completo**: Veja [docs/STORYBOOK_GUIDE.md](docs/STORYBOOK_GUIDE.md) para mais informações.

## 📚 Documentação Adicional

### 📋 Guias Rápidos (Raiz do Projeto)

- **[CHECKLIST_PRE_DEPLOY.md](CHECKLIST_PRE_DEPLOY.md)**: ✅ Checklist completo de pré-deploy (OBRIGATÓRIO antes de cada deploy)
- **[VERIFICACAO_SEGURANCA_CRITICA.md](VERIFICACAO_SEGURANCA_CRITICA.md)**: 🔒 Verificação de segurança crítica
- **[GUIA_VERIFICACAO_LOCALHOST.md](GUIA_VERIFICACAO_LOCALHOST.md)**: 🧪 Guia completo para verificar todas as funcionalidades no localhost
- **[START_SERVER.md](START_SERVER.md)**: 🚀 Guia rápido para iniciar o servidor
- **[VERIFICACAO_COMPLETA.md](VERIFICACAO_COMPLETA.md)**: 🔍 Relatório completo de verificação do projeto
- **[CONFIGURAR_ENV.md](CONFIGURAR_ENV.md)**: ⚙️ Guia de configuração de variáveis de ambiente
- **[QUICK_START.md](QUICK_START.md)**: ⚡ Início rápido do projeto

### 📖 Documentação Técnica (pasta `docs/`)

#### 🔒 Segurança e Qualidade
- **ESTRUTURA_DOCUMENTOS_SEGURANCA.md**: 📚 Visão geral e estrutura dos documentos de segurança
- **SECURITY.md**: Guia completo de segurança e proteção da API
- **ADVANCED_SECURITY_SETUP.md**: Configuração avançada de segurança
- **SECURITY_IMPLEMENTATION_SUMMARY.md**: Resumo da implementação de segurança
- **TYPE_SAFETY.md**: Guia de type safety aprimorado com TypeScript
- **ERROR_BOUNDARIES.md**: Guia de tratamento de erros com Error Boundaries

#### 🏗️ Arquitetura e Estado
- **STATE_MANAGEMENT.md**: Guia de gerenciamento de estado com Zustand
- **COMPONENT_DOCUMENTATION.md**: Documentação completa de componentes
- **API_INTEGRATION.md**: Guia de integração com APIs

#### 🌍 Internacionalização e Localização
- **I18N_LOCALIZACAO.md**: Guia completo de localização (i18n)
- **LOCALE_CONFIG.md**: Configurações específicas por locale (moeda, telefone, data)

#### 💱 Moedas e Câmbio
- **MULTI_MOEDA.md**: Guia completo de suporte multi-moeda
- **API_CAMBIO.md**: Integração com API de câmbio em tempo real

#### 🇦🇴 Otimizações para Angola
- **OTIMIZACOES_ANGOLA.md**: Otimizações de conectividade para Angola

#### ♿ Acessibilidade e SEO
- **ACCESSIBILITY_WCAG.md**: Guia completo de acessibilidade WCAG 2.1
- **SEO_VALIDATION_GUIDE.md**: Guia completo de SEO e validação de dados estruturados
- **PERFORMANCE_SEO_AVANCADO.md**: Otimizações avançadas de performance e SEO

#### 🧪 Testes e QA
- **TESTING_GUIDE.md**: Guia completo de testes
- **TESTING_SETUP.md**: Configuração de ambiente de testes
- **TESTES_E_QA.md**: Estratégias de testes e QA
- **TESTING_STATUS.md**: Status atual dos testes

#### 📱 PWA e Offline
- **PWA_SETUP_COMPLETE.md**: Guia de configuração PWA
- **PWA_TESTING_GUIDE.md**: Guia de testes PWA
- **OFFLINE_FORMS_IMPLEMENTATION.md**: Implementação de formulários offline
- **PUSH_NOTIFICATIONS.md**: Guia de push notifications

#### 🎨 Design e UI
- **RESPONSIVE_DESIGN.md**: Guia de design responsivo
- **TIPOGRAFIA_ICONOGRAFIA.md**: Guia de tipografia e ícones
- **IDENTIDADE_VISUAL.md**: Identidade visual do projeto
- **FRAMER_MOTION_OTIMIZACAO.md**: Otimizações com Framer Motion

#### 📚 Storybook
- **STORYBOOK_GUIDE.md**: Guia completo do Storybook
- **STORYBOOK_ADVANCED.md**: Recursos avançados do Storybook

#### 🚀 Performance e Otimização
- **CODE_SPLITTING_LAZY_LOADING.md**: Code splitting e lazy loading
- **OTIMIZACAO_IMAGENS.md**: Otimização de imagens
- **FEATURES_IMPLEMENTED.md**: Lista completa de funcionalidades implementadas

#### 🔧 Configuração e Setup
- **SETUP_COMPLETO.md**: Setup completo do projeto
- **IMPLEMENTACAO_COMPLETA.md**: Resumo de implementações
- **COMO_OBTER_OPENAI_API_KEY.md**: Como obter chave da API OpenAI
- **ANALYTICS_ENV_VARS.md**: Variáveis de ambiente para analytics
- **COMO_OBTER_IDS_ANALYTICS.md**: Como obter IDs de analytics

#### 📊 Analytics e Monitoramento
- **CUSTOM_ANALYTICS.md**: Analytics customizado
- **SENTRY_ERROR_TRACKING.md**: Rastreamento de erros com Sentry

#### 🗄️ Banco de Dados
- **INTEGRACAO_BANCO_DADOS.md**: Guia de integração com banco de dados

#### 🎬 Conteúdo
- **CONTEUDO_INTERATIVO.md**: Guia de conteúdo interativo
- **SERVICOS_COMPONENTES.md**: Componentes de serviços
- **VIDEOS_THUMBNAILS.md**: Guia de vídeos e thumbnails
- **ATUALIZACAO_SERVICOS.md**: Como atualizar serviços

#### 🤖 IA e Chatbot
- **CAS_SYSTEM_PROMPT.md**: System prompt do chatbot CAS

#### 🔧 Troubleshooting
- **NEXT_INTL_TROUBLESHOOTING.md**: Solução de problemas com next-intl
- **ROUTING_404_FIX.md**: Correção de rotas 404
- **TROUBLESHOOTING_LOCK.md**: Solução de problemas de lock
- **MIDDLEWARE_WARNING.md**: Avisos do middleware

## 🧪 Testes

O projeto inclui uma suíte completa de testes para garantir qualidade e confiabilidade.

### Testes Unitários (Jest)

```bash
# Executar todos os testes
npm test

# Executar testes em modo watch
npm run test:watch

# Executar testes com coverage
npm run test:coverage
```

**Status dos Testes:**
- ✅ `localeConfig.test.ts` - 14 testes passando
- ✅ `example.test.tsx` - 1 teste passando
- ✅ `ROICalculator.test.tsx` - 22 testes passando

**Cobertura de Testes:**
- Formatação de locale (telefone, data, moeda)
- Componentes principais (ROICalculator)
- Utilitários e helpers

### Testes End-to-End (Playwright)

```bash
# Executar testes E2E
npm run test:e2e

# Executar com interface gráfica
npm run test:e2e:ui

# Executar em modo debug
npm run test:e2e:debug
```

**Testes E2E Disponíveis:**
- ✅ `homepage.spec.ts` - Carregamento e navegação da homepage
- ✅ `chatbot.spec.ts` - Funcionalidade do chatbot
- ✅ `navigation.spec.ts` - Navegação entre páginas
- ✅ `multistep-form.spec.ts` - Formulário multi-etapas

**Requisitos:**
- Servidor de desenvolvimento rodando (`npm run dev`)
- Navegadores do Playwright instalados (`npx playwright install`)

### Testes de API

```bash
# Testar endpoints da API
npm run test-endpoints
```

**Endpoints Testados:**
- `/api/chat` - Chatbot com OpenAI
- `/api/contact` - Formulário de contato
- `/api/exchange-rates` - Taxas de câmbio
- `/api/push/*` - Push notifications

### Testes Mobile

```bash
# Testar funcionalidades móveis
npm run test-mobile
```

**📖 Documentação Completa**: Veja [docs/TESTING_GUIDE.md](docs/TESTING_GUIDE.md) e [docs/TESTES_E_QA.md](docs/TESTES_E_QA.md) para mais informações.

## 🛠️ Desenvolvimento

### Git Hooks (Husky)
O projeto utiliza Husky para garantir qualidade de código:
- **Pre-commit**: Executa lint-staged (ESLint + Prettier)
- **Pre-push**: Validações adicionais antes do push

### Lint-staged
Antes de cada commit, o código é automaticamente:
- Formatado com Prettier
- Verificado com ESLint
- Testes relacionados são executados (se houver)

### Estrutura de Commits
Recomenda-se seguir o padrão Conventional Commits:
- `feat:` Nova funcionalidade
- `fix:` Correção de bug
- `docs:` Documentação
- `style:` Formatação
- `refactor:` Refatoração
- `test:` Testes
- `chore:` Manutenção

## 🌐 Deploy

> **🔒 ANTES DE CADA DEPLOY - CONSULTE:**
> 
> 1. **[CHECKLIST_PRE_DEPLOY.md](CHECKLIST_PRE_DEPLOY.md)** - Checklist completo de pré-deploy
> 2. **[VERIFICACAO_SEGURANCA_CRITICA.md](VERIFICACAO_SEGURANCA_CRITICA.md)** - Verificação de segurança crítica
> 3. **[docs/SECURITY.md](docs/SECURITY.md)** - Detalhes completos de segurança

### Build de Produção
```bash
# Gerar build de produção
npm run build

# Iniciar servidor de produção
npm run start
```

### Análise de Bundle
```bash
# Analisar tamanho dos bundles
npm run analyze
```

### Plataformas Recomendadas
- **Vercel**: Deploy automático com Next.js (recomendado)
- **Netlify**: Suporte completo para Next.js
- **AWS Amplify**: Infraestrutura escalável

### Variáveis de Ambiente em Produção
Certifique-se de configurar todas as variáveis de ambiente necessárias na plataforma de deploy:
- `OPENAI_API_KEY` (obrigatório) - **⚠️ NUNCA use `NEXT_PUBLIC_OPENAI_API_KEY`**
- `UPSTASH_REDIS_REST_URL` (opcional, para rate limiting distribuído)
- `UPSTASH_REDIS_REST_TOKEN` (opcional)
- `NEXT_PUBLIC_*` (variáveis públicas, se necessário - **apenas para dados não sensíveis**)

## 📝 Licença

Este projeto é privado e proprietário da CASMARAVILHA.

## 👥 Contato

Para mais informações sobre os serviços da CASMARAVILHA, visite:
- Site: [CASMARAVILHA](https://casmaraavilha.com)
- Email: contato@casmaraavilha.com

## 🎯 Status do Projeto

### ✅ Funcionalidades Implementadas
- ✅ PWA completo com offline support
- ✅ Internacionalização (i18n) - Português e Inglês
- ✅ Testes automatizados (Unitários + E2E)
- ✅ Analytics e tracking (Vercel Analytics)
- ✅ Sistema de push notifications
- ✅ Formulários offline com sincronização
- ✅ Chatbot com qualificação de leads
- ✅ Multi-moeda com taxas em tempo real
- ✅ Otimizações para Angola
- ✅ Storybook para documentação de componentes
- ✅ Error boundaries e tratamento de erros
- ✅ SEO completo com dados estruturados

### 🚀 Próximos Passos
- [ ] Integração com CRM
- [ ] Dashboard administrativo
- [ ] Sistema de autenticação
- [ ] Blog com CMS
- [ ] Mais idiomas (Francês, Espanhol)

---

**Desenvolvido com ❤️ para CASMARAVILHA**

