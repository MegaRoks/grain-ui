import type { Meta, StoryObj } from '@storybook/react';
import { Callout } from './Callout';

const meta = {
  title: 'Feedback/Callout',
  component: Callout,
  tags: ['autodocs'],
  args: { children: 'Проверки упали: types — 2 новые ошибки.', style: { maxWidth: 520 } },
  argTypes: { tone: { control: 'inline-radio', options: ['neutral', 'accent', 'success', 'warning', 'danger'] } },
} satisfies Meta<typeof Callout>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Neutral: Story = {};
export const Warning: Story = { args: { tone: 'warning', title: 'Ваш ход', icon: 'triangle-alert' } };
export const Danger: Story = { args: { tone: 'danger', icon: 'circle-x' } };
