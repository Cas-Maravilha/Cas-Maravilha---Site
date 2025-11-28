import type { Meta, StoryObj } from '@storybook/react'
import DataVisualization from './DataVisualization'

const meta: Meta<typeof DataVisualization> = {
  title: 'Components/DataVisualization',
  component: DataVisualization,
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: 'Visualização animada que demonstra a transformação de dados desorganizados em estrutura organizada através de animações fluidas.',
      },
    },
  },
  tags: ['autodocs'],
}

export default meta
type Story = StoryObj<typeof DataVisualization>

export const Default: Story = {
  args: {},
}

export const InContainer: Story = {
  args: {},
  decorators: [
    (Story) => (
      <div className="p-8 bg-gradient-to-br from-primary-50 to-secondary-50 min-h-screen">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold mb-4 text-center text-gray-900">
            Transformação de Dados
          </h2>
          <div className="bg-white rounded-2xl p-8 shadow-lg">
            <Story />
          </div>
        </div>
      </div>
    ),
  ],
}

