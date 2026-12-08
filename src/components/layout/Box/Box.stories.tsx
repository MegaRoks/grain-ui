import type { Meta, StoryObj } from '@storybook/react';
import { Box } from './Box';
import { Text } from '../../core/Text';
import { Badge } from '../../core/Badge';

const meta = {
  title: 'Layout/Box',
  component: Box,
  tags: ['autodocs'],
  parameters: { layout: 'padded' },
  args: { p: 3, gap: 2, direction: 'column', bg: 'card', radius: 'md', border: 'subtle' },
  argTypes: {
    gap: { control: 'select', options: [0, 1, 2, 3, 4, 6, 8] },
    p: { control: 'select', options: [0, 1, 2, 3, 4, 6, 8] },
    bg: { control: 'select', options: ['page', 'sunken', 'card', 'raised', 'inset', 'selected', 'accent', 'success', 'warning', 'danger'] },
    border: { control: 'select', options: [undefined, 'subtle', 'default', 'strong', 'danger'] },
    radius: { control: 'select', options: [undefined, 'sm', 'md', 'lg', 'full'] },
    shadow: { control: 'select', options: [undefined, 'xs', 'sm', 'md', 'lg'] },
  },
} satisfies Meta<typeof Box>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  render: (args) => (
    <Box {...args} w={280}>
      <Text tone="strong" weight="semibold">Заголовок</Text>
      <Text tone="muted" size="sm">Любая поверхность — свойствами, без своих классов.</Text>
    </Box>
  ),
};

/** Плашка метрики: подпись, значение, подсказка; тревога — красная рамка. */
export const Stat: Story = {
  render: () => (
    <Box columns={3} gap={3} w={720}>
      {[
        { label: 'Прогонов', value: '128', hint: 'за неделю' },
        { label: 'Отказов прав', value: '7', hint: 'выше нормы', alarm: true },
        { label: 'Стоимость', value: '$4.20', hint: 'в среднем на задачу' },
      ].map((s) => (
        <Box key={s.label} direction="column" gap={1} p={3} radius="md" bg="card" border={s.alarm ? 'danger' : 'subtle'}>
          <Text size="sm" tone="muted">{s.label}</Text>
          <Text size="2xl" weight="semibold" tone="strong">{s.value}</Text>
          <Text size="sm" tone="subtle">{s.hint}</Text>
        </Box>
      ))}
    </Box>
  ),
};

/** Колонка канбана: фиксированная ширина, не сжимается, карточки — стопкой; подсветка при перетаскивании — сменой bg. */
export const KanbanColumn: Story = {
  render: () => (
    <Box gap={3} overflowX="auto" w={720}>
      {['Анализ', 'Исполнение', 'Ревью'].map((title, i) => (
        <Box key={title} direction="column" gap={2} p={2} w={220} shrink={false} radius="md" bg={i === 1 ? 'selected' : 'sunken'}>
          <Box justify="between" align="center" px={1}>
            <Text size="sm" weight="semibold" tone="muted">{title.toUpperCase()}</Text>
            <Badge>{i + 1}</Badge>
          </Box>
          <Box p={3} radius="md" bg="card" shadow="xs">
            <Text size="md">Карточка задачи</Text>
          </Box>
        </Box>
      ))}
    </Box>
  ),
};

/** Раздел: линия сверху и отступ, заголовок, содержимое. */
export const Section: Story = {
  render: () => (
    <Box as="section" direction="column" gap={3} pt={5} borderTop="subtle" w={480}>
      <Text as="h3" size="lg" weight="semibold" tone="strong">Карточка</Text>
      <Text tone="muted">Содержимое раздела.</Text>
    </Box>
  ),
};
