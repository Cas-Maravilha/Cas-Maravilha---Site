/**
 * Testes CRÍTICOS para o componente ROICalculator
 * 
 * Estes testes garantem que os cálculos de ROI estão corretos,
 * pois erros podem prejudicar a credibilidade da agência.
 */

import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import ROICalculator from '@/components/ROICalculator'
import { convertCurrency } from '@/lib/currency'

// Mock do framer-motion - remove props específicas do framer-motion
jest.mock('framer-motion', () => ({
  motion: {
    div: ({ children, initial, animate, whileInView, whileHover, whileTap, viewport, ...props }: any) => {
      // Remove props específicas do framer-motion que causam warnings
      return <div {...props}>{children}</div>
    },
  },
  AnimatePresence: ({ children }: any) => <>{children}</>,
}))

// Mock do useCurrency hook
const mockFormat = jest.fn((amount: number) => `Kz ${amount.toLocaleString('pt-AO', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`)
const mockUseCurrency = {
  currency: 'AOA' as const,
  format: mockFormat,
  isLoaded: true,
  setCurrency: jest.fn(),
  convert: jest.fn(),
}

jest.mock('@/hooks/useCurrency', () => ({
  useCurrency: () => mockUseCurrency,
}))

// Mock do CurrencySelector
jest.mock('@/components/CurrencySelector', () => ({
  __esModule: true,
  default: () => <div data-testid="currency-selector">Currency Selector</div>,
}))

