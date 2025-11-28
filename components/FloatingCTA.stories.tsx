import type { Meta, StoryObj } from '@storybook/react'
import FloatingCTA from './FloatingCTA'

const meta: Meta<typeof FloatingCTA> = {
  title: 'Components/FloatingCTA',
  component: FloatingCTA,
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: 'CTA flutuante que aparece após 3 segundos oferecendo ações rápidas de contato.',
      },
    },
  },
  tags: ['autodocs'],
}

export default meta
type Story = StoryObj<typeof FloatingCTA>

export const Default: Story = {
  args: {},
  play: async ({ canvasElement }) => {
    // Aguardar animação inicial
    await new Promise((resolve) => setTimeout(resolve, 3500))
  },
}

export const ImmediatelyVisible: Story = {
  args: {},
  decorators: [
    (Story) => {
      // Limpar localStorage antes de renderizar
      if (typeof window !== 'undefined') {
        localStorage.removeItem('floating-cta-dismissed')
      }
      return <Story />
    },
  ],
  play: async ({ canvasElement }) => {
    // Componente aparece após 3s, aguardar
    await new Promise((resolve) => setTimeout(resolve, 3500))
  },
}

