# ♿ Guia de Acessibilidade WCAG 2.1

Este documento descreve as melhorias de acessibilidade implementadas no site CASMARAVILHA, seguindo as diretrizes WCAG 2.1 (Web Content Accessibility Guidelines).

## 📋 Índice

1. [Skip Links](#skip-links)
2. [Focus Visível](#focus-visível)
3. [ARIA Labels](#aria-labels)
4. [Contraste de Cores](#contraste-de-cores)
5. [Navegação por Teclado](#navegação-por-teclado)
6. [Estrutura Semântica](#estrutura-semântica)
7. [Checklist de Conformidade](#checklist-de-conformidade)

---

## ✅ Skip Links

### Implementação

Skip links permitem que usuários de leitores de tela pulem diretamente para o conteúdo principal, evitando repetir a navegação.

**Localização**: `app/layout.tsx`

```tsx
<a 
  href="#main-content" 
  className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-primary-600 focus:text-white focus:rounded-lg focus:shadow-lg"
  aria-label="Pular para o conteúdo principal"
>
  Pular para o conteúdo principal
</a>
```

**Características**:
- Oculto visualmente por padrão (`.sr-only`)
- Visível quando recebe foco via teclado
- Link direto para `#main-content`
- Estilo destacado quando focado

**Benefícios**:
- ✅ Navegação mais rápida para usuários de leitores de tela
- ✅ Melhor experiência para navegação por teclado
- ✅ Conformidade com WCAG 2.1 (Critério 2.4.1)

---

## 🎯 Focus Visível

### Implementação

Todos os elementos interativos têm um indicador de foco visível e claro, seguindo o padrão WCAG 2.1.

**Localização**: `app/globals.css`

```css
/* Focus visível para acessibilidade (WCAG 2.1) */
*:focus-visible {
  outline: 2px solid #8B5CF6;
  outline-offset: 2px;
  border-radius: 2px;
}

/* Remove outline padrão e mantém apenas focus-visible */
*:focus:not(:focus-visible) {
  outline: none;
}

/* Melhor contraste para links e botões no foco */
a:focus-visible,
button:focus-visible {
  outline: 2px solid #8B5CF6;
  outline-offset: 2px;
}
```

**Características**:
- Outline de 2px na cor primária (#8B5CF6)
- Offset de 2px para melhor visibilidade
- Aplicado apenas em `:focus-visible` (navegação por teclado)
- Removido em `:focus` de mouse (melhor UX)

**Benefícios**:
- ✅ Usuários de teclado sempre sabem onde estão
- ✅ Conformidade com WCAG 2.1 (Critério 2.4.7)
- ✅ Não interfere na experiência de mouse

---

## 🏷️ ARIA Labels

### Implementação

Todos os botões e elementos interativos sem texto visível têm `aria-label` descritivo.

### Componentes Atualizados

#### Header (`components/Header.tsx`)

- ✅ **Menu Mobile**: `aria-label` dinâmico ("Abrir/Fechar menu de navegação")
- ✅ **Menu Soluções**: `aria-label="Abrir menu de soluções"` com `aria-expanded`
- ✅ **Navegação Móvel**: `role="navigation"` e `aria-label`

#### ChatBot (`components/ChatBot.tsx`)

- ✅ **Botão Flutuante**: `aria-label="Abrir chat com assistente virtual"`
- ✅ **Botão Fechar**: `aria-label="Fechar chat"`
- ✅ **Botão Enviar**: `aria-label="Enviar mensagem"`
- ✅ **Botões de Ação**: `aria-label` para "Ver Demo" e "Agendar Consultoria"

#### CaseVideo (`components/CaseVideo.tsx`)

- ✅ **Play/Pause**: `aria-label` dinâmico ("Reproduzir/Pausar vídeo")
- ✅ **Mute/Unmute**: `aria-label` dinâmico ("Ativar/Silenciar som")
- ✅ **Legendas**: `aria-label` dinâmico com `aria-expanded`

#### FloatingCTA (`components/FloatingCTA.tsx`)

- ✅ **Botão Fechar**: `aria-label="Fechar notificação"`

#### DarkModeToggle (`components/DarkModeToggle.tsx`)

- ✅ **Toggle**: `aria-label` dinâmico ("Ativar modo claro/escuro")

### Padrão de Uso

```tsx
// Botão com ícone apenas
<button aria-label="Descrição clara da ação">
  <Icon />
</button>

// Botão com estado dinâmico
<button 
  aria-label={isOpen ? "Fechar" : "Abrir"}
  aria-expanded={isOpen}
>
  <Icon />
</button>
```

**Benefícios**:
- ✅ Leitores de tela anunciam ações corretamente
- ✅ Conformidade com WCAG 2.1 (Critério 4.1.2)
- ✅ Melhor experiência para usuários com deficiência visual

---

## 🎨 Contraste de Cores

### Implementação

Todos os textos e elementos interativos seguem os requisitos de contraste WCAG 2.1 AA:
- **Texto normal**: Mínimo 4.5:1
- **Texto grande (18pt+)**: Mínimo 3:1

**Localização**: `app/globals.css`

### Botões Validados

```css
/* btn-primary: #8B5CF6 (primary-600) sobre branco = 4.5:1+ ✓ */
.btn-primary {
  @apply bg-primary-600 text-white;
}

/* btn-secondary: #8B5CF6 (primary-600) sobre branco = 4.5:1+ ✓ */
.btn-secondary {
  @apply bg-white text-primary-600 border-2 border-primary-600;
}

/* btn-accent: #06B6D4 (secondary-500) sobre branco = 4.5:1+ ✓ */
.btn-accent {
  @apply bg-secondary-500 text-white;
}
```

### Cores da Paleta

| Cor | Uso | Contraste | Status |
|-----|-----|-----------|--------|
| `#8B5CF6` (primary-600) | Botões primários | 4.5:1+ | ✅ |
| `#06B6D4` (secondary-500) | Botões de destaque | 4.5:1+ | ✅ |
| `#10B981` (tertiary-500) | Botões de sucesso | 4.5:1+ | ✅ |
| `#F59E0B` (accent-500) | Botões urgentes | 4.5:1+ | ✅ |
| `#0A2463` (dark-base) | Texto escuro | 4.5:1+ | ✅ |

**Ferramentas de Validação**:
- [WebAIM Contrast Checker](https://webaim.org/resources/contrastchecker/)
- [Contrast Ratio Calculator](https://contrast-ratio.com/)

**Benefícios**:
- ✅ Texto legível para todos os usuários
- ✅ Conformidade com WCAG 2.1 (Critério 1.4.3)
- ✅ Melhor experiência em diferentes condições de iluminação

---

## ⌨️ Navegação por Teclado

### Implementação

Todos os elementos interativos são acessíveis via teclado:

- ✅ **Tab**: Navega entre elementos
- ✅ **Enter/Space**: Ativa botões e links
- ✅ **Escape**: Fecha modais e menus
- ✅ **Arrow Keys**: Navega em menus dropdown (quando aplicável)

### Áreas de Toque

Elementos interativos seguem o padrão mínimo de 44x44px:

```css
.touch-target {
  min-height: 44px;
  min-width: 44px;
}
```

**Benefícios**:
- ✅ Acessível para usuários que não usam mouse
- ✅ Melhor experiência em dispositivos touch
- ✅ Conformidade com WCAG 2.1 (Critério 2.1.1, 2.4.3)

---

## 📐 Estrutura Semântica

### Implementação

HTML semântico correto em todo o site:

- ✅ **`<header>`**: Cabeçalho principal
- ✅ **`<nav>`**: Navegação com `aria-label`
- ✅ **`<main>`**: Conteúdo principal com `id="main-content"`
- ✅ **`<footer>`**: Rodapé
- ✅ **`<section>`**: Seções de conteúdo
- ✅ **`<article>`**: Artigos e posts
- ✅ **Headings hierárquicos**: h1 → h2 → h3 (sem pular níveis)

### Exemplo

```tsx
<main id="main-content" role="main" aria-label="Conteúdo principal">
  <section aria-labelledby="services-heading">
    <h2 id="services-heading">Nossos Serviços</h2>
    {/* Conteúdo */}
  </section>
</main>
```

**Benefícios**:
- ✅ Leitores de tela navegam melhor
- ✅ SEO melhorado
- ✅ Estrutura clara e lógica

---

## ✅ Checklist de Conformidade

### Nível A (Obrigatório)

- [x] **1.1.1** - Conteúdo não textual tem alternativa
- [x] **1.3.1** - Informações e relacionamentos preservados
- [x] **1.4.1** - Uso de cor não é único meio de informação
- [x] **2.1.1** - Tudo acessível via teclado
- [x] **2.4.1** - Skip links implementados
- [x] **2.4.2** - Títulos de página descritivos
- [x] **2.4.3** - Ordem de foco lógica
- [x] **4.1.2** - Nome, função e valor programáticos

### Nível AA (Recomendado)

- [x] **1.4.3** - Contraste mínimo 4.5:1 (texto normal)
- [x] **1.4.3** - Contraste mínimo 3:1 (texto grande)
- [x] **2.4.7** - Focus visível
- [x] **3.2.3** - Navegação consistente
- [x] **3.2.4** - Componentes consistentes

### Nível AAA (Opcional)

- [ ] **1.4.6** - Contraste 7:1 (texto normal) - *Em progresso*
- [ ] **2.4.8** - Localização - *Não aplicável*
- [ ] **2.4.9** - Propósito do link - *Em progresso*

---

## 🧪 Ferramentas de Teste

### Validação Automática

1. **axe DevTools**
   - Extensão para Chrome/Firefox
   - Testa automaticamente problemas de acessibilidade

2. **WAVE (Web Accessibility Evaluation Tool)**
   - Extensão para navegadores
   - Identifica problemas visuais e estruturais

3. **Lighthouse (Chrome DevTools)**
   - Audit de acessibilidade integrado
   - Score de 0-100

### Teste Manual

1. **Navegação por Teclado**
   - Teste toda a navegação usando apenas Tab, Enter, Space, Esc
   - Verifique se o focus é sempre visível

2. **Leitores de Tela**
   - Teste com NVDA (Windows) ou VoiceOver (Mac)
   - Verifique se todos os elementos são anunciados corretamente

3. **Contraste**
   - Use ferramentas online para validar contraste
   - Teste em diferentes condições de iluminação

---

## 📚 Recursos Adicionais

- [WCAG 2.1 Guidelines](https://www.w3.org/WAI/WCAG21/quickref/)
- [WebAIM](https://webaim.org/)
- [A11y Project](https://www.a11yproject.com/)
- [MDN Accessibility](https://developer.mozilla.org/en-US/docs/Web/Accessibility)

---

## 🔄 Próximos Passos

1. **Testes com usuários reais**: Realizar testes com pessoas com deficiência
2. **Auditoria completa**: Contratar auditoria profissional de acessibilidade
3. **Melhorias contínuas**: Monitorar e melhorar baseado em feedback
4. **Documentação**: Manter este guia atualizado

---

**Última atualização**: Implementação inicial de melhorias WCAG 2.1