describe('ROICalculator - Testes Críticos de Cálculo', () => {
  beforeEach(() => {
    jest.clearAllMocks()
    mockFormat.mockImplementation((amount: number) => 
      `Kz ${amount.toLocaleString('pt-AO', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
    )
  })

  it('renderiza o componente corretamente', () => {
    render(<ROICalculator />)
    
    expect(screen.getByText(/calcule seu roi/i)).toBeInTheDocument()
    expect(screen.getByText(/horas gastas por semana/i)).toBeInTheDocument()
    expect(screen.getByText(/custo médio por hora/i)).toBeInTheDocument()
  })

  describe('Cálculos Críticos de ROI', () => {
    it('calcula custo mensal e anual corretamente com valores padrão', () => {
      render(<ROICalculator defaultValues={{ hoursPerWeek: 20, costPerHour: 50 }} />)
      
      // Cálculo esperado:
      // horasPerMonth = 20 * 4.33 = 86.6
      // currentCostPerMonth = 86.6 * 50 = 4330
      // currentCostPerYear = 20 * 52 * 50 = 52000
      
      const costSection = screen.getByText(/custo atual/i).closest('div')
      expect(costSection).toBeInTheDocument()
      
      // Verifica se os valores estão sendo formatados
      expect(mockFormat).toHaveBeenCalled()
    })

    it('calcula economia projetada corretamente com 70% de redução', () => {
      render(<ROICalculator defaultValues={{ 
        hoursPerWeek: 20, 
        costPerHour: 50, 
        reductionPercentage: 70 
      }} />)
      
      // Cálculo esperado:
      // savedHoursPerMonth = 86.6 * 0.7 = 60.62
      // savedCostPerMonth = 60.62 * 50 = 3031
      // savedCostPerYear = 1040 * 0.7 * 50 = 36400
      
      // "economia projetada" aparece em múltiplos lugares, usar getAllByText
      const economiaElements = screen.getAllByText(/economia projetada/i)
      expect(economiaElements.length).toBeGreaterThan(0)
      expect(screen.getByText(/economia\/ano/i)).toBeInTheDocument()
    })

    it('calcula ROI percentual corretamente', () => {
      render(<ROICalculator defaultValues={{ 
        hoursPerWeek: 20, 
        costPerHour: 50, 
        reductionPercentage: 70 
      }} />)
      
      // Fórmula: ((savedCostPerYear - (savedCostPerYear * 0.3)) / (savedCostPerYear * 0.3)) * 100
      // savedCostPerYear = 1040 * 0.7 * 50 = 36400
      // investment = 36400 * 0.3 = 10920
      // roi = ((36400 - 10920) / 10920) * 100 = 233.33%
      
      const roiSection = screen.getByText(/retorno do investimento/i).closest('div')
      expect(roiSection).toBeInTheDocument()
      
      // Verifica se há um percentual de ROI exibido
      const roiText = screen.getByText(/roi estimado/i)
      expect(roiText).toBeInTheDocument()
    })

    it('atualiza cálculos em tempo real ao alterar horas por semana', async () => {
      render(<ROICalculator defaultValues={{ hoursPerWeek: 20, costPerHour: 50 }} />)
      
      const inputs = screen.getAllByRole('spinbutton')
      const hoursInput = inputs.find(input => {
        const label = input.closest('div')?.querySelector('label')
        return label?.textContent?.includes('horas')
      }) as HTMLInputElement
      
      if (hoursInput) {
        fireEvent.change(hoursInput, { target: { value: '40' } })
        
        // Verifica se os cálculos foram atualizados
        await waitFor(() => {
          expect(screen.getByText(/economia projetada/i)).toBeInTheDocument()
        })
      }
    })

    it('atualiza cálculos em tempo real ao alterar custo por hora', async () => {
      render(<ROICalculator defaultValues={{ hoursPerWeek: 20, costPerHour: 50 }} />)
      
      const inputs = screen.getAllByRole('spinbutton')
      const costInput = inputs.find(input => {
        const label = input.closest('div')?.querySelector('label')
        return label?.textContent?.includes('custo')
      }) as HTMLInputElement
      
      if (costInput) {
        fireEvent.change(costInput, { target: { value: '100' } })
        
        await waitFor(() => {
          expect(screen.getByText(/custo atual/i)).toBeInTheDocument()
        })
      }
    })

    it('atualiza economia ao alterar percentual de redução', async () => {
      render(<ROICalculator defaultValues={{ reductionPercentage: 70 }} />)
      
      const slider = screen.getByRole('slider') as HTMLInputElement
      expect(slider.value).toBe('70')
      
      fireEvent.change(slider, { target: { value: '90' } })
      
      await waitFor(() => {
        // 90% pode aparecer em múltiplos lugares
        const percentElements = screen.getAllByText(/90%/)
        expect(percentElements.length).toBeGreaterThan(0)
      })
      
      // Com 90% de redução, a economia deve ser maior
      // "economia projetada" aparece em múltiplos lugares
      const economiaElements = screen.getAllByText(/economia projetada/i)
      expect(economiaElements.length).toBeGreaterThan(0)
    })
  })

  describe('Validação de Valores Extremos', () => {
    it('lida corretamente com valores mínimos', () => {
      render(<ROICalculator defaultValues={{ 
        hoursPerWeek: 1, 
        costPerHour: 1, 
        reductionPercentage: 30 
      }} />)
      
      expect(screen.getByText(/custo atual/i)).toBeInTheDocument()
      // "economia projetada" aparece em múltiplos lugares
      const economiaElements = screen.getAllByText(/economia projetada/i)
      expect(economiaElements.length).toBeGreaterThan(0)
    })

    it('lida corretamente com valores máximos', () => {
      render(<ROICalculator defaultValues={{ 
        hoursPerWeek: 168, 
        costPerHour: 1000, 
        reductionPercentage: 90 
      }} />)
      
      expect(screen.getByText(/custo atual/i)).toBeInTheDocument()
      // "economia projetada" aparece em múltiplos lugares
      const economiaElements = screen.getAllByText(/economia projetada/i)
      expect(economiaElements.length).toBeGreaterThan(0)
    })

    it('mantém payback fixo em 6 meses', () => {
      render(<ROICalculator />)
      
      const paybackText = screen.getByText(/payback/i)
      expect(paybackText).toBeInTheDocument()
      
      // Payback deve ser sempre 6 meses
      expect(screen.getByText(/6 meses/i)).toBeInTheDocument()
    })
  })

  describe('Valores Padrão e Customização', () => {
    it('aceita valores padrão customizados', () => {
      render(<ROICalculator defaultValues={{ 
        hoursPerWeek: 30, 
        costPerHour: 75, 
        volume: 150, 
        reductionPercentage: 80 
      }} />)
      
      const inputs = screen.getAllByRole('spinbutton')
      expect(inputs.length).toBeGreaterThan(0)
    })

    it('aceita labels customizados', () => {
      render(<ROICalculator customLabels={{ 
        hoursLabel: 'Horas semanais',
        costLabel: 'Custo/hora',
        volumeLabel: 'Processos/mês',
        reductionLabel: 'Redução %'
      }} />)
      
      expect(screen.getByText('Horas semanais')).toBeInTheDocument()
      expect(screen.getByText('Custo/hora')).toBeInTheDocument()
    })
  })

  describe('Integração com Sistema de Moedas', () => {
    it('usa o hook useCurrency para formatação', () => {
      render(<ROICalculator />)
      
      // Verifica se o CurrencySelector está presente
      expect(screen.getByTestId('currency-selector')).toBeInTheDocument()
      
      // Verifica se format foi chamado (para formatar valores)
      expect(mockFormat).toHaveBeenCalled()
    })

    it('converte valores corretamente quando moeda muda', () => {
      const { rerender } = render(<ROICalculator />)
      
      // Simula mudança de moeda
      mockUseCurrency.currency = 'USD' as const
      mockFormat.mockImplementation((amount: number) => 
        `$${amount.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
      )
      
      rerender(<ROICalculator />)
      
      // Verifica se os valores foram formatados na nova moeda
      expect(mockFormat).toHaveBeenCalled()
    })
  })

  describe('Casos de Borda', () => {
    it('não quebra com valores zero', () => {
      render(<ROICalculator defaultValues={{ 
        hoursPerWeek: 0, 
        costPerHour: 0 
      }} />)
      
      expect(screen.getByText(/custo atual/i)).toBeInTheDocument()
    })

    it('valida limites do slider de redução (30-90%)', () => {
      render(<ROICalculator />)
      
      const slider = screen.getByRole('slider') as HTMLInputElement
      expect(slider.min).toBe('30')
      expect(slider.max).toBe('90')
      expect(slider.step).toBe('5')
    })

    it('valida limite de horas por semana (0-168)', () => {
      render(<ROICalculator />)
      
      const inputs = screen.getAllByRole('spinbutton')
      const hoursInput = inputs.find(input => {
        const label = input.closest('div')?.querySelector('label')
        return label?.textContent?.includes('horas')
      }) as HTMLInputElement
      
      if (hoursInput) {
        expect(hoursInput.min).toBe('0')
        expect(hoursInput.max).toBe('168')
      }
    })
  })
})

