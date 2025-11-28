import type { Meta, StoryObj } from '@storybook/react'
import HowItWorks from './HowItWorks'

const meta: Meta<typeof HowItWorks> = {
  title: 'Components/HowItWorks',
  component: HowItWorks,
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: 'Visualização passo-a-passo interativa mostrando transformação: processo manual → automação → resultados.',
      },
    },
  },
  tags: ['autodocs'],
}

export default meta
type Story = StoryObj<typeof HowItWorks>

export const Default: Story = {
  args: {
    title: 'Como Funciona',
    steps: [
      {
        id: '1',
        title: 'Análise e Mapeamento',
        description: 'Analisamos seus processos atuais para identificar oportunidades de automação.',
        details: [
          'Mapeamento completo de processos',
          'Identificação de gargalos e ineficiências',
          'Análise de custos e tempo',
          'Definição de KPIs e métricas',
        ],
      },
      {
        id: '2',
        title: 'Desenvolvimento',
        description: 'Criamos a solução automatizada personalizada para suas necessidades.',
        details: [
          'Desenvolvimento customizado',
          'Testes rigorosos em ambiente controlado',
          'Integração com sistemas existentes',
          'Treinamento da equipe',
        ],
      },
      {
        id: '3',
        title: 'Implementação',
        description: 'Implementamos a solução de forma gradual e segura.',
        details: [
          'Deploy em produção',
          'Monitoramento contínuo',
          'Ajustes e otimizações',
          'Suporte técnico dedicado',
        ],
      },
    ],
    beforeLabel: 'Processo Manual',
    afterLabel: 'Resultados',
  },
}

export const CustomLabels: Story = {
  args: {
    title: 'Nosso Processo',
    steps: [
      {
        id: '1',
        title: 'Descoberta',
        description: 'Entendemos profundamente seu negócio e desafios.',
        details: [
          'Workshops com stakeholders',
          'Análise de dados históricos',
          'Benchmarking de mercado',
        ],
      },
      {
        id: '2',
        title: 'Design',
        description: 'Criamos a arquitetura da solução ideal.',
        details: [
          'Wireframes e protótipos',
          'Validação com usuários',
          'Planejamento técnico',
        ],
      },
    ],
    beforeLabel: 'Antes',
    afterLabel: 'Depois',
  },
}

