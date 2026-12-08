import type { Meta, StoryObj } from '@storybook/react';
import { Box } from './Box';
import { Text } from '../../core/Text';
import { Counter } from '../../core/Counter';
import { Button } from '../../core/Button';

const meta = {
  title: 'Layout/Box',
  component: Box,
  tags: ['autodocs'],
  parameters: { layout: 'padded' },
  args: { p: 3, gap: 2, direction: 'column', bg: 'card', radius: 'md', border: 'subtle' },
  argTypes: {
    gap: { control: 'select', options: [0, 1, 2, 3, 4, 6, 8] },
    p: { control: 'select', options: [0, 1, 2, 3, 4, 6, 8] },
    bg: { control: 'select', options: ['page', 'sunken', 'card', 'raised', 'inset', 'selected', 'accent', 'success', 'warning', 'danger', 'inverse'] },
    border: { control: 'select', options: [undefined, 'subtle', 'default', 'strong', 'accent', 'danger'] },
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

/** Сетка: число колонок, список ширин (px, auto, fill) или минимальная ширина колонки. */
export const Grid: Story = {
  render: () => (
    <Box direction="column" gap={3} w={720}>
      <Box columns={[96, 'auto', 'fill']} gap={2} p={2} bg="sunken" radius="sm">
        <Text tone="subtle" tabular>08.12, 10:42</Text>
        <Text>Jira → Анализ</Text>
        <Text tone="muted" lines={1}>карточку взял человек, агенты начали разбор</Text>
      </Box>
      <Box minColumnWidth={160} gap={2}>
        {['a', 'b', 'c', 'd'].map((k) => (
          <Box key={k} p={3} bg="card" border="subtle" radius="md"><Text>{k}</Text></Box>
        ))}
      </Box>
    </Box>
  ),
};

/** alignSelf — плашка по ширине текста в колонке, без обёртки; mx="auto" — по центру. */
export const Alignment: Story = {
  render: () => (
    <Box direction="column" gap={2} w={320} p={3} bg="card" border="subtle" radius="md">
      <Text tone="strong">openapi-loader игнорирует nullable</Text>
      <Box alignSelf="start" px={1.5} py={0.5} radius="sm" bg="warning">
        <Text size="sm" tone="warning">Ваш ход: разобраться</Text>
      </Box>
      <Box mx="auto"><Button size="sm">По центру</Button></Box>
    </Box>
  ),
};

/** Пример составного из Box и Text: плитка метрики; за порогом — заливка danger. */
export const CompositionKpi: Story = {
  render: () => (
    <Box columns={3} gap={3} w={720}>
      {[
        { label: 'Прогонов', value: '128', hint: 'за неделю' },
        { label: 'Отказов прав', value: '7', hint: 'выше нормы', alarm: true },
        { label: 'Стоимость', value: '$4.20', hint: 'в среднем на задачу' },
      ].map((s) => (
        <Box key={s.label} direction="column" gap={1} py={3} px={4} radius="md" bg={s.alarm ? 'danger' : 'card'} border="subtle">
          <Text size="sm" tone="muted">{s.label}</Text>
          <Text size="2xl" weight="semibold" tone={s.alarm ? 'danger' : 'strong'} tabular>{s.value}</Text>
          <Text size="sm" tone="subtle">{s.hint}</Text>
        </Box>
      ))}
    </Box>
  ),
};

/** Пример составного: колонки канбана; над колонкой несут карточку — bg и border accent. */
export const CompositionKanban: Story = {
  render: () => (
    <Box gap={3} overflowX="auto" w={720} h={260}>
      {['Анализ', 'Исполнение', 'Ревью'].map((title, i) => (
        <Box
          key={title}
          as="section"
          aria-label={title}
          direction="column"
          w={220}
          shrink={false}
          radius="md"
          bg={i === 1 ? 'accent' : 'sunken'}
          border={i === 1 ? 'accent' : 'subtle'}
        >
          <Box as="header" justify="between" align="center" h={40} px={3}>
            <Text as="h3" size="sm" weight="semibold" tone="muted" caps>{title}</Text>
            <Counter>{i + 1}</Counter>
          </Box>
          <Box direction="column" gap={2} px={2} pb={2}>
            <Box direction="column" gap={2} p={3} radius="md" bg="card" shadow="xs">
              <Text size="sm" mono tone="accent">VKDOC-6010{i}</Text>
              <Text size="md" tone="strong" lines={3}>Карточка задачи</Text>
            </Box>
          </Box>
        </Box>
      ))}
    </Box>
  ),
};

/** Пример составного: раздел — линия сверху, заголовок h3, содержимое. */
export const CompositionSection: Story = {
  render: () => (
    <Box as="section" direction="column" gap={3} pt={5} borderTop="subtle" w={480}>
      <Text as="h3" size="lg" weight="semibold" tone="strong">Карточка</Text>
      <Text tone="muted">Содержимое раздела.</Text>
    </Box>
  ),
};
