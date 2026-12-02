import { render, screen } from '@testing-library/react';
import { createRef } from 'react';
import { EmptyState } from './EmptyState';

describe('EmptyState', () => {
  it('рендерит заголовок, описание и действие', () => {
    render(<EmptyState title="Журнал пуст" description="Строки появятся с первым прогоном" action={<button>Обновить</button>} />);
    expect(screen.getByText('Журнал пуст')).toHaveClass('gr-empty__title');
    expect(screen.getByText('Строки появятся с первым прогоном')).toHaveClass('gr-empty__desc');
    expect(screen.getByRole('button', { name: 'Обновить' })).toBeInTheDocument();
  });
  it('пробрасывает ref', () => {
    const ref = createRef<HTMLDivElement>();
    render(<EmptyState ref={ref} title="Пусто" />);
    expect(ref.current).toHaveClass('gr-empty');
  });
});
