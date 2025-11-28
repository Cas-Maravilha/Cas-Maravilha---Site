# 🇦🇴 Otimizações de Conectividade para Angola

Este documento descreve as otimizações implementadas especificamente para melhorar a experiência do usuário em Angola, onde há variações significativas na qualidade de conexão de internet.

## 🎯 Objetivo

Adaptar dinamicamente o carregamento de assets pesados (vídeos, imagens de alta qualidade) baseado na qualidade da conexão do usuário, economizando dados e melhorando a experiência em conexões lentas.

## 🔧 Implementação

### Hook `useAdaptiveLoading`

**Localização**: `hooks/useAdaptiveLoading.ts`

Hook customizado que detecta a qualidade da conexão usando a Network Information API através da biblioteca `react-use`.

#### Funcionalidades

- ✅ Detecta tipo de conexão (`slow-2g`, `2g`, `3g`, `4g`)
- ✅ Detecta se o usuário está online/offline
- ✅ Detecta se o "Data Saver" está ativado
- ✅ Fornece flags para controlar carregamento de assets pesados
- ✅ Fornece informações sobre velocidade de download

#### Uso Básico

```tsx
import { useAdaptiveLoading } from '@/hooks/useAdaptiveLoading'

function MyComponent() {
  const { 
    shouldLoadHeavyAssets, 
    shouldPrefetch, 
    isOnline,
    isSlowConnection,
    isMediumConnection,
    isFastConnection 
  } = useAdaptiveLoading()

  return (
    <>
      {shouldLoadHeavyAssets ? (
        <video src="/high-quality.mp4" />
      ) : (
        <img src="/thumbnail.jpg" alt="Vídeo" />
      )}
    </>
  )
}
```

#### Propriedades Retornadas

| Propriedade | Tipo | Descrição |
|------------|------|-----------|
| `shouldLoadHeavyAssets` | `boolean` | `true` se conexão é 3g ou 4g (adequada para vídeos) |
| `shouldPrefetch` | `boolean` | `true` se conexão não é slow-2g ou 2g |
| `isOnline` | `boolean` | `true` se o usuário está online |
| `isSlowConnection` | `boolean` | `true` se conexão é slow-2g ou 2g |
| `isMediumConnection` | `boolean` | `true` se conexão é 3g |
| `isFastConnection` | `boolean` | `true` se conexão é 4g |
| `effectiveType` | `string \| undefined` | Tipo efetivo da conexão |
| `downlink` | `number \| undefined` | Velocidade de download em Mbps |
| `saveData` | `boolean` | `true` se "Data Saver" está ativado |

## 📦 Componentes Otimizados

### 1. HeroVideo

**Localização**: `components/HeroVideo.tsx`

**Otimizações**:
- ✅ Mostra imagem ao invés de vídeo em conexões lentas
- ✅ Respeita preferência de "Data Saver"
- ✅ Detecta quando usuário está offline

**Comportamento**:
- **Conexão rápida (4g/3g)**: Carrega vídeo normalmente
- **Conexão lenta (2g/slow-2g)**: Mostra apenas imagem estática
- **Offline**: Mostra imagem estática
- **Data Saver ativado**: Mostra imagem estática

### 2. CaseVideo

**Localização**: `components/CaseVideo.tsx`

**Otimizações**:
- ✅ Mostra thumbnail ao invés de vídeo em conexões lentas
- ✅ Exibe mensagem informativa quando conexão é lenta
- ✅ Botão de play desabilitado com explicação

**Comportamento**:
- **Conexão rápida (4g/3g)**: Carrega vídeo normalmente
- **Conexão lenta (2g/slow-2g)**: Mostra thumbnail com overlay informativo
- **Offline**: Mostra thumbnail com mensagem

### 3. OptimizedImage

**Localização**: `components/OptimizedImage.tsx`

**Otimizações**:
- ✅ Ajusta qualidade da imagem baseado na conexão
- ✅ Respeita preferência de "Data Saver"
- ✅ Reduz qualidade automaticamente em conexões lentas

**Qualidade Adaptativa**:
- **Conexão rápida (4g)**: Qualidade original (85% por padrão)
- **Conexão média (3g)**: Qualidade moderada (75%)
- **Conexão lenta (2g/slow-2g)**: Qualidade reduzida (60%)
- **Data Saver ativado**: Qualidade reduzida (60%)

## 🚀 Como Usar em Novos Componentes

### Exemplo 1: Vídeo Condicional

```tsx
import { useAdaptiveLoading } from '@/hooks/useAdaptiveLoading'

function VideoComponent({ videoSrc, thumbnailSrc }) {
  const { shouldLoadHeavyAssets, isOnline } = useAdaptiveLoading()

  if (!shouldLoadHeavyAssets || !isOnline) {
    return <img src={thumbnailSrc} alt="Vídeo" />
  }

  return <video src={videoSrc} />
}
```

### Exemplo 2: Prefetch Condicional

