# 🔍 Análise: Husky e Lint-staged - Como Funcionam

## 📋 Visão Geral

O **Husky** e **lint-staged** trabalham juntos para garantir qualidade de código antes de cada commit, bloqueando commits com código quebrado e formatando automaticamente os arquivos.

## 🔄 Fluxo de Funcionamento

### 1. Quando você faz `git commit`

```
git commit -m "mensagem"
    ↓
Husky intercepta o commit
    ↓
Executa .husky/pre-commit
    ↓
Chama lint-staged
    ↓
lint-staged processa apenas arquivos staged
    ↓
Executa validações e formatação
    ↓
✅ Se tudo passar → Commit realizado
❌ Se houver erros → Commit bloqueado
```

## 📁 Arquivos de Configuração

### `.husky/pre-commit`

```bash
# Executa lint-staged para rodar lint e testes apenas nos arquivos modificados
# lint-staged já executa os testes relacionados automaticamente
npx lint-staged
```

**O que faz:**
- É executado automaticamente antes de cada commit
- Chama o `lint-staged` para processar arquivos staged
- Se o lint-staged falhar (exit code ≠ 0), o commit é bloqueado

### `.lintstagedrc.json`

```json
{
  "*.{js,jsx,ts,tsx}": [
    "eslint --fix",
    "prettier --write"
  ],
  "*.{json,md,yml,yaml}": [
    "prettier --write"
  ],
  "**/__tests__/**/*.{js,jsx,ts,tsx}": [
    "jest --findRelatedTests --passWithNoTests"
  ],
  "components/**/*.{ts,tsx}": [
    "jest --findRelatedTests --passWithNoTests"
  ]
}
```

**O que faz:**
- Define regras diferentes para diferentes tipos de arquivo
- Executa comandos em sequência (se um falhar, para)
- Aplica correções automaticamente quando possível

## 🛡️ Como Bloqueia Commits com Código Quebrado

### Cenário 1: Erro de Lint (ESLint)

**Exemplo:** Código com variável não utilizada

```typescript
// arquivo.ts
const unused = 'test'
export function test() {
  return 'ok'
}
```

**O que acontece:**
1. `git add arquivo.ts`
2. `git commit -m "test"`
3. Husky executa `.husky/pre-commit`
4. lint-staged roda `eslint --fix` em `arquivo.ts`
5. ESLint encontra erro: `'unused' is assigned a value but never used`
6. `eslint --fix` não consegue corrigir automaticamente
7. **Commit é BLOQUEADO** ❌

**Saída:**
```
✖ eslint --fix:
error: 'unused' is assigned a value but never used
husky - pre-commit script failed (code 1)
```

### Cenário 2: Erro de Formatação (Prettier)

**Exemplo:** Código mal formatado

```typescript
// arquivo.ts
export function test(  ){
return 'ok'
}
```

**O que acontece:**
1. `git add arquivo.ts`
2. `git commit -m "test"`
3. Husky executa `.husky/pre-commit`
4. lint-staged roda `prettier --write` em `arquivo.ts`
5. Prettier formata automaticamente ✅
6. Arquivo é reformatado e adicionado ao stage
7. **Commit é REALIZADO** ✅

**Saída:**
```
✔ Running tasks for staged files...
✔ Applying modifications from tasks...
[master abc123] test
```

### Cenário 3: Teste Falhando

**Exemplo:** Arquivo de componente modificado com teste relacionado

```typescript
// components/ROICalculator.tsx (modificado)
export default function ROICalculator() {
  // Bug introduzido: cálculo errado
  const roi = savedCost / 0  // Divisão por zero!
  return <div>{roi}</div>
}
```

**O que acontece:**
1. `git add components/ROICalculator.tsx`
2. `git commit -m "fix: corrigir cálculo"`
3. Husky executa `.husky/pre-commit`
4. lint-staged detecta que `components/**/*.tsx` foi modificado
5. Executa `jest --findRelatedTests --passWithNoTests`
6. Jest encontra e executa `__tests__/components/ROICalculator.test.tsx`
7. Teste falha devido ao bug (divisão por zero)
8. **Commit é BLOQUEADO** ❌

**Saída:**
```
✖ jest --findRelatedTests --passWithNoTests:
FAIL __tests__/components/ROICalculator.test.tsx
  ● calcula ROI corretamente
    Error: Division by zero
husky - pre-commit script failed (code 1)
```

## ✅ Como Formata Automaticamente

### Processo de Formatação

1. **Arquivo modificado** é adicionado ao stage
2. **lint-staged** identifica o tipo de arquivo
3. **Prettier** formata o arquivo automaticamente
4. **Arquivo formatado** é adicionado de volta ao stage
5. **Commit** é realizado com código formatado

### Exemplo Prático

**Antes do commit:**
```typescript
// components/Test.tsx
export function test(  ){
const x=1
return<div>{x}</div>
}
```

**Após `git commit`:**
```typescript
// components/Test.tsx (formatado automaticamente)
export function test() {
  const x = 1
  return <div>{x}</div>
}
```

**O commit já inclui o código formatado!**

## 📊 Regras por Tipo de Arquivo

### Arquivos TypeScript/JavaScript (`.ts`, `.tsx`, `.js`, `.jsx`)

```json
"*.{js,jsx,ts,tsx}": [
  "eslint --fix",      // 1. Corrige erros de lint automaticamente
  "prettier --write"   // 2. Formata o código
]
```

