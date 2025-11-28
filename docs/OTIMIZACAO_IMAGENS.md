# Otimização de Imagens - Guia Completo

Este documento descreve as otimizações de imagens implementadas no projeto e como utilizá-las.

## 🎯 Otimizações Implementadas

### 1. Next.js Image Component
- **Conversão automática para AVIF/WebP**: O Next.js detecta o suporte do navegador e serve o formato mais eficiente
- **Lazy loading automático**: Imagens são carregadas apenas quando visíveis
- **Responsive images**: Geração automática de múltiplos tamanhos para diferentes dispositivos
- **Blur placeholder**: Placeholder suave durante o carregamento

### 2. Configuração no `next.config.js`

```javascript
images: {
  formats: ['image/avif', 'image/webp'], // Formatos modernos
  deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
  imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
  minimumCacheTTL: 60, // Cache de 60 segundos
}
```

## 🎯 Componente HeroImage

Componente especializado para imagens hero (above-the-fold) com todas as otimizações:

```tsx
import HeroImage from '@/components/HeroImage'

<HeroImage
  src="/images/hero.jpg"
  alt="CASMARAVILHA"
  width={1920}
  height={1080}
/>
```

Este componente já inclui:
- ✅ `priority={true}` (carregamento imediato)
- ✅ `placeholder="blur"` (blur placeholder)
- ✅ `quality={90}` (alta qualidade)
- ✅ `sizes="100vw"` (full width)

## 📦 Componente OptimizedImage

Componente wrapper que adiciona funcionalidades extras ao `Image` do Next.js:

### Uso Básico

```tsx
import OptimizedImage from '@/components/OptimizedImage'

<OptimizedImage
  src="/images/hero.jpg"
  alt="CASMARAVILHA"
  width={1920}
  height={1080}
/>
```

### Uso Avançado (Above-the-fold)

```tsx
<OptimizedImage
  src="/images/hero.jpg"
  alt="CASMARAVILHA"
  width={1920}
  height={1080}
  priority // Carrega imediatamente (para imagens acima da dobra)
  quality={90} // Qualidade (1-100, padrão: 85)
  sizes="(max-width: 768px) 100vw, 50vw" // Tamanhos responsivos
  blurDataURL="data:image/jpeg;base64,..." // Blur placeholder customizado
/>
```

### Propriedades Disponíveis

| Propriedade | Tipo | Padrão | Descrição |
|------------|------|--------|-----------|
| `src` | `string` | **obrigatório** | Caminho da imagem |
| `alt` | `string` | **obrigatório** | Texto alternativo |
| `width` | `number` | `800` | Largura da imagem |
| `height` | `number` | `600` | Altura da imagem |
| `priority` | `boolean` | `false` | Carregar imediatamente (above-the-fold) |
| `quality` | `number` | `85` | Qualidade da imagem (1-100) |
| `sizes` | `string` | `'(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw'` | Tamanhos responsivos |
| `blurDataURL` | `string` | `auto` | Blur placeholder customizado |
| `objectFit` | `'contain' \| 'cover' \| 'fill' \| 'none' \| 'scale-down'` | `'cover'` | Como a imagem preenche o container |
| `className` | `string` | `''` | Classes CSS adicionais |

## 🖼️ Uso Direto do Next.js Image

Para casos simples, você pode usar diretamente o `Image` do Next.js:

### Exemplo Básico (Hero Image)

```tsx
import Image from 'next/image'

<Image
  src="/images/hero.jpg"
  alt="CASMARAVILHA"
  width={1920}
  height={1080}
  priority // Para imagens above-the-fold
  placeholder="blur"
/>
```

### Exemplo Completo com Blur Placeholder

```tsx
import Image from 'next/image'

<Image
  src="/images/hero.jpg"
  alt="CASMARAVILHA"
  width={1920}
  height={1080}
  priority // Para imagens above-the-fold
  placeholder="blur"
  blurDataURL="data:image/jpeg;base64,..." // Low quality placeholder
/>
```

**Nota**: Se você não fornecer `blurDataURL`, o Next.js tentará gerar um automaticamente, mas é recomendado fornecer um para melhor performance.

## 🎨 Gerando Blur Placeholders

### Opção 1: Usando plaiceholder.co
1. Acesse https://plaiceholder.co/
2. Faça upload da imagem
3. Copie o `base64` gerado
4. Use como `blurDataURL`

### Opção 2: Usando blurha.sh
1. Acesse https://blurha.sh/
2. Faça upload da imagem
3. Copie o `base64` gerado

