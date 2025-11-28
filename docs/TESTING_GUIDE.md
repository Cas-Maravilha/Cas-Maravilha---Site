# Guia de Testes em Dispositivos Reais

Este documento fornece um guia completo para testar o site CASMARAVILHA em dispositivos reais, especialmente considerando o contexto de Angola.

## 📱 Dispositivos para Testar

### Smartphones (Prioridade Alta)
- **Android** (diversas versões):
  - Android 8.0+ (Oreo)
  - Android 10+ (mais comum em Angola)
  - Android 12+ (mais recente)
- **iOS**:
  - iPhone 8+ (iOS 13+)
  - iPhone 12+ (iOS 15+)
  - iPhone 14+ (iOS 16+)

### Tablets
- iPad (iOS 13+)
- Tablets Android (10 polegadas)

### Desktop
- Chrome (Windows/Mac)
- Firefox (Windows/Mac)
- Safari (Mac)
- Edge (Windows)

## 🧪 Checklist de Testes

### 1. Performance Mobile

#### Tempo de Carregamento
- [ ] **First Contentful Paint (FCP)**: < 1.5s
- [ ] **Largest Contentful Paint (LCP)**: < 2.5s
- [ ] **Time to Interactive (TTI)**: < 3.5s
- [ ] **Total Blocking Time (TBT)**: < 200ms

**Como testar:**
1. Abra Chrome DevTools (F12)
2. Vá para a aba "Lighthouse"
3. Selecione "Mobile" e "Performance"
4. Execute o teste

#### Otimização de Imagens
- [ ] Imagens carregam em formato WebP
- [ ] Lazy loading funciona corretamente
- [ ] Skeleton screens aparecem durante carregamento
- [ ] Imagens não quebram o layout

### 2. Responsividade

#### Breakpoints
Teste em cada breakpoint:
- [ ] **360px** (xs) - Mobile pequeno
- [ ] **640px** (sm) - Mobile grande
- [ ] **768px** (md) - Tablet
- [ ] **1024px** (lg) - Desktop pequeno
- [ ] **1280px** (xl) - Desktop médio
- [ ] **1536px** (2xl) - Desktop grande

**Como testar:**
1. Chrome DevTools → Toggle Device Toolbar (Ctrl+Shift+M)
2. Teste cada breakpoint
3. Verifique se não há overflow horizontal
4. Verifique se textos não ficam cortados

#### Orientação
- [ ] **Portrait** (vertical) funciona bem
- [ ] **Landscape** (horizontal) funciona bem
- [ ] Transição entre orientações é suave

### 3. Touch Interactions

#### Áreas de Toque
- [ ] Todos os botões têm pelo menos **44x44px**
- [ ] Links são fáceis de tocar
- [ ] Não há elementos muito próximos (evitar toques acidentais)

#### Gestos
- [ ] **Swipe** funciona no carrossel de logos
- [ ] **Scroll** é suave e responsivo
- [ ] **Tap** tem feedback visual imediato
- [ ] **Long press** não interfere com toques normais

### 4. Navegação

#### Menu Mobile
- [ ] Menu hamburger abre/fecha corretamente
- [ ] Categorias visuais são claras
- [ ] Links funcionam corretamente
- [ ] Menu fecha ao clicar em link

#### Mega Menu Desktop
- [ ] Aparece ao hover
- [ ] Ícones e descrições são visíveis
- [ ] Links funcionam corretamente
- [ ] Não desaparece ao mover mouse

### 5. Formulários

#### Multi-Step Form
- [ ] Progresso é claro
- [ ] Validação em tempo real funciona
- [ ] Erros são explicativos
- [ ] Botões de navegação funcionam
- [ ] Dados persistem entre steps

#### Validação
- [ ] Campos obrigatórios são marcados
- [ ] Email válido é verificado
- [ ] Telefone é validado
- [ ] Mensagens de erro são claras

### 6. Dark Mode

#### Funcionalidade
- [ ] Toggle funciona corretamente
- [ ] Preferência é salva no localStorage
- [ ] Respeita preferência do sistema (primeira visita)
- [ ] Transição é suave
- [ ] Todas as páginas suportam dark mode

#### Visual
- [ ] Contraste é adequado
- [ ] Textos são legíveis
- [ ] Cores não ficam muito escuras/claras
- [ ] Gradientes funcionam bem

### 7. PWA (Progressive Web App)

#### Instalação
- [ ] Banner de instalação aparece (Chrome Android)
- [ ] Pode ser instalado via menu
- [ ] Ícone aparece na home screen
- [ ] Nome e descrição estão corretos

#### Funcionalidade Offline
- [ ] Service Worker registra corretamente
- [ ] Páginas principais funcionam offline
- [ ] Cache funciona corretamente
- [ ] Atualizações são detectadas

#### Manifest
- [ ] Manifest.json está correto
- [ ] Ícones estão presentes (todos os tamanhos)
- [ ] Theme color está correto
- [ ] Display mode está correto

