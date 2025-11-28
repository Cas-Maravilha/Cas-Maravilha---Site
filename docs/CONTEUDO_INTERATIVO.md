# 🎬 Conteúdo Interativo - Guia de Uso

## 📋 Visão Geral

Componentes criados para tornar o conteúdo mais interativo e envolvente, permitindo experimentação hands-on e demonstração de valor tangível.

## 🧩 Componentes Disponíveis

### 1. LiveDemo
**Localização**: `components/LiveDemo.tsx`

Demos ao vivo interativas mostrando capacidades em tempo real.

#### Tipos Disponíveis
- **chatbot**: Chatbot funcional mostrando conversação
- **dashboard**: Dashboard simulado de analytics com métricas
- **workflow**: Workflow visualizado processando dados sample

#### Props
```typescript
interface LiveDemoProps {
  type: 'chatbot' | 'dashboard' | 'workflow'
  title?: string
  description?: string
}
```

#### Exemplo de Uso
```tsx
import LiveDemo from '@/components/LiveDemo'

// Demo de Chatbot
<LiveDemo
  type="chatbot"
  title="Chatbot Funcional"
  description="Experimente nosso chatbot inteligente em ação"
/>

// Demo de Dashboard
<LiveDemo
  type="dashboard"
  title="Dashboard de Analytics"
  description="Visualize métricas em tempo real"
/>

// Demo de Workflow
<LiveDemo
  type="workflow"
  title="Workflow em Ação"
  description="Veja como dados são processados automaticamente"
/>
```

#### Características
- ✅ Interatividade hands-on
- ✅ Animações em tempo real
- ✅ Controles de play/pause/reset
- ✅ Visualização passo-a-passo
- ✅ Dados sample realistas

---

### 2. CaseVideo
**Localização**: `components/CaseVideo.tsx`

Vídeos curtos (60-90s) de cases reais com legendas e transcrição completa.

#### Props
```typescript
interface CaseVideoProps {
  title: string
  videoUrl: string
  thumbnail?: string
  duration?: string
  beforeAfter?: {
    before: string
    after: string
  }
  testimonial?: {
    name: string
    role: string
    company: string
    quote: string
  }
  results?: {
    label: string
    value: string
  }[]
  transcript?: string
  downloadTranscript?: boolean
}
```

#### Exemplo de Uso
```tsx
import CaseVideo from '@/components/CaseVideo'

<CaseVideo
  title="Case: Automação de Processos Financeiros"
  videoUrl="/videos/case-financeiro.mp4"
  thumbnail="/images/case-financeiro-thumb.jpg"
  duration="1:30"
  beforeAfter={{
    before: 'Processo manual levava 2 dias...',
    after: 'Processo automatizado processa em 2 horas...'
  }}
  testimonial={{
    name: 'Maria Silva',
    role: 'Diretora Financeira',
    company: 'Empresa XYZ',
    quote: 'A automação transformou completamente...'
  }}
  results={[
    { label: 'Redução de Tempo', value: '-96%' },
    { label: 'Redução de Custos', value: '-94%' }
  ]}
  transcript="Transcrição completa do vídeo para acessibilidade e SEO..."
  downloadTranscript={true}
/>
```

#### Características
- ✅ Player de vídeo com controles
- ✅ Legendas em português (transcrição)
- ✅ Download de transcrição (acessibilidade e SEO)
- ✅ Seção antes/depois
- ✅ Depoimentos de clientes
- ✅ Resultados mensuráveis
- ✅ Controles de volume e mute

#### Requisitos de Vídeo
- **Duração**: 60-90 segundos
- **Formato**: MP4 (H.264)
- **Legendas**: Incluir transcrição completa
- **Thumbnail**: Imagem de preview (1920x1080 recomendado)

---

### 3. ComparisonTable
**Localização**: `components/ComparisonTable.tsx`

Tabelas comparativas lado-a-lado mostrando processo tradicional vs automatizado.

#### Props
```typescript
interface ComparisonTableProps {
  title?: string
  description?: string
  metrics: Metric[]
  traditionalLabel?: string
  automatedLabel?: string
}

interface Metric {
  label: string
  traditional: string | number
  automated: string | number
  improvement?: string
  icon?: 'time' | 'cost' | 'error' | 'satisfaction'
}
```

