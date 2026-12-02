import type { Meta, StoryObj } from '@storybook/react';
import { Code, CodeBlock } from './CodeBlock';

const meta = {
  title: 'Data/CodeBlock',
  component: CodeBlock,
  tags: ['autodocs'],
  args: { children: 'packages/core/src/idb-cache/idb-cache.service.ts | 42 ++++++++--\n 2 files changed, 38 insertions(+), 4 deletions(-)' },
} satisfies Meta<typeof CodeBlock>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Inline: Story = {
  render: () => (
    <p>
      Запустите <Code>.claude/scripts/check.sh</Code> перед пушем.
    </p>
  ),
};
