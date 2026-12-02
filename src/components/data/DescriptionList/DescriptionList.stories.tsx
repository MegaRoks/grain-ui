import type { Meta, StoryObj } from '@storybook/react';
import { DescriptionList } from './DescriptionList';

const meta = {
  title: 'Data/DescriptionList',
  component: DescriptionList,
  tags: ['autodocs'],
  args: {
    items: [
      { term: 'Колонка', value: 'Ваше ревью' },
      { term: 'Статус в Jira', value: 'In Progress' },
      { term: 'Ветка', value: 'VKDOC-59063' },
      { term: 'Расход', value: '1.8M токенов · $1.66' },
    ],
    style: { maxWidth: 520 },
  },
} satisfies Meta<typeof DescriptionList>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
