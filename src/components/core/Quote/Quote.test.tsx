import { render, screen } from '@testing-library/react';
import { createRef } from 'react';
import { Quote } from './Quote';

describe('Quote', () => {
  it('blockquote с автором и текстом', () => {
    render(<Quote author="Ревьюер">надо в core TSDoc</Quote>);
    expect(screen.getByText('Ревьюер')).toHaveClass('gr-quote__author');
    expect(screen.getByText('Ревьюер').closest('blockquote')).toHaveClass('gr-quote');
  });
  it('accent — модификатор, пробрасывает ref', () => {
    const ref = createRef<HTMLQuoteElement>();
    render(<Quote ref={ref} tone="accent">моё замечание</Quote>);
    expect(ref.current).toHaveClass('gr-quote--accent');
  });
});