### 8. Vídeo Hero

#### Desktop
- [ ] Vídeo carrega automaticamente (silenciado)
- [ ] Controles aparecem ao hover
- [ ] Play/Pause funciona
- [ ] Mute/Unmute funciona
- [ ] Vídeo não excede 5MB

#### Mobile
- [ ] Imagem estática é mostrada
- [ ] Imagem é otimizada
- [ ] Não há tentativa de carregar vídeo

### 9. Carrossel Swipeable

#### Mobile
- [ ] Swipe funciona (esquerda/direita)
- [ ] Indicadores de página são visíveis
- [ ] Auto-play funciona (se habilitado)
- [ ] Transições são suaves

#### Desktop
- [ ] Setas de navegação funcionam
- [ ] Hover effects funcionam
- [ ] Indicadores são clicáveis

### 10. ChatBot (Cas)

#### Funcionalidade
- [ ] Abre ao clicar no botão flutuante
- [ ] Mensagens aparecem corretamente
- [ ] API funciona (se configurada)
- [ ] Fallback funciona (se API falhar)
- [ ] Gatilho automático funciona (10s em página de serviços)

#### Mobile
- [ ] Chat não cobre conteúdo importante
- [ ] Teclado virtual não quebra layout
- [ ] Botões são touch-friendly

### 11. Acessibilidade

#### WCAG
- [ ] Contraste de texto é adequado (AAA)
- [ ] Navegação por teclado funciona
- [ ] Screen readers funcionam
- [ ] Labels são descritivos
- [ ] ARIA attributes estão presentes

### 12. Conexões Lentas

#### Teste em 3G/4G
- [ ] Site carrega em conexão lenta
- [ ] Imagens aparecem progressivamente
- [ ] Skeleton screens aparecem
- [ ] Não há "flash of unstyled content"
- [ ] Service Worker ajuda no cache

**Como simular:**
1. Chrome DevTools → Network
2. Throttling → "Slow 3G" ou "Fast 3G"

## 🌍 Testes Específicos para Angola

### Operadoras
Teste em diferentes operadoras:
- [ ] Unitel
- [ ] Movicel
- [ ] Africell

### Dispositivos Comuns
- [ ] Smartphones Android de entrada (Samsung, Tecno, Infinix)
- [ ] iPhones (se aplicável ao público-alvo)
- [ ] Tablets (menos comum, mas testar)

### Contexto de Uso
- [ ] Funciona bem em áreas com sinal fraco
- [ ] Carrega rápido mesmo com dados limitados
- [ ] Não consome muitos dados móveis

## 🐛 Problemas Comuns e Soluções

### Imagens não carregam
- Verificar se WebP está sendo servido
- Verificar fallback para JPEG/PNG
- Verificar lazy loading

### Menu não abre em mobile
- Verificar z-index
- Verificar event handlers
- Verificar AnimatePresence

### Dark mode não persiste
- Verificar localStorage
- Verificar se script executa no cliente
- Verificar se classe 'dark' é adicionada

### PWA não instala
- Verificar manifest.json
- Verificar HTTPS (obrigatório)
- Verificar service worker

### Vídeo não carrega
- Verificar tamanho do arquivo (< 5MB)
- Verificar formato (MP4 recomendado)
- Verificar autoplay policies do navegador

## 📊 Ferramentas de Teste

### Desktop
- **Chrome DevTools**: Emulação de dispositivos
- **Firefox DevTools**: Responsive Design Mode
- **Safari**: Responsive Design Mode

### Mobile Real
- **Chrome Remote Debugging**: Conectar dispositivo Android
- **Safari Web Inspector**: Conectar iPhone/iPad
- **BrowserStack**: Teste em dispositivos reais na nuvem

### Performance
- **Lighthouse**: Performance, Acessibilidade, SEO
- **PageSpeed Insights**: Google
- **WebPageTest**: Teste global

## ✅ Checklist Final

Antes de lançar:
- [ ] Todos os testes acima passaram
- [ ] Testado em pelo menos 3 dispositivos diferentes
- [ ] Testado em pelo menos 2 navegadores diferentes
- [ ] Performance score > 90 (Lighthouse)
- [ ] Acessibilidade score > 95 (Lighthouse)
- [ ] SEO score > 90 (Lighthouse)
- [ ] PWA instalável e funcional
- [ ] Dark mode funciona em todas as páginas
- [ ] Formulários funcionam corretamente
- [ ] ChatBot funciona (com fallback)

## 📝 Relatório de Testes

Ao finalizar os testes, documente:
1. **Dispositivos testados**: Modelo, OS, navegador
2. **Problemas encontrados**: Descrição e screenshots
3. **Performance**: Métricas do Lighthouse
4. **Observações**: Comportamento específico em Angola

---

**Última atualização**: Janeiro 2024
**Versão do site**: 1.0.0

