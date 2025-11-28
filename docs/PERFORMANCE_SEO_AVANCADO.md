# 🚀 Performance e SEO Avançado

Este documento descreve as otimizações avançadas de performance e SEO implementadas no projeto CASMARAVILHA.

## 📋 Índice

1. [Otimização de Imagens](#otimização-de-imagens)
2. [Lazy Loading de Componentes](#lazy-loading-de-componentes)
3. [Dados Estruturados (JSON-LD)](#dados-estruturados-json-ld)
4. [Métricas de Performance](#métricas-de-performance)

---

## 🖼️ Otimização de Imagens

### Configuração no `next.config.js`

O Next.js está configurado para converter automaticamente imagens para formatos modernos:

```javascript
images: {
  formats: ['image/avif', 'image/webp'], // Formatos modernos otimizados
  deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
  imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
  minimumCacheTTL: 60, // Cache de 60 segundos
}
```

### Como Funciona

1. **AVIF (Prioridade)**: Formato mais moderno e eficiente, com suporte em navegadores modernos
2. **WebP (Fallback)**: Formato amplamente suportado, melhor que JPEG/PNG
3. **Formato Original (Fallback Final)**: Se o navegador não suportar AVIF/WebP

### Componentes Otimizados

- **`OptimizedImage`**: Componente wrapper com otimizações adaptativas para Angola
- **`HeroImage`**: Componente especializado para imagens above-the-fold com `priority={true}`

### Benefícios

- ✅ Redução de até 50% no tamanho das imagens (AVIF vs JPEG)
- ✅ Carregamento mais rápido, especialmente em conexões lentas
- ✅ Melhor experiência do usuário com blur placeholders
- ✅ Responsive automático com múltiplos tamanhos

---

## ⚡ Lazy Loading de Componentes

### Componentes com Lazy Loading

Componentes pesados são carregados apenas quando necessário para não afetar o **First Contentful Paint (FCP)**:

#### 1. DataVisualization

**Localização**: `app/[locale]/page.tsx` (Hero Section)

```tsx
const DataVisualization = dynamic(() => import('@/components/DataVisualization'), {
  loading: () => <DataVisualizationSkeleton />,
  ssr: false, // Desabilitado para melhorar FCP - componente pesado no hero
})
```

**Motivo**: Componente com animações complexas e múltiplos nós SVG. Mesmo estando no hero, o lazy loading garante que não bloqueie a renderização inicial.

#### 2. Sandbox

**Localização**: `app/[locale]/page.tsx` (Abaixo da dobra)

```tsx
const Sandbox = dynamic(() => import('@/components/Sandbox'), {
  loading: () => <SandboxSkeleton />,
  ssr: false, // Componente interativo pesado, não precisa de SSR
})
```

**Motivo**: Componente interativo pesado com processamento de texto em tempo real. Não precisa de SSR pois é puramente client-side.

#### 3. ChatBot

**Localização**: `components/ChatBotClient.tsx`

```tsx
const ChatBot = dynamic(() => import('@/components/ChatBot'), {
  loading: () => <ChatBotSkeleton />,
  ssr: false,
})
```

**Motivo**: Componente pesado com muitas dependências (framer-motion, hooks, lógica complexa). Não precisa de renderização no servidor.

### Benefícios

- ✅ **FCP Melhorado**: Primeiro conteúdo visível mais rápido
- ✅ **Bundle Inicial Menor**: JavaScript carregado apenas quando necessário
- ✅ **Melhor TTI**: Time to Interactive mais rápido
- ✅ **Experiência Suave**: Skeletons durante carregamento

---

## 📊 Dados Estruturados (JSON-LD)

### Componente StructuredData

**Localização**: `components/StructuredData.tsx`

Componente que implementa schemas Schema.org para melhorar a indexação e compreensão do site pelos motores de busca.

### Schemas Implementados

#### 1. Organization Schema

Informações sobre a empresa CASMARAVILHA:

```json
{
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "CASMARAVILHA",
  "url": "https://casmaravilha.com",
  "logo": "https://casmaravilha.com/logo.png",
  "description": "Agência especializada em automação de processos com IA...",
  "address": {
    "@type": "PostalAddress",
    "addressCountry": "AO",
    "addressLocality": "Angola"
  },
  "contactPoint": [...],
  "sameAs": [...],
  "areaServed": {...}
}
```

#### 2. Service Schema

Schemas para cada serviço oferecido:

- **Automação de Processos com IA**
- **Agentes de IA Personalizados**
- **Marketing Digital Inteligente**

Cada serviço inclui:
- Nome e descrição
- Provider (CASMARAVILHA)
- Área de atuação (Angola)
- Ofertas e disponibilidade

#### 3. FAQPage Schema

Perguntas frequentes do chatbot:

- Quanto custa implementar automação com IA?
- Quanto tempo leva para implementar?
- Vocês oferecem suporte após a implementação?
- Quais tipos de processos podem ser automatizados?
- Como funciona o chatbot inteligente?
- Vocês trabalham apenas em Angola?

### Integração

O componente é integrado no layout principal (`app/[locale]/layout.tsx`):

```tsx
<head>
  {/* Dados Estruturados (JSON-LD) para SEO - Organization, Service e FAQPage */}
  <StructuredData locale={locale} />
</head>
```

### Benefícios

- ✅ **Rich Snippets**: Resultados de busca mais ricos e informativos
- ✅ **Melhor Indexação**: Google entende melhor os serviços oferecidos
- ✅ **FAQ Rich Results**: Perguntas frequentes podem aparecer nos resultados
- ✅ **Knowledge Graph**: Maior chance de aparecer no Knowledge Graph do Google
- ✅ **Local SEO**: Melhor indexação para buscas locais em Angola

### Validação

Para validar os dados estruturados:

1. **Google Rich Results Test**: https://search.google.com/test/rich-results
2. **Schema.org Validator**: https://validator.schema.org/
3. **Structured Data Testing Tool**: Use a extensão do Chrome ou ferramentas online

---

## 📈 Métricas de Performance

### Métricas Esperadas

Com as otimizações implementadas, esperamos:

- **FCP (First Contentful Paint)**: < 1.8s
- **LCP (Largest Contentful Paint)**: < 2.5s
- **TTI (Time to Interactive)**: < 3.8s
- **TBT (Total Blocking Time)**: < 200ms
- **CLS (Cumulative Layout Shift)**: < 0.1

### Ferramentas de Medição

1. **Lighthouse** (Chrome DevTools)
2. **PageSpeed Insights**: https://pagespeed.web.dev/
3. **WebPageTest**: https://www.webpagetest.org/
4. **Vercel Analytics**: Integrado no projeto

---

## 🔍 Verificação

### Checklist de Otimizações

- ✅ Imagens convertidas para AVIF/WebP automaticamente
- ✅ Componentes pesados com lazy loading
- ✅ Dados estruturados (Organization, Service, FAQPage) implementados
- ✅ Skeletons durante carregamento
- ✅ Blur placeholders em imagens
- ✅ Responsive images com múltiplos tamanhos

### Próximos Passos (Opcional)

- [ ] Implementar Service Worker para cache de imagens
- [ ] Adicionar preload para recursos críticos
- [ ] Otimizar fontes com `font-display: swap`
- [ ] Implementar resource hints (preconnect, dns-prefetch)
- [ ] Adicionar BreadcrumbList schema
- [ ] Implementar Review/Rating schema para casos de sucesso

---

## 📚 Referências

- [Next.js Image Optimization](https://nextjs.org/docs/app/building-your-application/optimizing/images)
- [Schema.org Documentation](https://schema.org/)
- [Google Structured Data](https://developers.google.com/search/docs/appearance/structured-data)
- [Web.dev Performance](https://web.dev/performance/)

---

**Última atualização**: Dezembro 2024

