import type { Meta, StoryObj } from '@storybook/react';
import { Link } from './Link';
import { Text } from '../Text';

const meta = {
  title: 'Core/Link',
  component: Link,
  tags: ['autodocs'],
  args: { href: '#', children: 'Открыть в Jira' },
} satisfies Meta<typeof Link>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const External: Story = { args: { external: true, href: 'https://example.com', children: 'VKDOC-60310' } };
export const InText: Story = {
  render: () => (
    <Text>
      Ревью <Link href="#" tone="inherit" mono>VF-CR-5910</Link> ждёт ответа, подробности — <Link href="#">в журнале</Link>.
    </Text>
  ),
};
