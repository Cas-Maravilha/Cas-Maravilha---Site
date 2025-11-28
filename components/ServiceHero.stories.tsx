import type { Meta, StoryObj } from '@storybook/react'
import ServiceHero from './ServiceHero'
import { Zap, Bot, TrendingUp, Code } from 'lucide-react'

const meta: Meta<typeof ServiceHero> = {
  title: 'Components/ServiceHero',
  component: ServiceHero,
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: 'Hero section para páginas de serviços que conecta o problema específico do cliente à solução oferecida.',
      },
    },
  },
  tags: ['autodocs'],
}

export default meta
type Story = StoryObj<typeof ServiceHero>

export const AutomacaoIA: Story = {
  args: {
    icon: Zap,
    title: 'Automação de Processos com IA',
    problem: 'Seus colaboradores gastam 20 horas semanais em tarefas repetitivas?',
    solution: 'Transforme processos manuais em operações automatizadas inteligentes que reduzem custos, eliminam erros e liberam sua equipe para focar no que realmente importa.',
    gradient: 'from-primary-600 to-secondary-500',
  },
}

export const AgentesIA: Story = {
  args: {
    icon: Bot,
    title: 'Agentes de IA Personalizados',
    problem: 'Seu atendimento ao cliente está sobrecarregado e não escala?',
    solution: 'Crie chatbots inteligentes e assistentes virtuais que atendem 24/7, qualificam leads automaticamente e melhoram a experiência do cliente.',
    gradient: 'from-primary-500 to-secondary-400',
  },
}

export const MarketingDigital: Story = {
  args: {
    icon: TrendingUp,
    title: 'Marketing Digital Inteligente',
    problem: 'Suas campanhas de marketing não geram os resultados esperados?',
    solution: 'Automatize campanhas, otimize SEO com IA e transforme dados em ações estratégicas que aumentam conversões e ROI.',
    gradient: 'from-secondary-500 to-tertiary-500',
  },
}

export const SolucoesPersonalizadas: Story = {
  args: {
    icon: Code,
    title: 'Soluções Personalizadas',
    problem: 'Precisa de uma solução única para seu negócio?',
    solution: 'Desenvolvemos apps, SaaS e CRMs customizados que se adaptam perfeitamente às necessidades específicas da sua empresa.',
    gradient: 'from-primary-600 to-accent-500',
  },
}

