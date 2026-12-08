import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import {
  Sidebar, SidebarSection, NavItem, Avatar, Badge, Box, Button, Card, CardHeader, CardBody, Code,
  Tabs, TabPanel, Table, Text, LineChart, BarChart, Sparkline, Progress,
  Skeleton, LoadingRegion, Input, Popover, PopoverItem, IconButton, Tooltip, type TableColumn,
} from '../index';

type Deploy = { id: string; project: string; branch: string; status: 'ready' | 'building' | 'error'; duration: number };
const DEPLOYS: Deploy[] = [
  { id: '1', project: 'grain-web', branch: 'main', status: 'ready', duration: 42 },
  { id: '2', project: 'api', branch: 'feat/billing', status: 'building', duration: 118 },
  { id: '3', project: 'docs', branch: 'main', status: 'error', duration: 9 },
  { id: '4', project: 'dashboard', branch: 'fix/nav', status: 'ready', duration: 51 },
];
const STATUS = { ready: ['success', 'Готов'], building: ['warning', 'Сборка'], error: ['danger', 'Ошибка'] } as const;
const traffic = Array.from({ length: 14 }, (_, i) => ({ day: i + 1 + ' окт', requests: Math.round(4200 + Math.sin(i / 2) * 900 + i * 120), errors: Math.round(40 + Math.cos(i) * 18) }));
const KPI = [
  { t: 'Запросы', v: '58,2 тыс.', delta: '+12%', d: [3, 4, 3.5, 5, 4.8, 6, 6.4] },
  { t: 'Ошибки', v: '0,4%', delta: '−0,1 п.п.', d: [5, 4, 4.5, 3, 3.2, 2.4, 2] },
  { t: 'p95', v: '182 мс', delta: '+8 мс', d: [2, 2.4, 2.2, 3.1, 2.8, 3.4, 3.2] },
  { t: 'Деплои', v: '128', delta: '+24', d: [8, 12, 9, 14, 16, 13, 18] },
];

