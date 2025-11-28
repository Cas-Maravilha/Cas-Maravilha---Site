/**
 * Exemplo de teste unitário
 * 
 * Este é um arquivo de exemplo para demonstrar como escrever testes.
 * Você pode deletar este arquivo quando começar a escrever seus próprios testes.
 */

import { render, screen } from '@testing-library/react'

describe('Exemplo de Teste', () => {
  it('deve renderizar corretamente', () => {
    render(<div>Teste</div>)
    expect(screen.getByText('Teste')).toBeInTheDocument()
  })
})

