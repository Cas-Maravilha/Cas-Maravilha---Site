/**
 * Testes para o componente Footer
 */

import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import Footer from '@/components/Footer'

// Mock do next/navigation
jest.mock('next/navigation', () => ({
  useRouter() {
    return {
      push: jest.fn(),
      replace: jest.fn(),
      prefetch: jest.fn(),
    }
  },
  usePathname() {
    return '/'
  },
}))

describe('Footer', () => {
  it('deve renderizar o nome da empresa', () => {
    render(<Footer />)
    expect(screen.getByText('CASMARAVILHA')).toBeInTheDocument()
  })

  it('deve renderizar links de redes sociais', () => {
    render(<Footer />)
    expect(screen.getByLabelText('LinkedIn')).toBeInTheDocument()
    expect(screen.getByLabelText('Facebook')).toBeInTheDocument()
    expect(screen.getByLabelText('Twitter')).toBeInTheDocument()
    expect(screen.getByLabelText('Instagram')).toBeInTheDocument()
  })

  it('deve ter formulário de newsletter', () => {
    render(<Footer />)
    const emailInput = screen.getByPlaceholderText(/email/i)
    const submitButton = screen.getByRole('button', { type: 'submit' })

    expect(emailInput).toBeInTheDocument()
    expect(submitButton).toBeInTheDocument()
    expect(emailInput).toHaveAttribute('type', 'email')
  })
})

