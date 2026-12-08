import { render, screen } from '@testing-library/react';
import { createRef } from 'react';
import { Text } from './Text';

describe('Text', () => {
  it('span по умолчанию, без модификаторов', () => {
    render(<Text>a</Text>);
    expect(screen.getByText('a').tagName).toBe('SPAN');
    expect(screen.getByText('a').className).toBe('gr-text');
  });
  it('тон, размер, mono и тег', () => {
    render(<Text as="p" tone="muted" size="sm" mono>b</Text>);
    const el = screen.getByText('b');
    expect(el.tagName).toBe('P');
    expect(el).toHaveClass('gr-text--muted', 'gr-text--sm', 'gr-text--mono');
  });
  it('пробрасывает ref', () => {
    const ref = createRef<HTMLElement>();
    render(<Text ref={ref}>c</Text>);
    expect(ref.current).toBeInstanceOf(HTMLSpanElement);
  });
  it('заголовок, насыщенность, крупные размеры и тон статуса', () => {
    render(<Text as="h3" size="2xl" weight="semibold" tone="success">d</Text>);
    const el = screen.getByText('d');
    expect(el.tagName).toBe('H3');
    expect(el).toHaveClass('gr-text--2xl', 'gr-text--semibold', 'gr-text--success');
  });
  it('lines — обрезка по строкам', () => {
    render(<Text lines={2}>e</Text>);
    const el = screen.getByText('e');
    expect(el).toHaveClass('gr-text--clamp');
    expect(el.style.webkitLineClamp).toBe('2');
  });
  it('цифры одной ширины, капитель, переносы строк, без переноса', () => {
    render(<Text tabular caps preserveLines nowrap breakAnywhere tone="inverse">f</Text>);
    expect(screen.getByText('f')).toHaveClass('gr-text--tabular', 'gr-text--caps', 'gr-text--lines', 'gr-text--nowrap', 'gr-text--break', 'gr-text--inverse');
  });
  it('заголовок через as — размер и насыщенность из свойств', () => {
    render(<Text as="h3" size="sm" weight="semibold">Колонка</Text>);
    const h = screen.getByRole('heading', { level: 3, name: 'Колонка' });
    expect(h).toHaveClass('gr-text', 'gr-text--sm', 'gr-text--semibold');
  });
});