### Opção 3: Usando Next.js (programaticamente)
```typescript
import { getBlurDataURL } from '@/lib/image-utils'

const blurDataURL = await getBlurDataURL('/images/hero.jpg')
```

## 📐 Tamanhos Responsivos (sizes)

Configure o atributo `sizes` baseado no layout:

```tsx
// Imagem full-width
sizes="100vw"

// Imagem em grid (3 colunas desktop, 1 coluna mobile)
sizes="(max-width: 768px) 100vw, 33vw"

// Imagem em card (2 colunas desktop, 1 coluna mobile)
sizes="(max-width: 768px) 100vw, 50vw"

// Imagem hero (full-width mobile, 80% desktop)
sizes="(max-width: 768px) 100vw, 80vw"
```

## ⚡ Boas Práticas

### 1. Use `priority` para imagens acima da dobra
```tsx
<OptimizedImage
  src="/images/hero.jpg"
  alt="Hero"
  priority // ✅ Carrega imediatamente
/>
```

### 2. Defina dimensões explícitas
```tsx
// ✅ Bom
<OptimizedImage
  src="/images/hero.jpg"
  width={1920}
  height={1080}
/>

// ❌ Evite (causa layout shift)
<OptimizedImage
  src="/images/hero.jpg"
  // Sem width/height
/>
```

### 3. Use `sizes` apropriado
```tsx
// ✅ Para grid de 3 colunas
sizes="(max-width: 768px) 100vw, 33vw"

// ❌ Evite valores fixos
sizes="500px"
```

### 4. Otimize qualidade baseado no uso
```tsx
// Imagens hero: alta qualidade
quality={90}

// Thumbnails: qualidade média
quality={75}

// Ícones pequenos: qualidade baixa
quality={60}
```

## 🔍 Verificando Otimizações

### 1. DevTools Network Tab
- Verifique o formato servido (AVIF/WebP)
- Confirme o tamanho do arquivo
- Verifique o lazy loading

### 2. Lighthouse
Execute o Lighthouse para verificar:
- Performance score
- Largest Contentful Paint (LCP)
- Cumulative Layout Shift (CLS)

### 3. Next.js Build
```bash
npm run build
```
O build mostra o tamanho otimizado de cada imagem.

## 📊 Formatos Suportados

| Formato | Suporte | Vantagem |
|---------|---------|----------|
| **AVIF** | Chrome 85+, Firefox 93+ | ~50% menor que JPEG |
| **WebP** | Chrome, Firefox, Edge | ~30% menor que JPEG |
| **JPEG/PNG** | Todos | Fallback automático |

## 🚀 Performance Esperada

Com as otimizações implementadas:

- **Redução de tamanho**: 30-50% menor que JPEG/PNG original
- **LCP melhorado**: Imagens acima da dobra carregam mais rápido
- **Bandwidth economizado**: Menos dados transferidos
- **Melhor UX**: Blur placeholder suave durante carregamento

## 📝 Exemplos de Uso

### Hero Image (Above-the-fold)
```tsx
<OptimizedImage
  src="/images/hero.jpg"
  alt="CASMARAVILHA - Automação com IA"
  width={1920}
  height={1080}
  priority
  quality={90}
  sizes="100vw"
/>
```

### Thumbnail em Grid
```tsx
<OptimizedImage
  src="/images/case-study.jpg"
  alt="Case Study"
  width={400}
  height={300}
  sizes="(max-width: 768px) 100vw, 33vw"
  quality={80}
/>
```

### Avatar/Profile Picture
```tsx
<Image
  src="/images/team/member.jpg"
  alt="Team Member"
  width={128}
  height={128}
  className="rounded-full"
  quality={85}
/>
```

## 🔧 Troubleshooting

### Imagem não carrega
- Verifique se o caminho está correto (deve começar com `/`)
- Confirme que a imagem existe em `public/`
- Verifique os domínios permitidos em `next.config.js`

### Imagem muito grande
- Redimensione a imagem antes de adicionar ao projeto
- Use ferramentas como ImageOptim ou Squoosh
- Configure `quality` apropriadamente

### Layout shift
- Sempre defina `width` e `height`
- Use `objectFit` apropriado
- Considere usar aspect-ratio CSS

## 📚 Recursos Adicionais

- [Next.js Image Optimization](https://nextjs.org/docs/pages/api-reference/components/image)
- [Web.dev - Image Optimization](https://web.dev/fast/#optimize-your-images)
- [plaiceholder.co](https://plaiceholder.co/) - Gerador de blur placeholders
- [Squoosh](https://squoosh.app/) - Compressor de imagens

