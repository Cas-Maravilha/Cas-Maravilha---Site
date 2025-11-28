# Testes Unitários

Este diretório contém os testes unitários do projeto usando Jest e React Testing Library.

## Estrutura

Coloque seus arquivos de teste aqui seguindo uma das convenções:

- `*.test.ts` ou `*.test.tsx` - Testes para arquivos TypeScript/TSX
- `*.spec.ts` ou `*.spec.tsx` - Testes para arquivos TypeScript/TSX

## Exemplos

### Testando um Componente React

```tsx
import { render, screen } from '@testing-library/react'
import { Header } from '@/components/Header'

describe('Header', () => {
  it('deve renderizar o logo', () => {
    render(<Header />)
    expect(screen.getByAltText('Logo')).toBeInTheDocument()
  })
})
```

### Testando um Hook Customizado

```tsx
import { renderHook, act } from '@testing-library/react'
import { useAnalytics } from '@/hooks/useAnalytics'

describe('useAnalytics', () => {
  it('deve inicializar corretamente', () => {
    const { result } = renderHook(() => useAnalytics())
    expect(result.current).toBeDefined()
  })
})
```

## Executar Testes

```bash
# Executar todos os testes
npm run test

# Executar em modo watch
npm run test:watch

# Executar com cobertura
npm run test:coverage
```

