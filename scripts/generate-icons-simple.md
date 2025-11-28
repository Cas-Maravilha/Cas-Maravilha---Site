# 🎨 Gerador de Ícones PWA - Guia Rápido

## Opção 1: Script Automático (Recomendado)

### Passo 1: Instalar dependência
```bash
npm install sharp
```

### Passo 2: Executar script
```bash
node scripts/generate-pwa-icons.js
```

Isso gerará todos os ícones necessários em `public/icons/` automaticamente!

---

## Opção 2: Ferramenta Online (Mais Fácil)

### PWA Builder Image Generator
1. Acesse: https://www.pwabuilder.com/imageGenerator
2. Faça upload de uma imagem quadrada (512x512px mínimo)
   - Pode usar o `public/icons/icon-base.svg` convertido para PNG
   - Ou criar uma imagem personalizada
3. Clique em "Generate"
4. Baixe o pacote ZIP
5. Extraia todos os arquivos para `public/icons/`

### RealFaviconGenerator
1. Acesse: https://realfavicongenerator.net/
2. Faça upload de uma imagem (512x512px recomendado)
3. Configure as opções
4. Baixe e extraia para `public/icons/`

---

## Opção 3: Manual (Figma/Photoshop)

### Tamanhos Necessários
Crie os seguintes arquivos PNG em `public/icons/`:

- ✅ `icon-72x72.png`
- ✅ `icon-96x96.png`
- ✅ `icon-128x128.png`
- ✅ `icon-144x144.png`
- ✅ `icon-152x152.png`
- ✅ `icon-192x192.png`
- ✅ `icon-384x384.png`
- ✅ `icon-512x512.png`

### Recomendações
- **Formato**: PNG com fundo transparente ou sólido
- **Qualidade**: Alta resolução
- **Cores**: Use o gradiente violeta → cyan (#8B5CF6 → #06B6D4)
- **Legibilidade**: Ícone deve ser claro mesmo em 72x72px

---

## Opção 4: Converter SVG para PNG

Se você tem o `icon-base.svg`:

### Online
1. Acesse: https://cloudconvert.com/svg-to-png
2. Faça upload do `public/icons/icon-base.svg`
3. Configure tamanhos: 72, 96, 128, 144, 152, 192, 384, 512
4. Baixe e renomeie conforme necessário

### Comando (ImageMagick)
```bash
# Instalar ImageMagick primeiro
convert -background none -resize 72x72 public/icons/icon-base.svg public/icons/icon-72x72.png
convert -background none -resize 96x96 public/icons/icon-base.svg public/icons/icon-96x96.png
# ... repita para cada tamanho
```

---

## ✅ Verificação

Após gerar os ícones, verifique:

1. Todos os arquivos estão em `public/icons/`
2. Todos os tamanhos estão presentes
3. Arquivos são PNG válidos
4. Teste o PWA:
   ```bash
   npm run dev
   ```
   - Abra DevTools → Application → Manifest
   - Verifique se os ícones aparecem

---

## 🎨 Design Sugerido

O ícone base (`icon-base.svg`) já está criado com:
- Gradiente violeta → cyan
- Diamante/Sparkle (símbolo da CASMARAVILHA)
- Texto "CAS" (opcional)

Você pode:
- Editar o SVG para personalizar
- Usar como base para criar versão final
- Substituir por logo oficial da empresa

---

## 🚀 Próximo Passo

Após gerar os ícones, teste a instalação do PWA:
1. Execute `npm run dev`
2. Acesse em dispositivo móvel
3. Tente instalar o PWA
4. Verifique se o ícone aparece na home screen

