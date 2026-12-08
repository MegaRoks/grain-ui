import type { Meta, StoryObj } from '@storybook/react';
import { Prose } from './Prose';

const html = `<h2>Итог</h2><p>Исправил загрузку конфига: ошибка <code>500</code> теперь показывается пользователю.</p>
<h3>Что сделано</h3><ul><li>хук <code>useConfig</code> возвращает ошибку</li><li>тест на повтор запроса</li></ul>
<table><thead><tr><th>Требование</th><th>Где</th><th>Статус</th></tr></thead><tbody><tr><td>фильтр</td><td><code>a.ts:1</code></td><td>✅</td></tr></tbody></table>
<pre><code>npm run check</code></pre><blockquote>Ответ в тред: вынес логику в хук.</blockquote>`;

const meta = {
  title: 'Core/Prose',
  component: Prose,
  tags: ['autodocs'],
  parameters: { layout: 'padded' },
  args: { dangerouslySetInnerHTML: { __html: html } },
} satisfies Meta<typeof Prose>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Markdown: Story = { render: (args) => <div style={{ maxWidth: 560 }}><Prose {...args} /></div> };
