import type { Meta, StoryObj } from '@storybook/react';
import { GitBranch, Rocket, Send, SquareTerminal } from '../../../icons';
import { Button } from '../Button';
import { Icon } from './Icon';

const meta = {
  title: 'Core/Icon',
  component: Icon,
  tags: ['autodocs'],
  args: { name: 'rocket', size: 16, strokeWidth: 1.75 },
  argTypes: { size: { control: { type: 'range', min: 12, max: 32, step: 1 } } },
  parameters: {
    docs: {
      description: {
        component:
          "Иконки — из `grain-ui/icons` (весь Lucide, версию задаёт кит): `import { Rocket } from 'grain-ui/icons'`, затем `<Icon name={Rocket} />` или `iconStart={Rocket}`. Lucide напрямую не импортируйте — получится вторая версия набора. Имена строкой (`name=\"rocket\"`) — для встроенных и добавленных через `registerIcons`; в Storybook зарегистрирован весь набор.",
      },
    },
  },
} satisfies Meta<typeof Icon>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const AsComponent: Story = { args: { name: Rocket } };
export const Set: Story = {
  render: (args) => (
    <div style={{ display: 'flex', gap: 16 }}>
      {['rocket', 'git-branch', 'globe', 'settings', 'search', 'circle-check', 'triangle-alert', 'x'].map((n) => (
        <Icon key={n} {...args} name={n} />
      ))}
    </div>
  ),
};

/** Импорт из `grain-ui/icons` и передача компонента — размер и толщина 1.75 Grain UI. */
export const FromGrainIcons: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
      <Icon name={GitBranch} />
      <Button iconStart={Send}>Commit и push</Button>
      <Button variant="secondary" iconStart={SquareTerminal}>
        Открыть в Терминале
      </Button>
    </div>
  ),
};
