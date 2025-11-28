/**
 * Testes para o componente Header
 */

import { render, screen } from '@testing-library/react'
import Header from '@/components/Header'

// Mock do next/navigation
jest.mock('next/navigation', () => ({
  useRouter() {
    return {
      push: jest.fn(),
      replace: jest.fn(),
      prefetch: jest.fn(),
      back: jest.fn(),
      pathname: '/',
      query: {},
      asPath: '/',
    }
  },
  usePathname() {
    return '/'
  },
  useSearchParams() {
    return new URLSearchParams()
  },
}))

// Mock do Logo
jest.mock('@/components/Logo', () => {
  return function MockLogo() {
    return <div data-testid="logo">CASMARAVILHA</div>
  }
})

// Mock do DarkModeToggle
jest.mock('@/components/DarkModeToggle', () => {
  return function MockDarkModeToggle() {
    return <button data-testid="dark-mode-toggle">Toggle</button>
  }
})

describe('Header', () => {
  it('deve renderizar o logo', () => {
    render(<Header />)
    expect(screen.getByTestId('logo')).toBeInTheDocument()
  })

  it('deve renderizar o toggle de dark mode', () => {
    render(<Header />)
    expect(screen.getByTestId('dark-mode-toggle')).toBeInTheDocument()
  })

  it('deve ter links de navegação', () => {
    render(<Header />)
    // Verifica se há links de navegação (pode variar dependendo do estado do menu)
    const nav = screen.getByRole('navigation', { hidden: true })
    expect(nav).toBeInTheDocument()
  })
})

