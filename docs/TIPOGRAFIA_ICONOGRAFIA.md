# 📝 Tipografia & Iconografia - CASMARAVILHA

## 🎨 Sistema de Tipografia

### Fontes

#### Headlines
- **Poppins Bold (700)** - Fonte principal para títulos e headlines
- **Inter Extra Bold (800)** - Alternativa para headlines quando necessário
- **Tracking**: -0.02em (apertado para impacto visual)

#### Body Text
- **Inter Regular (400)** - Texto padrão do corpo
- **Inter Medium (500)** - Para ênfases sutis
- **Tamanho**: 1rem (16px)
- **Line-height**: 1.7 (para legibilidade otimizada)

#### Código e Elementos Técnicos
- **JetBrains Mono** - Fonte principal para código
- **Fira Code** - Alternativa
- Estabelece credibilidade técnica em seções explicativas

### Tamanhos Fluidos

#### Desktop
- **Headline 1**: 2.5rem a 4rem (40px a 64px)
- **Headline 2**: 2rem a 3rem (32px a 48px)
- **Headline 3**: 1.5rem a 2.5rem (24px a 40px)

#### Mobile
- **Headline 1**: 1.75rem a 2.5rem (28px a 40px)
- **Headline 2**: 1.5rem a 2rem (24px a 32px)
- **Headline 3**: 1.25rem a 1.75rem (20px a 28px)

### Classes Utilitárias

#### Headlines
```tsx
// Headline 1 - Títulos principais
<h1 className="headline-1">Título Principal</h1>
// ou usando Tailwind
<h1 className="text-headline-1">Título Principal</h1>

// Headline 2 - Subtítulos
<h2 className="headline-2">Subtítulo</h2>
// ou
<h2 className="text-headline-2">Subtítulo</h2>

// Headline 3 - Seções
<h3 className="headline-3">Seção</h3>
// ou
<h3 className="text-headline-3">Seção</h3>
```

#### Body Text
```tsx
// Texto padrão
<p className="body-text">Texto do corpo</p>
// ou
<p className="text-body">Texto do corpo</p>

// Texto com ênfase sutil
<p className="body-text-medium">Texto com ênfase</p>
// ou
<p className="text-body-medium">Texto com ênfase</p>
```

#### Código
```tsx
// Código inline
<code className="code-text">const exemplo = 'código'</code>

// Bloco de código
<pre className="code-text">
  {`function exemplo() {
    return 'código';
  }`}
</pre>
```

#### Fontes Diretas
```tsx
// Usar fonte de heading
<div className="font-heading">Texto com fonte de heading</div>

// Usar fonte monoespaçada
<div className="font-mono">Código ou texto técnico</div>
```

### Exemplos de Uso

#### Hero Section
```tsx
<section className="hero">
  <h1 className="headline-1 text-gray-900">
    Transformamos Processos em Inteligência
  </h1>
  <p className="body-text text-gray-600 mt-6">
    Soluções de automação com IA para empresas em Angola
  </p>
</section>
```

#### Seção de Conteúdo
```tsx
<section>
  <h2 className="headline-2 text-primary-600 mb-4">
    Nossos Serviços
  </h2>
  <p className="body-text text-gray-700 mb-6">
    Oferecemos soluções completas de automação...
  </p>
  <p className="body-text-medium text-gray-900">
    Destaque importante com peso médio.
  </p>
</section>
```

#### Seção Técnica
```tsx
<section>
  <h3 className="headline-3 mb-4">Arquitetura do Sistema</h3>
  <pre className="code-text bg-gray-100 p-4 rounded-lg">
{`const sistema = {
  autenticacao: 'JWT',
  bancoDados: 'PostgreSQL',
  cache: 'Redis'
}`}
  </pre>
</section>
```

## 🎯 Sistema de Iconografia

### Biblioteca Principal
**Lucide Icons** - Biblioteca padrão para ícones do sistema

### Estilos de Ícones

#### Outline (Padrão)
- **Uso**: Para leveza visual, elementos secundários
- **Estilo**: Contorno fino, preenchimento transparente
- **Quando usar**: Navegação, listas, elementos informativos

```tsx
import { Zap, Bot, TrendingUp } from 'lucide-react'

<Zap className="w-6 h-6" /> // Outline por padrão
```

#### Filled (Preenchido)
- **Uso**: Para ênfase, elementos principais, CTAs
- **Estilo**: Preenchimento sólido
- **Quando usar**: Destaques, ações principais, status importantes

```tsx
import { CheckCircle } from 'lucide-react'

<CheckCircle className="w-6 h-6 fill-current" />
// ou usando strokeWidth para mais destaque
<CheckCircle className="w-6 h-6" strokeWidth={2.5} />
```

### Ícones Personalizados por Serviço

#### Automação de Processos
- **Ícone**: Engrenagens conectadas
- **Representação**: Fluxo de trabalho automatizado
- **Uso**: Seções de automação, RPA, workflows

