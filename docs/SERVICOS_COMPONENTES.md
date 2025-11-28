# 🎯 Componentes de Apresentação de Serviços

## 📋 Visão Geral

Componentes reutilizáveis criados para melhorar a apresentação de serviços, educando enquanto vende e demonstrando valor tangível.

## 🧩 Componentes Disponíveis

### 1. ServiceHero
**Localização**: `components/ServiceHero.tsx`

Hero section com problema específico do cliente que conecta dor imediata à solução.

#### Props
```typescript
interface ServiceHeroProps {
  icon: LucideIcon          // Ícone do serviço
  title: string             // Título principal
  problem: string           // Problema específico do cliente (ex: "Seus colaboradores gastam 20 horas semanais...")
  solution: string          // Descrição da solução
  gradient?: string         // Gradiente opcional (padrão: 'from-primary-600 to-secondary-500')
}
```

#### Exemplo de Uso
```tsx
import ServiceHero from '@/components/ServiceHero'
import { Zap } from 'lucide-react'

<ServiceHero
  icon={Zap}
  title="Automação de Processos com IA"
  problem="Seus colaboradores gastam 20 horas semanais em tarefas repetitivas?"
  solution="Transforme processos manuais em operações automatizadas inteligentes..."
  gradient="from-primary-600 to-secondary-500"
/>
```

---

### 2. HowItWorks
**Localização**: `components/HowItWorks.tsx`

Visualização passo-a-passo interativa mostrando transformação: processo manual → automação → resultados.

#### Props
```typescript
interface HowItWorksProps {
  title?: string            // Título da seção (padrão: 'Como Funciona')
  steps: Step[]             // Array de passos
  beforeLabel?: string       // Label do processo manual (padrão: 'Processo Manual')
  afterLabel?: string       // Label dos resultados (padrão: 'Resultados')
}

interface Step {
  id: string                // ID único
  title: string             // Título do passo
  description: string       // Descrição principal
  details: string[]         // Lista de detalhes técnicos (clicável)
  icon?: React.ReactNode    // Ícone opcional
}
```

#### Exemplo de Uso
```tsx
import HowItWorks from '@/components/HowItWorks'

const steps = [
  {
    id: 'analise',
    title: 'Análise e Mapeamento',
    description: 'Identificamos processos candidatos à automação...',
    details: [
      'Mapeamento completo de processos',
      'Identificação de gargalos',
      'Análise de ROI potencial'
    ]
  },
  // ... mais steps
]

<HowItWorks
  title="Como Funciona"
  steps={steps}
  beforeLabel="Processo Manual"
  afterLabel="Resultados"
/>
```

#### Características
- ✅ Visualização timeline interativa
- ✅ Steps clicáveis que revelam detalhes técnicos
- ✅ Mantém simplicidade para não-técnicos
- ✅ Animações suaves com Framer Motion

---

### 3. Technologies
**Localização**: `components/Technologies.tsx`

Exibe logos de ferramentas com tooltips explicando o papel de cada uma.

#### Props
```typescript
interface TechnologiesProps {
  title?: string            // Título da seção (padrão: 'Tecnologias Utilizadas')
  technologies: Technology[] // Array de tecnologias
  columns?: number          // Número de colunas (padrão: 4)
}

interface Technology {
  name: string              // Nome da tecnologia
  logo?: string | React.ReactNode // URL da imagem ou componente React
  description: string        // Descrição da tecnologia
  role: string              // Papel/função da tecnologia
  category?: string         // Categoria opcional para agrupamento
}
```

#### Exemplo de Uso
```tsx
import Technologies from '@/components/Technologies'

const technologies = [
  {
    name: 'n8n',
    description: 'Plataforma de automação de workflows open-source',
    role: 'Orquestração de processos e integrações',
    category: 'Automação'
  },
  {
    name: 'TensorFlow',
    description: 'Framework de machine learning do Google',
    role: 'Modelos de IA para decisões inteligentes',
    category: 'IA/ML'
  }
  // ... mais tecnologias
]

<Technologies
  title="Tecnologias Utilizadas"
  technologies={technologies}
  columns={3}
/>
```

#### Características
- ✅ Tooltips informativos ao hover
- ✅ Agrupamento por categoria (opcional)
- ✅ Suporte a logos (imagens ou componentes)
- ✅ Estabelece credibilidade técnica sem alienar não-técnicos

---

### 4. ROICalculator
**Localização**: `components/ROICalculator.tsx`

Calculadora interativa de ROI que permite inserir métricas atuais e visualizar economia projetada.

#### Props
```typescript
interface ROICalculatorProps {
  title?: string            // Título da seção (padrão: 'Calcule seu ROI')
  defaultValues?: {         // Valores padrão
    hoursPerWeek?: number   // Horas por semana (padrão: 20)
    costPerHour?: number    // Custo por hora (padrão: 50)
    volume?: number         // Volume de processos (padrão: 100)
    reductionPercentage?: number // % de redução (padrão: 70)
  }
  customLabels?: {          // Labels personalizados
    hoursLabel?: string
    costLabel?: string
    volumeLabel?: string
    reductionLabel?: string
  }
}
```

