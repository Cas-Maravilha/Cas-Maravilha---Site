import type { Meta, StoryObj } from '@storybook/react'
import ROICalculator from './ROICalculator'

const meta: Meta<typeof ROICalculator> = {
  title: 'Components/ROICalculator',
  component: ROICalculator,
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: 'Calculadora de ROI interativa que permite aos usuários calcular o retorno sobre investimento de soluções de automação.',
      },
    },
  },
  tags: ['autodocs'],
}

export default meta
type Story = StoryObj<typeof ROICalculator>

/**
 * Story padrão com valores mínimos
 * 
 * A calculadora usa valores padrão internos se nenhum for fornecido.
 * A moeda é gerenciada automaticamente pelo hook useCurrency e pode
 * ser alterada pelo usuário através do CurrencySelector integrado.
 */
export const Default: Story = {
  args: {
    title: 'Calcule seu ROI',
  },
}

export const WithDefaultValues: Story = {
  args: {
    title: 'Calcule seu ROI',
    defaultValues: {
      hoursPerWeek: 30,
      costPerHour: 75,
      volume: 150,
      reductionPercentage: 80,
    },
  },
}

export const WithCustomLabels: Story = {
  args: {
    title: 'Calcule seu Retorno sobre Investimento',
    defaultValues: {
      hoursPerWeek: 20,
      costPerHour: 50,
      volume: 100,
      reductionPercentage: 70,
    },
    customLabels: {
      hoursLabel: 'Horas gastas por semana em tarefas repetitivas',
      costLabel: 'Custo médio por hora (colaborador)',
      volumeLabel: 'Volume de processos/mês',
      reductionLabel: 'Redução esperada com automação',
    },
  },
}

