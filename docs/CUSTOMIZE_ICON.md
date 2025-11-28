# 🎨 Guia de Personalização do Ícone PWA

## 📝 Visão Geral

O ícone PWA está localizado em `public/icons/icon-base.svg`. Este arquivo SVG é usado como base para gerar todos os tamanhos de ícones necessários.

## 🎯 Estrutura do SVG Atual

O ícone atual contém:
- **Background**: Gradiente violeta (#8B5CF6) → cyan (#06B6D4)
- **Diamante**: Símbolo rotacionado da CASMARAVILHA
- **Sparkles**: Pequenos círculos ao redor
- **Texto**: "CAS" em destaque
- **Linha decorativa**: Acento sutil

## ✏️ Como Editar

### Opção 1: Editor de Código (Recomendado)

1. Abra `public/icons/icon-base.svg` no seu editor
2. Edite diretamente o código SVG
3. Salve o arquivo
4. Regenerar ícones:
   ```bash
   node scripts/generate-pwa-icons.js
   ```

### Opção 2: Editor Visual

1. Abra `public/icons/icon-base.svg` no:
   - **Figma** (recomendado)
   - **Adobe Illustrator**
   - **Inkscape** (gratuito)
   - **Online**: https://boxy-svg.com/

2. Edite visualmente
3. Exporte como SVG
4. Substitua o arquivo original
5. Regenerar ícones:
   ```bash
   node scripts/generate-pwa-icons.js
   ```

## 🎨 Elementos Editáveis

### Cores

```xml
<!-- Background Gradient -->
<linearGradient id="bgGradient">
  <stop offset="0%" style="stop-color:#8B5CF6"/> <!-- Violeta -->
  <stop offset="100%" style="stop-color:#06B6D4"/> <!-- Cyan -->
</linearGradient>

<!-- Para mudar cores, altere os valores hex -->
```

### Tamanho do Diamante

```xml
<!-- Main Diamond - altere o valor "90" para mudar tamanho -->
<path d="M0,-90 L52.028,-37.972 L90,0 ..." />
```

### Posição do Texto

```xml
<!-- Text "CAS" - altere translate(256, 380) para mover -->
<g transform="translate(256, 380)">
  <text>CAS</text>
</g>
```

### Remover Elementos

Para remover um elemento, simplesmente delete ou comente a tag:

```xml
<!-- Para remover texto, comente ou delete: -->
<!-- <text>CAS</text> -->

<!-- Para remover sparkles, comente ou delete: -->
<!-- <circle cx="0" cy="-130" ... /> -->
```

## 🖼️ Usar Logo Oficial

### Substituir por Logo PNG/JPG

1. **Converter para SVG primeiro:**
   - Use: https://convertio.co/pt/png-svg/
   - Ou: https://cloudconvert.com/png-to-svg

2. **Otimizar SVG:**
   - Remova elementos desnecessários
   - Certifique-se de que é quadrado (512x512)
   - Mantenha fundo transparente ou sólido

3. **Substituir arquivo:**
   ```bash
   # Substitua icon-base.svg pelo seu logo
   cp seu-logo.svg public/icons/icon-base.svg
   ```

4. **Regenerar:**
   ```bash
   node scripts/generate-pwa-icons.js
   ```

### Usar Logo SVG Existente

1. Abra o logo SVG
2. Certifique-se de que:
   - ViewBox é `0 0 512 512` (ou ajuste)
   - Tamanho é 512x512
   - Fundo está definido

3. Substitua `icon-base.svg`
4. Regenerar ícones

## 🎨 Exemplos de Personalização

### Exemplo 1: Mudar Cores

```xml
<!-- Cores da marca personalizadas -->
<linearGradient id="bgGradient">
  <stop offset="0%" style="stop-color:#FF6B6B"/> <!-- Vermelho -->
  <stop offset="100%" style="stop-color:#4ECDC4"/> <!-- Verde água -->
</linearGradient>
```

### Exemplo 2: Remover Texto

```xml
<!-- Comente ou delete esta seção -->
<!-- <text>CAS</text> -->
```

### Exemplo 3: Adicionar Logo Personalizado

```xml
<!-- Adicione uma imagem ou path customizado -->
<image href="/logo.svg" x="100" y="100" width="312" height="312"/>
```

### Exemplo 4: Mudar Forma do Ícone

```xml
<!-- Em vez de diamante, use círculo -->
<circle cx="256" cy="256" r="200" fill="url(#bgGradient)"/>
```

## ✅ Checklist de Personalização

Após editar, verifique:

- [ ] SVG é válido (abre em navegador)
- [ ] Tamanho é 512x512
- [ ] Cores têm bom contraste
- [ ] Ícone é legível em tamanhos pequenos (72x72)
- [ ] Fundo está definido (transparente ou sólido)
- [ ] Regenerou todos os ícones
- [ ] Testou em dispositivo real

## 🔄 Regenerar Ícones

Sempre que editar o SVG:

```bash
node scripts/generate-pwa-icons.js
```

Isso gerará todos os 8 tamanhos necessários automaticamente.

## 🧪 Testar Mudanças

1. **Preview local:**
   - Acesse: `http://localhost:3000/pwa-preview`
   - Veja todos os tamanhos de ícones

2. **Teste em dispositivo:**
   - Instale o PWA
   - Verifique se o ícone aparece corretamente
   - Teste em diferentes tamanhos de tela

## 📐 Especificações Técnicas

### Tamanhos Necessários
- 72x72, 96x96, 128x128, 144x144, 152x152, 192x192, 384x384, 512x512

### Formato
- PNG (gerado automaticamente do SVG)
- Fundo pode ser transparente ou sólido
- Alta qualidade (sem compressão excessiva)

### Design Guidelines
- **Simples**: Funciona bem em tamanhos pequenos
- **Contraste**: Cores contrastantes para legibilidade
- **Reconhecível**: Identificável mesmo em 72x72px
- **Consistente**: Alinhado com a marca

## 🎯 Recomendações

1. **Mantenha simples**: Ícones complexos não funcionam bem em tamanhos pequenos
2. **Use cores vibrantes**: Melhor visibilidade
3. **Teste em tamanhos pequenos**: Sempre verifique como fica em 72x72px
4. **Mantenha proporções**: Não distorça o design
5. **Considere dark mode**: Se o site tem dark mode, o ícone deve funcionar em ambos

## 🚀 Próximos Passos

Após personalizar:

1. ✅ Regenerar ícones
2. ✅ Testar em `/pwa-preview`
3. ✅ Instalar em dispositivo real
4. ✅ Verificar em diferentes tamanhos
5. ✅ Fazer deploy

---

**Dúvidas?** Consulte `docs/PWA_TESTING_GUIDE.md` para mais informações sobre testes.

