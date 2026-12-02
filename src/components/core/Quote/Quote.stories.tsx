import type { Meta, StoryObj } from '@storybook/react';
import { Quote } from './Quote';

const meta = {
  title: 'Core/Quote',
  component: Quote,
  tags: ['autodocs'],
  args: { author: 'Яковлев Александр', children: 'надо в core везде подобавлять TSDoc', style: { maxWidth: 520 } },
  argTypes: { tone: { control: 'inline-radio', options: ['neutral', 'accent'] } },
} satisfies Meta<typeof Quote>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Neutral: Story = {};
export const Accent: Story = { args: { tone: 'accent', author: undefined, children: 'Добавь TSDoc и приватным членам' } };
