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
/** Кусок файла вокруг замечания: номера строк и подсвеченная строка. */
export const LineNumbers: Story = {
  args: {
    startLine: 24,
    highlightLines: [27],
    wrap: false,
    children: "export const Gate = ({ children }: Props) => {\n  const session = useSession();\n  if (!session) return null;\n  if (session.stale) logout();\n  return <>{children}</>;\n};",
  },
};
export const Diff: Story = {
  args: {
    diff: true,
    wrap: false,
    children: "diff --git a/src/cache.ts b/src/cache.ts\n--- a/src/cache.ts\n+++ b/src/cache.ts\n@@ -10,3 +10,4 @@ export class Cache {\n   get(key: string) {\n-    return this.map[key];\n+    const hit = this.map.get(key);\n+    return hit ?? null;\n   }",
  },
};
export const DiffLineNumbers: Story = {
  args: {
    diff: true,
    lineNumbers: true,
    wrap: false,
    children: "@@ -10,3 +10,4 @@ export class Cache {\n   get(key: string) {\n-    return this.map[key];\n+    const hit = this.map.get(key);\n+    return hit ?? null;\n   }\n@@ -40,2 +41,2 @@ export class Cache {\n-  clear() { this.map = {}; }\n+  clear() { this.map.clear(); }\n   size() {",
  },
};