```tsx
import { Cog, Settings, Workflow } from 'lucide-react'

// Engrenagens conectadas
<div className="flex items-center space-x-2">
  <Cog className="w-6 h-6" />
  <Cog className="w-6 h-6" />
</div>

// Ou workflow
<Workflow className="w-8 h-8" />
```

#### Agentes de IA
- **Ícone**: Rede neural estilizada
- **Representação**: Inteligência artificial, conexões neurais
- **Uso**: Seções de IA, chatbots, assistentes virtuais

```tsx
import { Brain, Network, Sparkles } from 'lucide-react'

// Rede neural
<Brain className="w-8 h-8" />

// Ou com sparkles para efeito de IA
<div className="relative">
  <Brain className="w-8 h-8" />
  <Sparkles className="w-4 h-4 absolute -top-1 -right-1" />
</div>
```

#### Marketing Digital
- **Ícone**: Gráficos ascendentes
- **Representação**: Crescimento, métricas, performance
- **Uso**: Seções de marketing, analytics, resultados

```tsx
import { TrendingUp, BarChart3, LineChart } from 'lucide-react'

// Gráfico ascendente
<TrendingUp className="w-8 h-8" />

// Ou gráfico de barras
<BarChart3 className="w-8 h-8" />
```

### Tamanhos Padrão

```tsx
// Pequeno - 16px
<Icon className="w-4 h-4" />

// Médio - 24px (padrão)
<Icon className="w-6 h-6" />

// Grande - 32px
<Icon className="w-8 h-8" />

// Extra Grande - 48px
<Icon className="w-12 h-12" />
```

### Cores de Ícones

```tsx
// Cor primária (azul profundo)
<Icon className="w-6 h-6 text-primary-600" />

// Cor secundária (ciano)
<Icon className="w-6 h-6 text-secondary-500" />

// Cor terciária (verde)
<Icon className="w-6 h-6 text-tertiary-500" />

// Cor de acento (laranja)
<Icon className="w-6 h-6 text-accent-500" />

// Gradiente (usando mask)
<div className="w-6 h-6 bg-gradient-to-r from-primary-600 to-secondary-500">
  <Icon className="w-6 h-6 text-white" />
</div>
```

### Exemplos de Uso

#### Card de Serviço
```tsx
<div className="card">
  <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mb-4">
    <Zap className="w-6 h-6 text-primary-600" />
  </div>
  <h3 className="headline-3 mb-2">Automação de Processos</h3>
  <p className="body-text text-gray-600">
    RPA, workflows inteligentes e integração de sistemas
  </p>
</div>
```

#### Lista com Ícones
```tsx
<ul className="space-y-4">
  {features.map((feature, index) => (
    <li key={index} className="flex items-start space-x-3">
      <CheckCircle className="w-6 h-6 text-tertiary-500 flex-shrink-0 mt-0.5" />
      <span className="body-text">{feature}</span>
    </li>
  ))}
</ul>
```

#### Ícone com Badge
```tsx
<div className="relative">
  <Bot className="w-8 h-8 text-secondary-500" />
  <span className="absolute -top-1 -right-1 w-4 h-4 bg-accent-500 rounded-full flex items-center justify-center">
    <span className="text-white text-xs">!</span>
  </span>
</div>
```

## 🎨 Ilustrações

### Estilo: Isométricas Minimalistas

#### Propósito
- Representar conceitos complexos de forma acessível
- Fluxos de trabalho, arquiteturas de sistemas
- Tornar o técnico compreensível

#### Características
- **Estilo**: Isométrico, minimalista
- **Paleta**: Limitada à identidade visual (primária, secundária, terciária)
- **Linhas**: Limpas e precisas
- **Cores**: Gradientes sutis da paleta de marca

#### Uso
- Seções explicativas de processos
- Arquiteturas de sistemas
- Fluxos de automação
- Infográficos técnicos

### Exemplos de Conceitos

#### Fluxo de Automação
- Representação isométrica de processos conectados
- Cores: Primária (azul) para processos, Secundária (ciano) para IA

#### Arquitetura de Sistema
- Diagrama isométrico de componentes
- Cores: Primária para infraestrutura, Terciária para sucesso

#### Workflow de Marketing
- Fluxo isométrico de campanha
- Cores: Secundária para dados, Terciária para resultados

## 📐 Diretrizes de Uso

### Consistência
- ✅ Usar sempre Lucide Icons para manter consistência
- ✅ Manter tamanhos padronizados (4, 6, 8, 12)
- ✅ Usar outline como padrão, filled para ênfase
- ✅ Aplicar cores da paleta de identidade visual

### Acessibilidade
- ✅ Ícones devem ter texto alternativo quando necessário
- ✅ Contraste adequado entre ícone e background
- ✅ Tamanho mínimo de 24px para elementos clicáveis

### Performance
- ✅ Ícones são importados apenas quando necessário
- ✅ Usar tree-shaking do Lucide Icons
- ✅ Ilustrações devem ser otimizadas (SVG preferencial)

## 🔄 Compatibilidade

- ✅ Suporte a modo claro e escuro
- ✅ Responsivo em todos os tamanhos de tela
- ✅ Acessível (WCAG AA)
- ✅ Otimizado para performance

