import { render, screen } from '@testing-library/react';
import { createRef } from 'react';
import { Callout } from './Callout';

describe('Callout', () => {
  it('рендерит заголовок, текст и действие', () => {
    render(<Callout title="Ваш ход" action={<button>Открыть</button>}>ответить на замечания</Callout>);
    expect(screen.getByText('Ваш ход')).toHaveClass('gr-callout__title');
    expect(screen.getByText('ответить на замечания')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Открыть' })).toBeInTheDocument();
  });
  it('тон — модификатор, нейтральный — без него', () => {
    const { container, rerender } = render(<Callout>a</Callout>);
    expect(container.firstChild).toHaveClass('gr-callout');
    expect(container.firstChild).not.toHaveClass('gr-callout--neutral');
    rerender(<Callout tone="warning">a</Callout>);
    expect(container.firstChild).toHaveClass('gr-callout--warning');
  });
  it('пробрасывает ref', () => {
    const ref = createRef<HTMLDivElement>();
    render(<Callout ref={ref}>a</Callout>);
    expect(ref.current).toBeInstanceOf(HTMLDivElement);
  });
});
