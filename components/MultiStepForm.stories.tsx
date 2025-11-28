import type { Meta, StoryObj } from '@storybook/react'
import { fn, userEvent, within, expect } from '@storybook/test'
import MultiStepForm from './MultiStepForm'

const meta: Meta<typeof MultiStepForm> = {
  title: 'Components/MultiStepForm',
  component: MultiStepForm,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'Formulário multi-step otimizado para mobile com validação em tempo real.',
      },
    },
  },
  tags: ['autodocs'],
}

export default meta
type Story = StoryObj<typeof MultiStepForm>

const mockSteps = [
  {
    id: 'personal',
    title: 'Informações Pessoais',
    fields: [
      {
        name: 'name',
        label: 'Nome Completo',
        type: 'text' as const,
        required: true,
        placeholder: 'Digite seu nome',
        validation: (value: string) => {
          if (value.length < 3) return 'Nome deve ter pelo menos 3 caracteres'
          return null
        },
      },
      {
        name: 'email',
        label: 'Email',
        type: 'email' as const,
        required: true,
        placeholder: 'seu@email.com',
      },
    ],
  },
  {
    id: 'company',
    title: 'Informações da Empresa',
    fields: [
      {
        name: 'company',
        label: 'Nome da Empresa',
        type: 'text' as const,
        required: true,
        placeholder: 'Nome da sua empresa',
      },
      {
        name: 'role',
        label: 'Cargo',
        type: 'select' as const,
        required: true,
        options: ['CEO', 'CTO', 'Gerente', 'Diretor', 'Outro'],
      },
    ],
  },
  {
    id: 'needs',
    title: 'Suas Necessidades',
    fields: [
      {
        name: 'need',
        label: 'Descreva sua necessidade',
        type: 'textarea' as const,
        required: true,
        placeholder: 'Conte-nos sobre o desafio que você enfrenta...',
      },
    ],
  },
]

export const Default: Story = {
  args: {
    steps: mockSteps,
    onSubmit: fn(async (data) => {
      console.log('Form submitted:', data)
      await new Promise((resolve) => setTimeout(resolve, 1000))
    }),
  },
}

export const WithInteraction: Story = {
  args: {
    steps: mockSteps,
    onSubmit: fn(async (data) => {
      console.log('Form submitted:', data)
      await new Promise((resolve) => setTimeout(resolve, 1000))
    }),
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)

    // Preencher primeiro passo
    const nameInput = canvas.getByLabelText('Nome Completo')
    await userEvent.type(nameInput, 'João Silva')

    const emailInput = canvas.getByLabelText('Email')
    await userEvent.type(emailInput, 'joao@empresa.com')

    // Avançar para próximo passo
    const nextButton = canvas.getByRole('button', { name: /próximo/i })
    await userEvent.click(nextButton)

    // Aguardar animação
    await new Promise((resolve) => setTimeout(resolve, 300))

    // Preencher segundo passo
    const companyInput = canvas.getByLabelText('Nome da Empresa')
    await userEvent.type(companyInput, 'Minha Empresa LTDA')

    const roleSelect = canvas.getByLabelText('Cargo')
    await userEvent.selectOptions(roleSelect, 'CEO')

    // Avançar
    const nextButton2 = canvas.getByRole('button', { name: /próximo/i })
    await userEvent.click(nextButton2)

    await new Promise((resolve) => setTimeout(resolve, 300))

    // Preencher último passo
    const needTextarea = canvas.getByLabelText('Descreva sua necessidade')
    await userEvent.type(needTextarea, 'Preciso automatizar processos de RH')

    // Submeter
    const submitButton = canvas.getByRole('button', { name: /enviar/i })
    await userEvent.click(submitButton)
  },
}

export const SingleStep: Story = {
  args: {
    steps: [
      {
        id: 'contact',
        title: 'Entre em Contato',
        fields: [
          {
            name: 'name',
            label: 'Nome',
            type: 'text' as const,
            required: true,
          },
          {
            name: 'email',
            label: 'Email',
            type: 'email' as const,
            required: true,
          },
          {
            name: 'phone',
            label: 'Telefone',
            type: 'tel' as const,
            required: false,
          },
        ],
      },
    ],
    onSubmit: fn(async (data) => {
      console.log('Form submitted:', data)
    }),
  },
}