#### Exemplo de Uso
```tsx
import ComparisonTable from '@/components/ComparisonTable'

<ComparisonTable
  title="Processo Tradicional vs Automatizado"
  description="Veja a diferença real entre processos manuais e automatizados"
  traditionalLabel="Processo Manual"
  automatedLabel="Processo Automatizado"
  metrics={[
    {
      label: 'Tempo de Processamento',
      traditional: '8 horas',
      automated: '15 minutos',
      improvement: '-96%',
      icon: 'time'
    },
    {
      label: 'Custo por Processo',
      traditional: 'AOA 2,500',
      automated: 'AOA 150',
      improvement: '-94%',
      icon: 'cost'
    },
    {
      label: 'Taxa de Erro',
      traditional: '12%',
      automated: '0.2%',
      improvement: '-98%',
      icon: 'error'
    },
    {
      label: 'Satisfação do Cliente',
      traditional: '65%',
      automated: '95%',
      improvement: '+46%',
      icon: 'satisfaction'
    }
  ]}
/>
```

#### Características
- ✅ Comparação visual clara
- ✅ Métricas de tempo, custo, erro, satisfação
- ✅ Gráficos de barras animados
- ✅ Ícones contextuais
- ✅ Indicadores de melhoria
- ✅ Resumo final com estatísticas

#### Ícones Disponíveis
- `time`: Relógio (tempo)
- `cost`: Cifrão (custo)
- `error`: Alerta (erro)
- `satisfaction`: Sorriso (satisfação)

---

## 📄 Exemplo Completo - Integração

```tsx
'use client'

import LiveDemo from '@/components/LiveDemo'
import CaseVideo from '@/components/CaseVideo'
import ComparisonTable from '@/components/ComparisonTable'

export default function ServicePage() {
  return (
    <div className="pt-20">
      {/* ... outros componentes ... */}

      {/* Comparativo Visual */}
      <ComparisonTable
        title="Processo Tradicional vs Automatizado"
        metrics={[
          {
            label: 'Tempo de Processamento',
            traditional: '8 horas',
            automated: '15 minutos',
            improvement: '-96%',
            icon: 'time'
          }
          // ... mais métricas
        ]}
      />

      {/* Demo ao Vivo - Workflow */}
      <LiveDemo
        type="workflow"
        title="Workflow em Ação"
        description="Veja como dados são processados automaticamente"
      />

      {/* Demo ao Vivo - Dashboard */}
      <LiveDemo
        type="dashboard"
        title="Dashboard de Analytics"
        description="Visualize métricas em tempo real"
      />

      {/* Vídeo de Case */}
      <CaseVideo
        title="Case: Automação de Processos"
        videoUrl="/videos/case.mp4"
        transcript="Transcrição completa..."
        results={[
          { label: 'Redução de Tempo', value: '-96%' }
        ]}
      />
    </div>
  )
}
```

## 🎨 Boas Práticas

### Vídeos de Cases
1. **Duração**: Manter entre 60-90 segundos
2. **Conteúdo**: Focar em antes/depois e resultados mensuráveis
3. **Legendas**: Sempre incluir transcrição completa
4. **Qualidade**: Mínimo 1080p, áudio claro
5. **Thumbnail**: Imagem atrativa e representativa

### Demos Interativas
1. **Performance**: Usar dados sample leves
2. **Interatividade**: Permitir controle do usuário
3. **Feedback Visual**: Animações claras e suaves
4. **Responsividade**: Funcionar bem em mobile

### Comparativos
1. **Métricas Reais**: Usar dados reais quando possível
2. **Clareza**: Valores fáceis de entender
3. **Visual**: Usar cores contrastantes (vermelho vs verde)
4. **Contexto**: Explicar o que cada métrica significa

## ♿ Acessibilidade

- ✅ **Vídeos**: Transcrição completa disponível
- ✅ **Demos**: Controles acessíveis via teclado
- ✅ **Tabelas**: Estrutura semântica correta
- ✅ **Contraste**: Cores seguem WCAG AA
- ✅ **Navegação**: Suporte a leitores de tela

## 🔍 SEO

- ✅ **Transcrições**: Texto indexável para SEO
- ✅ **Alt Text**: Imagens com descrições
- ✅ **Estrutura**: Headings semânticos
- ✅ **Metadados**: Títulos e descrições otimizados

## 📱 Responsividade

Todos os componentes são totalmente responsivos:
- ✅ Mobile-first design
- ✅ Adaptação de layout em tablets
- ✅ Otimização para desktop
- ✅ Touch-friendly controls

## 🚀 Performance

- ✅ **Lazy Loading**: Componentes carregam sob demanda
- ✅ **Otimização de Vídeo**: Compressão adequada
- ✅ **Animações**: Usam GPU acceleration
- ✅ **Dados Sample**: Leves e rápidos

