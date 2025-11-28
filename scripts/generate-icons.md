# Gerador de Ícones PWA

## Instruções

Para gerar os ícones necessários para o PWA, você pode usar uma das seguintes opções:

### Opção 1: Usar PWA Asset Generator (Recomendado)

1. Acesse: https://www.pwabuilder.com/imageGenerator
2. Faça upload de uma imagem quadrada (512x512px mínimo)
3. Baixe o pacote gerado
4. Extraia os ícones para `public/icons/`

### Opção 2: Usar ferramenta online

1. Acesse: https://realfavicongenerator.net/
2. Faça upload de uma imagem
3. Configure os tamanhos necessários
4. Baixe e extraia para `public/icons/`

### Opção 3: Criar manualmente

Use um editor de imagens (Photoshop, GIMP, Figma) para criar os seguintes tamanhos:

- `icon-72x72.png`
- `icon-96x96.png`
- `icon-128x128.png`
- `icon-144x144.png`
- `icon-152x152.png`
- `icon-192x192.png`
- `icon-384x384.png`
- `icon-512x512.png`

**Recomendações:**
- Use fundo transparente ou sólido
- Ícone deve ser legível em todos os tamanhos
- Cores devem contrastar bem
- Formato PNG com alta qualidade

### Ícones Necessários

Todos os ícones devem estar em `public/icons/`:

```
public/
  icons/
    icon-72x72.png
    icon-96x96.png
    icon-128x128.png
    icon-144x144.png
    icon-152x152.png
    icon-192x192.png
    icon-384x384.png
    icon-512x512.png
```

### Favicon

Também adicione um favicon.ico na raiz de `public/`:
- `public/favicon.ico` (16x16, 32x32, 48x48)

