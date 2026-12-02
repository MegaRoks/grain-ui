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
});
