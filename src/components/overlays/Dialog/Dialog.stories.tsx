import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { Dialog } from './Dialog';
import { Button } from '../../core/Button';
import { Tabs } from '../../navigation/Tabs';
import { Text } from '../../core/Text';
import { Link } from '../../core/Link';
import { Badge } from '../../core/Badge';
import { Box } from '../../layout/Box';

const meta = {
  title: 'Overlays/Dialog',
  component: Dialog,
  tags: ['autodocs'],
  args: { open: false, title: 'Удалить проект?', description: 'grain-web и все его деплои будут удалены без возможности восстановления.' },
  render: (args) => {
    const [open, setOpen] = useState(args.open);
    return (
      <>
        <Button variant="danger" onClick={() => setOpen(true)}>Удалить</Button>
        <Dialog {...args} open={open} onClose={() => setOpen(false)}
          footer={<><Button onClick={() => setOpen(false)}>Отмена</Button><Button variant="danger" onClick={() => setOpen(false)}>Удалить</Button></>} />
      </>
    );
  },
} satisfies Meta<typeof Dialog>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const OpenByDefault: Story = { args: { open: true } };
/** Высокое окно с вкладками: высота не прыгает при смене вкладки, вкладки на месте, тело прокручивается. */
export const TallWithTabs: Story = {
  args: { open: true, title: 'VKDOC-60310 Экспорт отчёта в CSV', description: undefined, width: 720 },
  render: (args) => {
    const [open, setOpen] = useState(args.open);
    const [tab, setTab] = useState('overview');
    return (
      <>
        <Button onClick={() => setOpen(true)}>Открыть карточку</Button>
        <Dialog
          {...args}
          open={open}
          onClose={() => setOpen(false)}
          height="tall"
          scrollKey={tab}
          tabs={<Tabs variant="underline" value={tab} onChange={setTab} items={[{ value: 'overview', label: 'Обзор' }, { value: 'log', label: 'Журнал' }]} />}
        >
          {Array.from({ length: tab === 'overview' ? 40 : 3 }, (_, i) => <Text as="p" key={i}>Строка {i + 1}</Text>)}
        </Dialog>
      </>
    );
  },
};
/** Заголовок из нескольких частей: ключ ссылкой и название — с отступом, переносятся строкой. */
export const KeyTitle: Story = {
  args: {
    open: true,
    width: 640,
    title: (
      <>
        <Link href="#" mono external>VKDOC-60310</Link>
        <Text>Экспорт отчёта в CSV</Text>
      </>
    ),
    description: (
      <Box wrap gap={1.5}>
        <Badge tone="accent">Исполнение</Badge>
        <Badge tone="danger">застряло</Badge>
      </Box>
    ),
  },
};