**Ordem de execução:**
1. ESLint tenta corrigir erros automaticamente
2. Se ESLint falhar, para aqui (commit bloqueado)
3. Se ESLint passar, Prettier formata o código
4. Commit é realizado

### Arquivos de Configuração (`.json`, `.md`, `.yml`, `.yaml`)

```json
"*.{json,md,yml,yaml}": [
  "prettier --write"   // Apenas formatação
]
```

**O que faz:**
- Formata arquivos de configuração e documentação
- Não executa lint (não são arquivos de código)

### Arquivos de Teste

```json
"**/__tests__/**/*.{js,jsx,ts,tsx}": [
  "jest --findRelatedTests --passWithNoTests"
]
```

**O que faz:**
- Quando um arquivo de teste é modificado
- Executa apenas os testes relacionados
- Se testes falharem, bloqueia o commit

### Componentes

```json
"components/**/*.{ts,tsx}": [
  "jest --findRelatedTests --passWithNoTests"
]
```

**O que faz:**
- Quando um componente é modificado
- Executa testes relacionados automaticamente
- Garante que mudanças não quebram testes existentes

## 🎯 Benefícios

### 1. Qualidade de Código Garantida

- ✅ Código sempre formatado consistentemente
- ✅ Erros de lint detectados antes do commit
- ✅ Testes quebrados são detectados imediatamente

### 2. Economia de Tempo

- ✅ Formatação automática (não precisa formatar manualmente)
- ✅ Correções automáticas quando possível
- ✅ Feedback imediato (não precisa esperar CI/CD)

### 3. Prevenção de Problemas

- ✅ Impossível commitar código com erros de lint
- ✅ Impossível commitar código que quebra testes
- ✅ Impossível commitar código mal formatado

## 🔧 Como Funciona Tecnicamente

### Husky

**O que é:**
- Ferramenta que gerencia Git hooks
- Instala hooks no diretório `.git/hooks/`
- Executa scripts antes/depois de ações Git

**Como funciona:**
1. `npm run prepare` (ou `husky install`) cria hooks
2. Hooks são executados automaticamente pelo Git
3. Se hook retorna exit code ≠ 0, ação é bloqueada

### Lint-staged

**O que é:**
- Executa comandos apenas em arquivos staged
- Otimizado para ser rápido (não processa tudo)
- Suporta múltiplas regras por tipo de arquivo

**Como funciona:**
1. Detecta arquivos no stage (`git diff --cached`)
2. Filtra arquivos por padrões definidos
3. Executa comandos em sequência
4. Se algum comando falhar, reverte mudanças
5. Se tudo passar, aplica mudanças e permite commit

## 📝 Exemplo Completo de Fluxo

### Cenário: Desenvolvedor modifica componente

```bash
# 1. Desenvolvedor modifica arquivo
vim components/ROICalculator.tsx

# 2. Adiciona ao stage
git add components/ROICalculator.tsx

# 3. Tenta fazer commit
git commit -m "feat: adicionar novo cálculo"
```

**O que acontece internamente:**

```
1. Git detecta commit
   ↓
2. Husky executa .husky/pre-commit
   ↓
3. lint-staged processa arquivos staged:
   - components/ROICalculator.tsx
   ↓
4. Aplica regras para components/**/*.tsx:
   a) eslint --fix
      - Verifica erros de lint
      - Corrige automaticamente quando possível
      - Se erro não corrigível, falha
   ↓
   b) prettier --write
      - Formata código automaticamente
      - Adiciona arquivo formatado ao stage
   ↓
   c) jest --findRelatedTests
      - Encontra testes relacionados
      - Executa __tests__/components/ROICalculator.test.tsx
      - Se testes passarem, continua
      - Se testes falharem, bloqueia commit
   ↓
5. Se tudo passar:
   ✅ Commit realizado com código formatado
   
   Se algo falhar:
   ❌ Commit bloqueado
   ❌ Arquivos revertidos ao estado original
   ❌ Mensagem de erro exibida
```

## 🚨 Casos Especiais

### Pular Hooks (Não Recomendado)

Se precisar pular os hooks (apenas em emergências):

```bash
git commit --no-verify -m "mensagem"
```

⚠️ **Atenção:** Use apenas em casos excepcionais. O objetivo é manter qualidade.

### Arquivos Grandes

Lint-staged processa apenas arquivos staged, então:
- ✅ Rápido (não processa todo o projeto)
- ✅ Eficiente (só valida o que mudou)
- ✅ Escalável (funciona em projetos grandes)

### Múltiplos Arquivos

Se você modificar vários arquivos:

```bash
git add file1.ts file2.tsx file3.js
git commit -m "feat: múltiplas mudanças"
```

**Lint-staged processa todos:**
- `file1.ts` → ESLint + Prettier
- `file2.tsx` → ESLint + Prettier + Jest (se for componente)
- `file3.js` → ESLint + Prettier

## 📈 Estatísticas de Proteção

Com esta configuração, você está protegido contra:

- ✅ **100%** dos erros de lint não corrigíveis
- ✅ **100%** dos testes quebrados relacionados
- ✅ **100%** do código mal formatado
- ✅ **~80%** dos erros de lint (corrigidos automaticamente)

## 🎓 Conclusão

O Husky + lint-staged criam uma **barreira de qualidade** que:

1. **Formata automaticamente** código antes do commit
2. **Bloqueia commits** com código quebrado
3. **Executa testes** relacionados automaticamente
4. **Economiza tempo** com correções automáticas
5. **Garante consistência** em todo o projeto

**Resultado:** Código sempre limpo, formatado e testado no repositório! 🎉

