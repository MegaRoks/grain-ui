import type { Meta, StoryObj } from '@storybook/react';
import { Quote } from './Quote';

const meta = {
  title: 'Core/Quote',
  component: Quote,
  tags: ['autodocs'],
  args: { author: 'Автор', children: 'Хорошая цитата говорит сама за себя', style: { maxWidth: 520 } },
  argTypes: { tone: { control: 'inline-radio', options: ['neutral', 'accent'] } },
} satisfies Meta<typeof Quote>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Neutral: Story = {};
export const Accent: Story = { args: { tone: 'accent', author: undefined, children: 'Акцентная цитата без подписи' } };
