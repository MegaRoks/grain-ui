import type { Meta, StoryObj } from '@storybook/react';
import { Badge } from '../../core/Badge';
import { Accordion, AccordionItem } from './Accordion';

const meta = {
  title: 'Navigation/Accordion',
  component: Accordion,
  tags: ['autodocs'],
} satisfies Meta<typeof Accordion>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <Accordion style={{ maxWidth: 560 }}>
      <AccordionItem title="Ответы в треды · 2" defaultOpen>
        Черновики ответов, открыты по умолчанию.
      </AccordionItem>
      <AccordionItem title="Проверки" meta={<Badge tone="success">новых ошибок нет</Badge>}>
        types ✅ · tests ✅ · lint ✅
      </AccordionItem>
      <AccordionItem title="Ответы агента · 2">
        <Accordion>
          <AccordionItem title="Ответ №1">Первый ответ.</AccordionItem>
          <AccordionItem title="Ответ №2" meta="доработка · 12:40">Ответ на доработку.</AccordionItem>
        </Accordion>
      </AccordionItem>
    </Accordion>
  ),
};

export const Inline: Story = {
  render: () => (
    <AccordionItem variant="inline" title="Задание">
      Полный текст задания агенту.
    </AccordionItem>
  ),
};
