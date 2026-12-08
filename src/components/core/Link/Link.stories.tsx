import type { Meta, StoryObj } from '@storybook/react';
import { Link } from './Link';
import { Text } from '../Text';
import { ExternalLink } from 'lucide-react';

const meta = {
  title: 'Core/Link',
  component: Link,
  tags: ['autodocs'],
  args: { href: '#', children: 'Открыть в Jira' },
} satisfies Meta<typeof Link>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const External: Story = { args: { external: true, href: 'https://example.com', children: 'VKDOC-60310', mono: true, icon: ExternalLink } };
/** Без href — кнопка, которая выглядит ссылкой: открыть карточку из журнала. */
export const AsButton: Story = { args: { href: undefined, mono: true, children: 'VKDOC-60105', onClick: () => {} } };
export const InText: Story = {
  render: () => (
    <Text>
      Ревью <Link href="#" tone="inherit" mono>VF-CR-5910</Link> ждёт ответа, подробности — <Link href="#">в журнале</Link>.
    </Text>
  ),
};
