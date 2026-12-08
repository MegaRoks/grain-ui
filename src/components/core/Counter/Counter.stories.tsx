import type { Meta, StoryObj } from '@storybook/react';
import { Counter } from './Counter';

const meta = {
  title: 'Core/Counter',
  component: Counter,
  tags: ['autodocs'],
  args: { children: '3/5' },
} satisfies Meta<typeof Counter>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Zero: Story = { args: { children: 0 } };
