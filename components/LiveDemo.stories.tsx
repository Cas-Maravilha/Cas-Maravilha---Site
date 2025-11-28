import type { Meta, StoryObj } from '@storybook/react'
import { fn, userEvent, within, expect } from '@storybook/test'
import LiveDemo from './LiveDemo'

const meta: Meta<typeof LiveDemo> = {
  title: 'Components/LiveDemo',
  component: LiveDemo,
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: 'Demonstração interativa ao vivo de diferentes tipos de soluções.',
      },
    },
  },
  tags: ['autodocs'],
}

export default meta
type Story = StoryObj<typeof LiveDemo>

export const Chatbot: Story = {
  args: {
    type: 'chatbot',
    title: 'Chatbot Funcional',
    description: 'Experimente nosso chatbot inteligente em ação',
  },
}

export const Dashboard: Story = {
  args: {
    type: 'dashboard',
    title: 'Dashboard de Analytics',
    description: 'Visualize métricas em tempo real',
  },
}

export const Workflow: Story = {
  args: {
    type: 'workflow',
    title: 'Workflow de Automação',
    description: 'Veja como processos são automatizados',
  },
}

export const ChatbotWithInteraction: Story = {
  args: {
    type: 'chatbot',
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)

    // Aguardar renderização
    await new Promise((resolve) => setTimeout(resolve, 500))

    // Clicar em Play
    const playButton = canvas.getByRole('button', { name: /play|iniciar/i })
    if (playButton) {
      await userEvent.click(playButton)
    }

    // Aguardar animação
    await new Promise((resolve) => setTimeout(resolve, 2000))
  },
}

