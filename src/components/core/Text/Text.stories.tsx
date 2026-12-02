import type { Meta, StoryObj } from '@storybook/react';
import { Text } from './Text';

const meta = {
  title: 'Core/Text',
  component: Text,
  tags: ['autodocs'],
  args: { children: 'агент на этом шаге ответы не менял' },
  argTypes: {
    tone: { control: 'inline-radio', options: ['default', 'strong', 'muted', 'subtle', 'danger'] },
    size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] },
  },
} satisfies Meta<typeof Text>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const MutedSmall: Story = { args: { tone: 'muted', size: 'sm' } };
export const Mono: Story = { args: { mono: true, size: 'sm', children: '/Users/me/project/.worktrees/VKDOC-1' } };
