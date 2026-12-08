import type { Meta, StoryObj } from '@storybook/react';
import { List } from './List';
import { ListItem } from './ListItem';
import { Text } from '../../core/Text';

const meta = {
  title: 'Data/List',
  component: List,
  tags: ['autodocs'],
  args: { marker: true, items: ['план утверждён', 'тесты зелёные', 'коммит запушен'] },
} satisfies Meta<typeof List>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Marker: Story = {};
export const Ordered: Story = { args: { ordered: true } };
export const Rows: Story = {
  args: { marker: false, items: undefined },
  render: () => (
    <List divided border="subtle" radius="md" style={{ maxWidth: 520 }}>
      {['Jira → Анализ', 'Анализ → Ревью плана', 'Ревью плана → Исполнение'].map((t, i) => (
        <ListItem key={t} columns={[96, 'fill']} gap={2} py={1.5} px={3}>
          <Text tone="subtle" tabular>
            08.12, 1{i}:00
          </Text>
          <Text>{t}</Text>
        </ListItem>
      ))}
    </List>
  ),
};