#### Exemplo de Uso
```tsx
import ROICalculator from '@/components/ROICalculator'

<ROICalculator
  title="Calcule seu ROI com Automação"
  defaultValues={{
    hoursPerWeek: 20,
    costPerHour: 50,
    volume: 100,
    reductionPercentage: 70
  }}
  customLabels={{
    hoursLabel: 'Horas gastas por semana em tarefas repetitivas',
    costLabel: 'Custo médio por hora (colaborador)',
    volumeLabel: 'Volume de processos/mês',
    reductionLabel: 'Redução esperada com automação'
  }}
/>
```

#### Características
- ✅ Cálculos em tempo real
- ✅ Dados ficam no client-side (privacidade garantida)
- ✅ Visualização clara de economia projetada
- ✅ ROI e payback calculados automaticamente
- ✅ CTA integrado para consultoria

#### Métricas Calculadas
- Custo atual (mês/ano)
- Horas economizadas
- Economia projetada (mês/ano)
- ROI estimado
- Payback em meses

---

### 5. ServiceFAQ
**Localização**: `components/ServiceFAQ.tsx`

Seção de perguntas frequentes que antecipa objeções comuns.

#### Props
```typescript
interface ServiceFAQProps {
  title?: string            // Título da seção (padrão: 'Perguntas Frequentes')
  faqs: FAQItem[]           // Array de FAQs
  categories?: string[]     // Categorias para filtro (opcional)
}

interface FAQItem {
  question: string          // Pergunta
  answer: string           // Resposta
  category?: string       // Categoria para filtro
}
```

#### Exemplo de Uso
```tsx
import ServiceFAQ from '@/components/ServiceFAQ'

const faqs = [
  {
    question: 'Quanto custa implementar automação?',
    answer: 'O investimento varia conforme a complexidade...',
    category: 'Custo'
  },
  {
    question: 'Quanto tempo leva para implementar?',
    answer: 'Depende da complexidade do processo...',
    category: 'Implementação'
  }
  // ... mais FAQs
]

<ServiceFAQ
  title="Perguntas Frequentes"
  faqs={faqs}
  categories={['Custo', 'Implementação', 'Integração', 'Suporte']}
/>
```

#### Características
- ✅ Accordion interativo
- ✅ Filtro por categoria (opcional)
- ✅ Animações suaves
- ✅ CTA final para contato
- ✅ Antecipa objeções comuns:
  - Custo
  - Tempo de implementação
  - Integração com sistemas existentes
  - Suporte pós-implementação

---

## 📄 Exemplo Completo - Página de Serviço

```tsx
'use client'

import ServiceHero from '@/components/ServiceHero'
import HowItWorks from '@/components/HowItWorks'
import Technologies from '@/components/Technologies'
import ROICalculator from '@/components/ROICalculator'
import ServiceFAQ from '@/components/ServiceFAQ'
import { Zap } from 'lucide-react'

export default function AutomacaoIAPage() {
  // Dados para HowItWorks
  const howItWorksSteps = [
    {
      id: 'analise',
      title: 'Análise e Mapeamento',
      description: 'Identificamos processos candidatos...',
      details: ['Mapeamento completo', 'Identificação de gargalos']
    }
    // ... mais steps
  ]

  // Tecnologias
  const technologies = [
    {
      name: 'n8n',
      description: 'Plataforma de automação...',
      role: 'Orquestração de processos',
      category: 'Automação'
    }
    // ... mais tecnologias
  ]

  // FAQs
  const faqs = [
    {
      question: 'Quanto custa?',
      answer: 'O investimento varia...',
      category: 'Custo'
    }
    // ... mais FAQs
  ]

  return (
    <div className="pt-20">
      {/* Hero com Problema Específico */}
      <ServiceHero
        icon={Zap}
        title="Automação de Processos com IA"
        problem="Seus colaboradores gastam 20 horas semanais em tarefas repetitivas?"
        solution="Transforme processos manuais..."
      />

      {/* Como Funciona */}
      <HowItWorks
        title="Como Funciona"
        steps={howItWorksSteps}
      />

      {/* Tecnologias */}
      <Technologies
        title="Tecnologias Utilizadas"
        technologies={technologies}
      />

      {/* Calculadora de ROI */}
      <ROICalculator
        title="Calcule seu ROI"
        defaultValues={{
          hoursPerWeek: 20,
          costPerHour: 50,
          reductionPercentage: 70
        }}
      />

      {/* FAQ */}
      <ServiceFAQ
        title="Perguntas Frequentes"
        faqs={faqs}
        categories={['Custo', 'Implementação', 'Integração']}
      />
    </div>
  )
}
```

## 🎨 Estilização

Todos os componentes seguem a identidade visual:
- ✅ Paleta de cores primária, secundária, terciária
- ✅ Tipografia (headlines e body text)
- ✅ Animações suaves com Framer Motion
- ✅ Responsivo (mobile-first)
- ✅ Modo escuro compatível

## 🔄 Próximos Passos

Para outras páginas de serviços:
1. Importar os componentes necessários
2. Preparar dados específicos do serviço
3. Configurar props personalizadas
4. Testar interatividade e responsividade

## 📝 Notas Importantes

- **Privacidade**: A calculadora de ROI processa tudo no client-side
- **Performance**: Componentes otimizados com lazy loading
- **Acessibilidade**: Todos os componentes são acessíveis (WCAG AA)
- **Animações**: Usam Framer Motion para suavidade

