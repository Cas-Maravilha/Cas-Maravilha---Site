# 🎬 Guia de Vídeos e Thumbnails

## 📹 Estrutura de Vídeos

### Localização
- **Vídeos**: `public/videos/`
- **Thumbnails**: `public/images/cases/`
- **Transcrições**: `public/videos/transcripts/`

### Arquivos Criados

#### Vídeos (a serem adicionados)
- `case-financeiro.mp4` - Case de automação financeira
- `case-rh.mp4` - Case de automação de RH
- `case-marketing.mp4` - Case de marketing digital
- `case-agentes-ia.mp4` - Case de agentes de IA

#### Transcrições (criadas)
- ✅ `transcripts/case-financeiro.txt`
- ✅ `transcripts/case-rh.txt`
- ✅ `transcripts/case-marketing.txt`
- ✅ `transcripts/case-agentes-ia.txt`

## 🖼️ Como Criar Thumbnails

### Especificações Técnicas

- **Resolução**: 1920x1080 pixels (16:9)
- **Formato**: JPG (recomendado) ou PNG
- **Tamanho**: Máximo 500KB
- **Qualidade**: Alta, mas otimizada para web

### Conteúdo do Thumbnail

Cada thumbnail deve incluir:

1. **Frame Representativo**: Captura do vídeo que mostra o contexto
2. **Texto Legível**: Título do case (ex: "Case: Automação Financeira")
3. **Métrica Principal**: Resultado mais impactante (ex: "-96% Tempo")
4. **Logo da Empresa**: Se aplicável
5. **Call-to-Action Sutil**: "Assista o Case"

### Exemplo de Layout

```
┌─────────────────────────────────┐
│                                 │
│   [Frame do Vídeo]             │
│                                 │
│   Case: Automação Financeira   │
│   -96% Tempo | -94% Custos      │
│                                 │
│   [Logo CASMARAVILHA]           │
└─────────────────────────────────┘
```

### Ferramentas para Criar

#### Opção 1: Captura de Frame + Edição
1. Abrir vídeo no player
2. Pausar no frame mais representativo (segundo 5-10)
3. Capturar screenshot
4. Editar em Photoshop/Figma/Canva:
   - Adicionar texto com métricas
   - Aplicar overlay sutil
   - Adicionar logo
   - Otimizar para web

#### Opção 2: Design do Zero
1. Criar design em Figma/Canva
2. Usar cores da identidade visual:
   - Primária: #0A2463 (azul profundo)
   - Secundária: #00D9FF (ciano)
   - Terciária: #10B981 (verde)
3. Adicionar elementos visuais relacionados ao case
4. Exportar em 1920x1080

### Nomenclatura

Thumbnails devem seguir o padrão:
- `case-financeiro-thumb.jpg`
- `case-rh-thumb.jpg`
- `case-marketing-thumb.jpg`
- `case-agentes-ia-thumb.jpg`

## 📝 Transcrições

### Formato

As transcrições seguem este formato:

```
TRANSCRIÇÃO COMPLETA - [Título]
Duração: [tempo]
Data: [ano]

[timestamp] FALANTE
Texto da fala...

---
MÉTRICAS MENCIONADAS:
- Métrica 1: Valor
- Métrica 2: Valor
```

### Uso nas Páginas

As transcrições são usadas no componente `CaseVideo`:

```tsx
<CaseVideo
  title="Case: Automação de Processos Financeiros"
  videoUrl="/videos/case-financeiro.mp4"
  transcript={transcriptText} // Texto completo da transcrição
/>
```

### Benefícios

1. **Acessibilidade**: Permite que pessoas com deficiência auditiva acessem o conteúdo
2. **SEO**: Texto indexável pelos motores de busca
3. **Download**: Usuários podem baixar a transcrição
4. **Legendas**: Exibidas durante a reprodução

## 🎥 Produção de Vídeos

### Checklist de Produção

- [ ] Roteiro preparado (60-90 segundos)
- [ ] Gravação com áudio claro
- [ ] Edição com transições suaves
- [ ] Legendas/transcrição preparadas
- [ ] Thumbnail criado
- [ ] Otimização de tamanho (< 50MB)
- [ ] Teste em diferentes dispositivos

### Estrutura do Roteiro

1. **Abertura** (5-10s): Apresentação do case
2. **Antes** (15-20s): Situação anterior
3. **Solução** (20-30s): Implementação
4. **Depois** (15-20s): Resultados
5. **Depoimento** (10-15s): Testemunho
6. **Encerramento** (5s): CTA

### Dicas de Produção

- **Áudio**: Usar microfone de qualidade, ambiente silencioso
- **Iluminação**: Natural ou profissional, evitar sombras
- **Enquadramento**: Regra dos terços, olhar para câmera
- **Ritmo**: Manter dinâmico, evitar pausas longas
- **Gráficos**: Incluir métricas visuais quando possível

## 🔄 Processo de Adição

### Passo a Passo

1. **Produzir Vídeo**
   - Gravar seguindo roteiro
   - Editar e otimizar
   - Exportar em MP4 (H.264)

2. **Criar Thumbnail**
   - Capturar frame ou criar design
   - Adicionar texto e métricas
   - Otimizar para web
   - Salvar em `public/images/cases/`

3. **Preparar Transcrição**
   - Transcrever vídeo completo
   - Incluir timestamps
   - Listar métricas mencionadas
   - Salvar em `public/videos/transcripts/`

4. **Adicionar ao Site**
   - Salvar vídeo em `public/videos/`
   - Atualizar componente `CaseVideo`
   - Testar reprodução
   - Verificar acessibilidade

## 📊 Métricas de Sucesso

Acompanhar:
- Taxa de visualização
- Tempo médio assistido
- Taxa de conversão após visualização
- Downloads de transcrição
- Engajamento com CTA

## 🛠️ Ferramentas Recomendadas

### Edição de Vídeo
- Adobe Premiere Pro
- Final Cut Pro
- DaVinci Resolve (gratuito)
- CapCut (mobile)

### Criação de Thumbnails
- Figma
- Canva
- Photoshop
- GIMP (gratuito)

### Transcrição
- Otter.ai (automático)
- Rev.com (profissional)
- Whisper (open source)
- Manual (mais preciso)

### Otimização
- HandBrake (compressão)
- FFmpeg (comando)
- CloudConvert (online)

