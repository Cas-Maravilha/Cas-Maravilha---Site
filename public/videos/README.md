# 📹 Vídeos de Cases

Esta pasta contém os vídeos de cases reais usados nas páginas de serviços.

## 📋 Estrutura

```
public/videos/
├── case-financeiro.mp4          # Case de automação financeira
├── case-rh.mp4                  # Case de automação de RH
├── case-marketing.mp4           # Case de marketing digital
├── case-agentes-ia.mp4          # Case de agentes de IA
└── README.md                    # Este arquivo
```

## 🎬 Especificações Técnicas

### Formato
- **Codec de Vídeo**: H.264 (MP4)
- **Codec de Áudio**: AAC
- **Resolução**: 1920x1080 (Full HD) ou 1280x720 (HD)
- **Taxa de Frames**: 30fps
- **Duração**: 60-90 segundos

### Otimização
- **Compressão**: Balanceada (qualidade vs tamanho)
- **Tamanho Máximo**: 50MB por vídeo
- **Bitrate**: 5-8 Mbps para 1080p, 3-5 Mbps para 720p

## 📝 Requisitos de Conteúdo

Cada vídeo deve incluir:
1. **Abertura** (5-10s): Apresentação do case
2. **Antes** (15-20s): Situação anterior ao problema
3. **Solução** (20-30s): Como a solução foi implementada
4. **Depois** (15-20s): Resultados alcançados
5. **Depoimento** (10-15s): Testemunho do cliente
6. **Encerramento** (5s): Call-to-action

## 🎨 Thumbnails

Thumbnails devem ser criados em `public/images/cases/` com o mesmo nome do vídeo:
- `case-financeiro-thumb.jpg`
- `case-rh-thumb.jpg`
- etc.

**Especificações do Thumbnail**:
- **Resolução**: 1920x1080 (16:9)
- **Formato**: JPG ou PNG
- **Tamanho**: Máximo 500KB
- **Conteúdo**: Frame representativo do vídeo + texto legível

## 📄 Transcrições

Transcrições completas estão em `public/videos/transcripts/`:
- `case-financeiro.txt`
- `case-rh.txt`
- etc.

## 🔄 Como Adicionar Novo Vídeo

1. Criar vídeo seguindo especificações acima
2. Salvar em `public/videos/`
3. Criar thumbnail em `public/images/cases/`
4. Criar transcrição em `public/videos/transcripts/`
5. Atualizar componente `CaseVideo` na página de serviço correspondente

## 🛠️ Ferramentas Recomendadas

- **Edição**: Adobe Premiere, Final Cut Pro, DaVinci Resolve
- **Compressão**: HandBrake, FFmpeg
- **Thumbnails**: Photoshop, Figma, Canva
- **Transcrição**: Otter.ai, Rev.com, ou manual

## 📊 Checklist de Qualidade

- [ ] Vídeo otimizado (tamanho < 50MB)
- [ ] Áudio claro e sem ruído
- [ ] Legendas/transcrição disponível
- [ ] Thumbnail criado e otimizado
- [ ] Duração entre 60-90 segundos
- [ ] Resolução mínima 720p
- [ ] Testado em diferentes dispositivos

