import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createRef } from 'react';
import { Textarea } from './Textarea';

describe('Textarea', () => {
  it('связывает label с полем и печатает', async () => {
    const onChange = vi.fn();
    render(<Textarea label="Замечание" onChange={onChange} />);
    const el = screen.getByLabelText('Замечание');
    expect(el).toBeInstanceOf(HTMLTextAreaElement);
    await userEvent.type(el, 'ab');
    expect(onChange).toHaveBeenCalledTimes(2);
    expect(el).toHaveValue('ab');
  });
  it('error заменяет hint и ставит aria-invalid', () => {
    render(<Textarea label="Текст" hint="Подсказка" error="Ошибка" />);
    const el = screen.getByLabelText('Текст');
    expect(el).toHaveAttribute('aria-invalid', 'true');
    expect(el).toHaveAccessibleDescription('Ошибка');
    expect(el).toHaveClass('gr-textarea--invalid');
    expect(screen.queryByText('Подсказка')).not.toBeInTheDocument();
  });
  it('rows по умолчанию — 3, пробрасывает ref', () => {
    const ref = createRef<HTMLTextAreaElement>();
    render(<Textarea ref={ref} />);
    expect(ref.current).toHaveAttribute('rows', '3');
  });
});
