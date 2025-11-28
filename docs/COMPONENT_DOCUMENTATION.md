# 📚 Documentação de Componentes

Este documento lista todos os componentes React do projeto com sua documentação JSDoc completa.

## 📋 Componentes Documentados

### 1. ROICalculator
**Localização**: `components/ROICalculator.tsx`

Calculadora de ROI interativa que permite aos usuários calcular o retorno sobre investimento de soluções de automação.

**Props**:
- `title` (string, opcional): Título principal
- `defaultValues` (objeto, opcional): Valores padrão para os campos
- `customLabels` (objeto, opcional): Labels personalizados

**Características**:
- Cálculos locais (privacidade garantida)
- Integração com sistema de moedas
- Conversão automática de valores
- Cálculo de ROI e payback

---

### 2. ChatBot
**Localização**: `components/ChatBot.tsx`

Chatbot inteligente com IA que integra com OpenAI API para qualificar leads e fornecer respostas contextualizadas.

**Características**:
- Abertura automática em páginas de serviços (10s)
- Qualificação automática de leads
- Integração com OpenAI API
- Fallback para respostas locais
- Fluxo "Happy Path" otimizado
- Integração com DemoVideo e CalendlyWidget

---

### 3. DataVisualization
**Localização**: `components/DataVisualization.tsx`

Visualização animada que demonstra a transformação de dados desorganizados em estrutura organizada.

**Características**:
- 20 nós de dados animados
- Linhas SVG conectadas
- Partículas flutuantes
- Grid de fundo
- Animações sequenciais

---

### 4. Sandbox
**Localização**: `components/Sandbox.tsx`

Demonstração interativa de processamento de texto com IA em tempo real.

**Características**:
- Processamento local simulado
- Extração de: resumo, pontos-chave, entidades, palavras-chave
- Análise de sentimento
- Etapas de processamento visíveis
- Texto de exemplo disponível

---

### 5. ServiceHero
**Localização**: `components/ServiceHero.tsx`

Hero section para páginas de serviços que conecta problema à solução.

**Props**:
- `icon` (LucideIcon): Ícone do serviço
- `title` (string): Título principal
- `problem` (string): Problema específico do cliente
- `solution` (string): Descrição da solução
- `gradient` (string, opcional): Classes de gradiente

---

### 6. HowItWorks
**Localização**: `components/HowItWorks.tsx`

Visualização passo-a-passo interativa mostrando transformação: processo manual → automação → resultados.

**Props**:
- `title` (string, opcional): Título da seção
- `steps` (Step[]): Array de passos
- `beforeLabel` (string, opcional): Label para estado inicial
- `afterLabel` (string, opcional): Label para estado final

**Características**:
- Layout em 3 colunas
- Passos clicáveis e expansíveis
- Animações suaves
- Descrição expandida

---

### 7. FloatingCTA
**Localização**: `components/FloatingCTA.tsx`

CTA flutuante que aparece após 3 segundos oferecendo ações rápidas de contato.

**Características**:
- Aparece automaticamente após 3s
- Persiste preferência no localStorage
- Rastreamento de eventos via analytics
- Botões: "Falar com Especialista" e "WhatsApp"

---

### 8. Header
**Localização**: `components/Header.tsx`

Cabeçalho principal com navegação completa, seletores de moeda/idioma e dark mode.

**Características**:
- Fixo no topo com backdrop blur
- Mega menu para serviços (desktop)
- Menu hambúrguer (mobile)
- Integra CurrencySelector, LanguageSelector, DarkModeToggle
- CTA "Falar com IA"

---

### 9. Footer
**Localização**: `components/Footer.tsx`

Rodapé completo com informações da empresa, links, newsletter e contatos.

**Características**:
- Layout em grid responsivo (1-2-4 colunas)
- Newsletter com validação
- Telefone formatado por locale
- Links para redes sociais
- Links legais

---

### 10. MultiStepForm
**Localização**: `components/MultiStepForm.tsx`

Formulário multi-step otimizado para mobile com validação em tempo real.

**Props**:
- `steps` (FormStep[]): Array de etapas
- `onSubmit` (Function): Callback de submissão
- `className` (string, opcional): Classes CSS adicionais

**Características**:
- Previne fadiga do usuário
- Validação em tempo real
- Touch-friendly (44x44px mínimo)
- Indicador de progresso
- Preservação de dados entre etapas

---

### 11. LiveDemo
**Localização**: `components/LiveDemo.tsx`

Demonstração interativa ao vivo de diferentes tipos de soluções.

**Props**:
- `type` ('chatbot' | 'dashboard' | 'workflow'): Tipo de demonstração
- `title` (string, opcional): Título customizado
- `description` (string, opcional): Descrição customizada

**Características**:
- Controles: Play, Pause, Reset
- Animações sequenciais
- Métricas dinâmicas (dashboard)
- Visualização passo-a-passo

---

## 📝 Formato de Documentação

Todos os componentes seguem o padrão JSDoc:

```typescript
/**
 * Descrição do componente
 * 
 * Descrição detalhada do que o componente faz e como funciona.
 * 
 * @component
 * @example
 * ```tsx
 * <ComponentName
 *   prop1="value1"
 *   prop2={value2}
 * />
 * ```
 * 
 * @param {Type} paramName - Descrição do parâmetro
 * @returns {JSX.Element} Descrição do retorno
 * 
 * @remarks
 * - Nota importante 1
 * - Nota importante 2
 * 
 * @features
 * - Feature 1
 * - Feature 2
 */
```

## 🔍 Como Usar

A documentação JSDoc é automaticamente reconhecida por:
- **IDEs modernas** (VS Code, WebStorm): Autocomplete e tooltips
- **TypeScript**: Validação de tipos
- **Ferramentas de documentação**: TypeDoc, JSDoc
- **Editores de código**: IntelliSense melhorado

## 📖 Benefícios

1. **Autocomplete Inteligente**: IDEs mostram documentação ao passar o mouse
2. **Validação de Tipos**: TypeScript valida props automaticamente
3. **Manutenção Facilitada**: Documentação próxima ao código
4. **Onboarding Rápido**: Novos desenvolvedores entendem componentes rapidamente
5. **Exemplos Práticos**: Cada componente tem exemplos de uso

## 🚀 Próximos Passos

- [ ] Adicionar documentação para componentes restantes
- [ ] Criar guia de uso de componentes
- [ ] Adicionar exemplos interativos
- [ ] Gerar documentação HTML com TypeDoc

---

**Última atualização**: Documentação inicial criada para 11 componentes principais.

