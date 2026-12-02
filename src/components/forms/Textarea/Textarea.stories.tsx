import type { Meta, StoryObj } from '@storybook/react';
import { Textarea } from './Textarea';

const meta = {
  title: 'Forms/Textarea',
  component: Textarea,
  tags: ['autodocs'],
  args: { label: 'Замечание', placeholder: 'Что доработать', style: { maxWidth: 480 } },
} satisfies Meta<typeof Textarea>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const WithHint: Story = { args: { hint: 'Уйдёт агенту дословно' } };
export const WithError: Story = { args: { error: 'Напишите, что доработать' } };