```tsx
import { useAdaptiveLoading } from '@/hooks/useAdaptiveLoading'
import { useEffect } from 'react'

function PrefetchComponent() {
  const { shouldPrefetch } = useAdaptiveLoading()

  useEffect(() => {
    if (shouldPrefetch) {
      // Prefetch apenas em conexões rápidas
      const link = document.createElement('link')
      link.rel = 'prefetch'
      link.href = '/next-page'
      document.head.appendChild(link)
    }
  }, [shouldPrefetch])

  return <div>Conteúdo</div>
}
```

### Exemplo 3: Qualidade de Imagem Adaptativa

```tsx
import { useAdaptiveLoading } from '@/hooks/useAdaptiveLoading'
import OptimizedImage from '@/components/OptimizedImage'

function ImageComponent({ src }) {
  const { isSlowConnection, isMediumConnection } = useAdaptiveLoading()
  
  // Ajustar qualidade baseado na conexão
  const quality = isSlowConnection ? 60 : isMediumConnection ? 75 : 85

  return (
    <OptimizedImage 
      src={src} 
      alt="Imagem" 
      quality={quality}
    />
  )
}
```

## 📊 Benefícios

### Para Usuários

- ✅ **Economia de dados**: Menos consumo em conexões lentas
- ✅ **Carregamento mais rápido**: Assets leves em conexões lentas
- ✅ **Melhor experiência**: Site funciona mesmo em conexões ruins
- ✅ **Respeita preferências**: Considera "Data Saver" do navegador

### Para o Negócio

- ✅ **Maior alcance**: Site acessível mesmo em conexões lentas
- ✅ **Melhor engajamento**: Usuários não desistem por carregamento lento
- ✅ **Redução de bounce rate**: Páginas carregam mais rápido
- ✅ **Melhor SEO**: Performance melhor em conexões lentas

## 🔍 Detecção de Conexão

### Network Information API

O hook usa a [Network Information API](https://developer.mozilla.org/en-US/docs/Web/API/Network_Information_API) através da biblioteca `react-use`.

**Tipos de Conexão**:
- `slow-2g`: Conexão muito lenta (< 50 Kbps)
- `2g`: Conexão 2G (50-70 Kbps)
- `3g`: Conexão 3G (70-700 Kbps)
- `4g`: Conexão 4G (> 700 Kbps)

**Compatibilidade**:
- ✅ Chrome/Edge: Suporte completo
- ✅ Firefox: Suporte completo
- ✅ Safari: Suporte parcial (iOS 13+)
- ⚠️ Navegadores antigos: Fallback para comportamento padrão

### Fallback

Se a Network Information API não estiver disponível:
- Assume conexão adequada se o usuário estiver online
- Mantém funcionalidade básica
- Não quebra a experiência do usuário

## 🧪 Testando

### Simular Conexões Diferentes

#### Chrome DevTools

1. Abra DevTools (F12)
2. Vá para a aba "Network"
3. Selecione "Throttling" e escolha:
   - **Slow 3G**: Simula conexão lenta
   - **Fast 3G**: Simula conexão média
   - **4G**: Simula conexão rápida

#### Firefox DevTools

1. Abra DevTools (F12)
2. Vá para a aba "Network"
3. Clique no ícone de engrenagem
4. Selecione o throttling desejado

### Verificar Comportamento

1. **Conexão Rápida (4G)**:
   - Vídeos devem carregar normalmente
   - Imagens em alta qualidade
   - Prefetch ativo

2. **Conexão Lenta (Slow 3G)**:
   - Vídeos devem mostrar thumbnails
   - Imagens em qualidade reduzida
   - Prefetch desativado

3. **Offline**:
   - Vídeos devem mostrar thumbnails
   - Imagens do cache
   - Mensagens informativas

## 📝 Notas Importantes

### Limitações

- ⚠️ A Network Information API pode não estar disponível em todos os navegadores
- ⚠️ A detecção é baseada em estimativas, não em medições reais
- ⚠️ Alguns navegadores podem não reportar `effectiveType` corretamente

### Boas Práticas

1. **Sempre forneça fallback**: Sempre tenha uma imagem/thumbnail como alternativa
2. **Teste em conexões reais**: Teste em dispositivos móveis reais em Angola
3. **Monitore métricas**: Acompanhe Core Web Vitals para diferentes tipos de conexão
4. **Respeite preferências**: Sempre considere "Data Saver" e preferências do usuário

## 🔄 Próximas Melhorias

- [ ] Adicionar métricas de performance por tipo de conexão
- [ ] Implementar cache inteligente baseado em conexão
- [ ] Adicionar opção manual para usuário escolher qualidade
- [ ] Implementar progressive loading para vídeos
- [ ] Adicionar suporte para múltiplas qualidades de vídeo (HLS/DASH)

## 📚 Recursos

- [Network Information API - MDN](https://developer.mozilla.org/en-US/docs/Web/API/Network_Information_API)
- [react-use - useNetworkState](https://github.com/streamich/react-use/blob/master/docs/useNetworkState.md)
- [Web Vitals](https://web.dev/vitals/)
- [Data Saver API](https://developer.mozilla.org/en-US/docs/Web/API/NetworkInformation/saveData)

---

**Última atualização**: Implementação inicial de otimizações para Angola 🇦🇴

