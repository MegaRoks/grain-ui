import { render, screen } from '@testing-library/react';
import { createRef } from 'react';
import { Prose } from './Prose';

describe('Prose', () => {
  it('div с классом и готовым HTML', () => {
    const ref = createRef<HTMLDivElement>();
    render(<Prose ref={ref} dangerouslySetInnerHTML={{ __html: '<h2>Итог</h2><p>Готово</p>' }} />);
    expect(ref.current).toHaveClass('gr-prose');
    expect(screen.getByRole('heading', { name: 'Итог' })).toBeInTheDocument();
  });
});