function Dashboard({ loading }: { loading: boolean }) {
  const [tab, setTab] = useState('Обзор');
  const [menu, setMenu] = useState(false);
  const [sel, setSel] = useState<(string | number)[]>([]);
  const columns: TableColumn<Deploy>[] = [
    { key: 'project', header: 'Проект', sortable: true, cell: (r) => <Text weight="medium" tone="strong">{r.project}</Text> },
    { key: 'branch', header: 'Ветка', cell: (r) => <Code>{r.branch}</Code> },
    { key: 'status', header: 'Статус', sortable: true, cell: (r) => <Badge tone={STATUS[r.status][0]} dot>{STATUS[r.status][1]}</Badge> },
    { key: 'duration', header: 'Время', sortable: true, align: 'right', cell: (r) => r.duration + ' с' },
  ];
  return (
    <Box direction="row" h="screen" bg="page">
      <Box shrink={false} h="full">
        <Sidebar
          header={<Box align="center" gap={2} px={2} py={1}><Avatar name="Grain" shape="square" size="sm" /><Text size="lg" weight="semibold">grain</Text></Box>}
          footer={<Box align="center" gap={2}><Avatar name="Анна Петрова" size="sm" status="online" /><Text size="md">Анна Петрова</Text></Box>}
        >
          <SidebarSection>
            <NavItem href="#" icon="layout-dashboard" active>Обзор</NavItem>
            <NavItem href="#" icon="rocket" count={128}>Деплои</NavItem>
            <NavItem href="#" icon="scroll-text">Логи</NavItem>
            <NavItem href="#" icon="chart-line">Аналитика</NavItem>
          </SidebarSection>
          <SidebarSection label="Настройки">
            <NavItem href="#" icon="globe">Домены</NavItem>
            <NavItem href="#" icon="users">Команда</NavItem>
          </SidebarSection>
        </Sidebar>
      </Box>
      <Box direction="column" grow minW={0}>
        <Box as="header" align="center" gap={3} minH={52} px={6} shrink={false} borderBottom="subtle">
          <Text size="lg" weight="semibold" tone="strong">grain-web</Text>
          <Badge tone="success" dot>Production</Badge>
          <Box grow />
          <Box w={220}><Input icon="search" placeholder="Поиск" aria-label="Поиск" size="sm" /></Box>
          <Tooltip content="Уведомления" shortcut="N"><IconButton icon="bell" label="Уведомления" /></Tooltip>
          <Box>
            <Button size="sm" variant="solid" iconEnd="chevron-down" onClick={() => setMenu((m) => !m)} aria-expanded={menu}>Деплой</Button>
            <Popover open={menu} onClose={() => setMenu(false)} align="right" aria-label="Деплой">
              <PopoverItem icon="rocket">Задеплоить main</PopoverItem>
              <PopoverItem icon="rotate-ccw">Передеплоить последний</PopoverItem>
              <PopoverItem icon="undo-2">Откатить</PopoverItem>
            </Popover>
          </Box>
        </Box>
        <Box as="main" grow minH={0} overflowY="auto">
          <Box direction="column" gap={6} maxW="page" mx="auto" px={6} py={6}>
            <Tabs id="dash" variant="underline" aria-label="Разделы" items={['Обзор', 'Деплои', 'Использование']} value={tab} onChange={setTab} />
            <TabPanel tabsId="dash" value="Обзор" hidden={tab !== 'Обзор'}>
              <Box direction="column" gap={4}>
                <LoadingRegion loading={loading} label="Загружаем метрики" fallback={
                  <Box columns={4} gap={4}>{KPI.map((k) => <Card key={k.t}><CardBody><Box direction="column" gap={2}><Skeleton shape="text" width="40%" /><Skeleton height={28} width="65%" /></Box></CardBody></Card>)}</Box>
                }>
                  <Box minColumnWidth={200} gap={4}>
                    {KPI.map((k, i) => (
                      <Card key={k.t}>
                        <CardBody>
                          <Box justify="between" align="end" gap={3}>
                            <Box direction="column" gap={1}>
                              <Text size="sm" tone="muted">{k.t}</Text>
                              <Text size="2xl" weight="semibold" tone="strong">{k.v}</Text>
                              <Text size="sm" tone="subtle">{k.delta} за неделю</Text>
                            </Box>
                            <Sparkline data={k.d} width={72} color={'var(--chart-' + (i + 1) + ')'} label={k.t + ': тренд за 7 дней'} />
                          </Box>
                        </CardBody>
                      </Card>
                    ))}
                  </Box>
                </LoadingRegion>
                <Box columns={['fill', 'fill']} gap={4}>
                  <Card>
                    <CardHeader title="Трафик" subtitle="Последние 14 дней" />
                    <CardBody><LineChart label="Запросы за 14 дней" data={traffic} x="day" series={[{ key: 'requests', label: 'Запросы' }]} area height={220} /></CardBody>
                  </Card>
                  <Card>
                    <CardHeader title="Ошибки" subtitle="5xx по дням" />
                    <CardBody><BarChart label="Ошибки 5xx по дням" data={traffic.slice(-7)} x="day" series={[{ key: 'errors', label: '5xx', color: 'var(--chart-5)' }]} height={220} /></CardBody>
                  </Card>
                </Box>
                <Card>
                  <CardHeader title="Лимиты плана" />
                  <CardBody>
                    <Box minColumnWidth={220} gap={6}>
                      <Progress label="Минуты сборки" value={3120} max={6000} showValue={(v, m) => v + ' / ' + m} />
                      <Progress label="Трафик" value={78} tone="warning" showValue />
                      <Progress label="Функции" value={97} tone="danger" showValue />
                    </Box>
                  </CardBody>
                </Card>
              </Box>
            </TabPanel>
            <TabPanel tabsId="dash" value="Деплои" hidden={tab !== 'Деплои'}>
              <Table caption="Последние деплои" columns={columns} rows={DEPLOYS} rowKey="id" loading={loading} selectedKeys={sel} onSelectionChange={setSel} />
            </TabPanel>
            <TabPanel tabsId="dash" value="Использование" hidden={tab !== 'Использование'}>
              <Card><CardBody><Text tone="muted">Раздел в разработке.</Text></CardBody></Card>
            </TabPanel>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}

const meta = {
  title: 'Patterns/Dashboard',
  component: Dashboard,
  parameters: { layout: 'fullscreen' },
  args: { loading: false },
} satisfies Meta<typeof Dashboard>;
export default meta;
type Story = StoryObj<typeof meta>;

/** Каркас страницы — из Box: колонка навигации, шапка, прокручиваемое содержимое шириной страницы. */
export const Default: Story = {};
export const Loading: Story = { args: { loading: true } };
