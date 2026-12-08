import { render, screen } from '@testing-library/react';
import { createRef } from 'react';
import { Box } from './Box';

describe('Box', () => {
  it('div без стилей по умолчанию; as и ref', () => {
    const ref = createRef<HTMLElement>();
    render(<Box ref={ref} as="section" data-testid="b">x</Box>);
    const el = screen.getByTestId('b');
    expect(el.tagName).toBe('SECTION');
    expect(el).toHaveClass('gr-box');
    expect(el.getAttribute('style')).toBeNull();
    expect(ref.current).toBe(el);
  });
  it('flex — сам, если задан gap, направление или выравнивание; строка по умолчанию', () => {
    render(<><Box gap={2} data-testid="a" /><Box direction="column" justify="between" align="center" data-testid="b" /></>);
    const a = screen.getByTestId('a');
    expect(a.style.display).toBe('flex');
    expect(a.style.flexDirection).toBe('row');
    expect(a.style.gap).toBe('var(--space-2)');
    const b = screen.getByTestId('b');
    expect(b.style.flexDirection).toBe('column');
    expect(b.style.justifyContent).toBe('space-between');
    expect(b.style.alignItems).toBe('center');
  });
  it('сетка — по колонкам или минимальной ширине', () => {
    render(<><Box columns={3} data-testid="a" /><Box minColumnWidth={200} data-testid="b" /></>);
    expect(screen.getByTestId('a').style.display).toBe('grid');
    expect(screen.getByTestId('a').style.gridTemplateColumns).toBe('repeat(3, minmax(0, 1fr))');
    expect(screen.getByTestId('b').style.gridTemplateColumns).toContain('200px');
  });
  it('отступы: частное важнее общего', () => {
    render(<Box p={3} px={4} pt={0} m={1} data-testid="b" />);
    const s = screen.getByTestId('b').style;
    expect(s.paddingTop).toBe('var(--space-0)');
    expect(s.paddingBottom).toBe('var(--space-3)');
    expect(s.paddingLeft).toBe('var(--space-4)');
    expect(s.marginRight).toBe('var(--space-1)');
  });
  it('поверхность, радиус, разделитель — токены; рамка — тенью вместе с тенью уровня', () => {
    render(<Box bg="sunken" radius="md" borderTop="subtle" border="danger" shadow="sm" data-testid="b" />);
    const s = screen.getByTestId('b').style;
    expect(s.background).toBe('var(--bg-sunken)');
    expect(s.borderRadius).toBe('var(--radius-card)');
    expect(s.borderTop).toBe('1px solid var(--border-subtle)');
    expect(s.boxShadow).toBe('var(--shadow-sm),inset 0 0 0 1px var(--border-danger)');
  });
  it('размеры: число — px, full — 100%; не сжиматься и прокрутка', () => {
    render(<Box w={280} maxW="full" minH={0} shrink={false} grow overflowY="auto" data-testid="b" />);
    const s = screen.getByTestId('b').style;
    expect(s.width).toBe('280px');
    expect(s.maxWidth).toBe('100%');
    expect(s.minHeight).toBe('0px');
    expect(s.flexShrink).toBe('0');
    expect(s.flexGrow).toBe('1');
    expect(s.overflowY).toBe('auto');
  });
  it('style перекрывает свойства', () => {
    render(<Box gap={2} style={{ gap: '1px' }} data-testid="b" />);
    expect(screen.getByTestId('b').style.gap).toBe('1px');
  });
});
