import type { Meta, StoryObj } from '@storybook/react';
import { Text } from './Text';

const meta = {
  title: 'Core/Text',
  component: Text,
  tags: ['autodocs'],
  args: { children: 'агент на этом шаге ответы не менял' },
  argTypes: {
    tone: { control: 'select', options: ['default', 'strong', 'muted', 'subtle', 'accent', 'success', 'warning', 'danger', 'inverse'] },
    size: { control: 'inline-radio', options: ['xs', 'sm', 'md', 'lg', 'xl', '2xl'] },
    weight: { control: 'inline-radio', options: [undefined, 'regular', 'medium', 'semibold'] },
  },
} satisfies Meta<typeof Text>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const MutedSmall: Story = { args: { tone: 'muted', size: 'sm' } };
export const Mono: Story = { args: { mono: true, size: 'sm', children: '/Users/me/project/.worktrees/VKDOC-1' } };
/** Заголовок — тег через as; размер и насыщенность задаются свойствами, а не тегом. */
export const Heading: Story = { args: { as: 'h3', size: 'lg', weight: 'semibold', tone: 'strong', children: 'Ответы агентов' } };
export const Clamp: Story = {
  args: { lines: 2, style: { maxWidth: 240 }, children: 'DateInput.setValue в тестовом хелпере не доводит значение до формы и тест падает через раз' },
};
export const PreserveLines: Story = { args: { preserveLines: true, mono: true, size: 'sm', children: 'Tests: 1 failed, 6 passed\n  ExportButton › hidden for non-owner' } };
