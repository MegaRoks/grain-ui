import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createRef } from 'react';
import { Accordion, AccordionItem } from './Accordion';

describe('Accordion', () => {
  it('закрыт по умолчанию и открывается по клику на заголовок', async () => {
    render(
      <Accordion>
        <AccordionItem title="Ответы">Текст ответа</AccordionItem>
      </Accordion>,
    );
    const item = screen.getByText('Ответы').closest('details')!;
    expect(item.open).toBe(false);
    await userEvent.click(screen.getByText('Ответы'));
    expect(item.open).toBe(true);
  });
  it('defaultOpen — открыт сразу', () => {
    render(<AccordionItem title="Проверки" defaultOpen>Итог</AccordionItem>);
    expect(screen.getByText('Проверки').closest('details')!.open).toBe(true);
  });
  it('onOpenChange сообщает новое состояние', async () => {
    const onOpenChange = vi.fn();
    render(<AccordionItem title="Изменения" onOpenChange={onOpenChange}>Дифф</AccordionItem>);
    await userEvent.click(screen.getByText('Изменения'));
    await vi.waitFor(() => expect(onOpenChange).toHaveBeenCalledWith(true));
  });
  it('meta — справа от заголовка, inline — модификатор', () => {
    render(<AccordionItem title="Шаг" meta="12:00" variant="inline">x</AccordionItem>);
    expect(screen.getByText('12:00')).toHaveClass('gr-accordion__meta');
    expect(screen.getByText('Шаг').closest('details')).toHaveClass('gr-accordion__item--inline');
  });
  it('пробрасывает ref на details', () => {
    const ref = createRef<HTMLDetailsElement>();
    render(<AccordionItem ref={ref} title="t">x</AccordionItem>);
    expect(ref.current).toBeInstanceOf(HTMLDetailsElement);
  });
});
