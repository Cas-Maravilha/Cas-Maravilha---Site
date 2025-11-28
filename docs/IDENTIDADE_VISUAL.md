# 🎨 Identidade Visual & Branding - CASMARAVILHA

## 📋 Visão Geral

A identidade visual comunica **inovação tecnológica com confiabilidade empresarial**, ressoando com o mercado B2B angolano.

> 📝 **Documentação Completa**: 
> - [Tipografia & Iconografia](./TIPOGRAFIA_ICONOGRAFIA.md) - Guia completo de fontes, ícones e ilustrações

## 🎨 Paleta de Cores

### Primária: Azul Profundo
**Propósito**: Transmite confiança e tecnologia, ancorado em seriedade corporativa.

- **Principal**: `#0A2463` (primary-600)
- **Interativo**: `#1E3A8A` (primary-500)
- **Uso**: Elementos principais, navegação, CTAs principais, backgrounds corporativos

**Classes Tailwind**:
```tsx
bg-primary-600    // Cor principal
bg-primary-500   // Elementos interativos
text-primary-600
border-primary-600
```

### Secundária: Ciano Vibrante
**Propósito**: Representa inovação e IA, usado em destaques, CTAs e elementos interativos.

- **Principal**: `#00D9FF` (secondary-500)
- **Uso**: Destaques, gradientes, elementos de IA, animações, CTAs secundários

**Classes Tailwind**:
```tsx
bg-secondary-500
text-secondary-500
border-secondary-500
from-primary-600 to-secondary-500  // Gradiente primário-secundário
```

### Terciária: Verde Esmeralda
**Propósito**: Indicadores de sucesso, métricas positivas e elementos de confiança.

- **Principal**: `#10B981` (tertiary-500)
- **Uso**: Badges de sucesso, métricas positivas, confirmações, indicadores de status

**Classes Tailwind**:
```tsx
bg-tertiary-500
text-tertiary-500
border-tertiary-500
```

### Acento: Laranja Energético
**Propósito**: Urgência e oportunidades limitadas, usado estrategicamente.

- **Principal**: `#F59E0B` (accent-500)
- **Uso**: Ofertas limitadas, alertas de urgência, badges de destaque, promoções

**Classes Tailwind**:
```tsx
bg-accent-500
text-accent-500
border-accent-500
```

### Neutros: Escala de Cinzas
**Propósito**: Textos, backgrounds, bordas e elementos estruturais.

- **Claro**: `#F9FAFB` (gray-50) a `#111827` (gray-900)
- **Uso**: Textos, backgrounds neutros, bordas, sombras

**Classes Tailwind**:
```tsx
bg-gray-50 a bg-gray-900
text-gray-50 a text-gray-900
```

### Modo Escuro
**Propósito**: Base para modo escuro opcional.

- **Base**: `#0F172A` (dark-base)
- **Uso**: Background principal no modo escuro

**Classes Tailwind**:
```tsx
dark:bg-dark-base
bg-dark-50 a bg-dark-900
```

## 🎯 Classes Utilitárias Pré-definidas

### Botões

```tsx
// Botão primário (azul profundo)
<button className="btn-primary">Ação Principal</button>

// Botão secundário (outline azul)
<button className="btn-secondary">Ação Secundária</button>

// Botão de destaque (ciano)
<button className="btn-accent">Inovação</button>

// Botão de sucesso (verde)
<button className="btn-tertiary">Confirmar</button>

// Botão de urgência (laranja)
<button className="btn-urgent">Oferta Limitada</button>
```

### Gradientes

```tsx
// Gradiente primário-secundário (padrão)
<div className="gradient-primary-secondary">...</div>

// Gradiente sutil (com transparência)
<div className="gradient-primary-secondary-subtle">...</div>

// Gradiente de texto
<h1 className="gradient-text">Título com Gradiente</h1>
```

## 📐 Diretrizes de Uso

### Hierarquia Visual

1. **Primária (Azul)**: Elementos principais, navegação, CTAs principais
2. **Secundária (Ciano)**: Destaques, inovação, elementos de IA
3. **Terciária (Verde)**: Sucesso, confirmações, métricas positivas
4. **Acento (Laranja)**: Urgência, oportunidades limitadas (uso estratégico)
5. **Neutros**: Estrutura, textos, backgrounds

### Gradientes

Use gradientes sutis entre primária e secundária para criar profundidade:
- Backgrounds de seções
- Cards destacados
- Elementos de destaque
- Animações e efeitos

### Modo Escuro

- Base: `dark-base` (#0F172A)
- Textos: `dark:text-gray-100` a `dark:text-gray-300`
- Elementos: Manter contraste adequado com cores primárias

## 🎨 Exemplos de Aplicação

### Hero Section
```tsx
<section className="bg-gradient-to-br from-primary-600 to-secondary-500">
  <h1 className="text-white">Título Principal</h1>
  <button className="btn-primary">Começar Agora</button>
</section>
```

### Card de Serviço
```tsx
<div className="bg-white dark:bg-dark-base border border-gray-200 dark:border-dark-200">
  <div className="w-12 h-12 bg-secondary-500 rounded-lg">...</div>
  <h3 className="text-primary-600 dark:text-primary-500">Título</h3>
  <p className="text-gray-600 dark:text-gray-400">Descrição</p>
</div>
```

### Badge de Sucesso
```tsx
<span className="bg-tertiary-500 text-white px-3 py-1 rounded-full">
  ✓ Sucesso
</span>
```

### Alerta de Urgência
```tsx
<div className="bg-accent-500 text-white p-4 rounded-lg">
  ⚡ Oferta limitada - Apenas hoje!
</div>
```

## 🔄 Compatibilidade

Todas as cores são compatíveis com:
- ✅ Modo claro e escuro
- ✅ Acessibilidade (WCAG AA)
- ✅ Impressão (quando necessário)
- ✅ Dispositivos móveis e desktop

## 📝 Notas Importantes

- **Uso estratégico do laranja**: Não exagerar, apenas para elementos que realmente precisam de urgência
- **Gradientes sutis**: Manter elegância corporativa, evitar gradientes muito vibrantes
- **Contraste**: Sempre verificar contraste de texto sobre backgrounds coloridos
- **Consistência**: Manter a paleta consistente em todo o site

