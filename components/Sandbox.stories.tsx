import type { Meta, StoryObj } from '@storybook/react'
import { fn, userEvent, within, expect } from '@storybook/test'
import Sandbox from './Sandbox'

const meta: Meta<typeof Sandbox> = {
  title: 'Components/Sandbox',
  component: Sandbox,
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: 'Demonstração interativa de processamento de texto com IA em tempo real.',
      },
    },
  },
  tags: ['autodocs'],
}

export default meta
type Story = StoryObj<typeof Sandbox>

const sampleText = `A automação de processos com inteligência artificial está revolucionando a forma como as empresas operam. Empresas que implementam soluções de IA conseguem reduzir custos operacionais em até 60% e aumentar a produtividade em três vezes. A CASMARAVILHA é especializada em criar soluções personalizadas de automação que se adaptam às necessidades específicas de cada negócio. Nossos clientes relatam melhorias significativas em eficiência, precisão e satisfação do cliente. A tecnologia de processamento de linguagem natural permite que sistemas automatizados compreendam e processem grandes volumes de documentos em segundos, algo que levaria horas ou dias para uma equipe humana. Investir em automação não é mais uma opção, é uma necessidade para empresas que querem permanecer competitivas no mercado atual.`

export const Default: Story = {
  args: {},
}

export const WithSampleText: Story = {
  args: {},
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)

    // Aguardar renderização
    await new Promise((resolve) => setTimeout(resolve, 500))

    // Clicar em "Usar texto de exemplo"
    const exampleButton = canvas.getByRole('button', { name: /usar texto de exemplo/i })
    if (exampleButton) {
      await userEvent.click(exampleButton)
    }

    // Aguardar preenchimento
    await new Promise((resolve) => setTimeout(resolve, 500))

    // Clicar em processar
    const processButton = canvas.getByRole('button', { name: /resumir e extrair dados/i })
    if (processButton) {
      await userEvent.click(processButton)
    }

    // Aguardar processamento
    await new Promise((resolve) => setTimeout(resolve, 5000))
  },
}

export const WithCustomText: Story = {
  args: {},
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)

    await new Promise((resolve) => setTimeout(resolve, 500))

    // Encontrar textarea
    const textarea = canvas.getByPlaceholderText(/cole um texto/i)
    if (textarea) {
      await userEvent.clear(textarea)
      await userEvent.type(textarea, sampleText)
    }

    await new Promise((resolve) => setTimeout(resolve, 500))

    // Processar
    const processButton = canvas.getByRole('button', { name: /resumir e extrair dados/i })
    if (processButton) {
      await userEvent.click(processButton)
    }

    await new Promise((resolve) => setTimeout(resolve, 5000))
  },
}

