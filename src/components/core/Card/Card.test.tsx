import { render, screen } from '@testing-library/react';
import { Card, CardHeader, CardBody, CardFooter } from './Card';

describe('Card', () => {
  it('собирает модификаторы', () => {
    render(<Card data-testid="c" variant="raised" interactive divided />);
    expect(screen.getByTestId('c')).toHaveClass('gr-card', 'gr-card--raised', 'gr-card--interactive', 'gr-card--divided');
  });
  it('inset — вдавленная поверхность', () => {
    render(<Card data-testid="i" variant="inset" />);
    expect(screen.getByTestId('i')).toHaveClass('gr-card--inset');
  });
  it('рендерит шапку, тело и футер', () => {
    render(
      <Card>
        <CardHeader title="Заголовок" subtitle="Подзаголовок" actions={<button>A</button>} />
        <CardBody>Тело</CardBody>
        <CardFooter>Футер</CardFooter>
      </Card>,
    );
    expect(screen.getByRole('heading', { name: 'Заголовок' })).toBeInTheDocument();
    expect(screen.getByText('Подзаголовок')).toBeInTheDocument();
    expect(screen.getByText('Тело')).toHaveClass('gr-card__body');
    expect(screen.getByText('Футер')).toHaveClass('gr-card__footer');
  });
  it('as="button" — кликабельная плитка: кнопка с type="button"', async () => {
    const onClick = vi.fn();
    render(<Card as="button" interactive onClick={onClick}>VKDOC-1</Card>);
    const el = screen.getByRole('button', { name: 'VKDOC-1' });
    expect(el).toHaveAttribute('type', 'button');
    expect(el).toHaveClass('gr-card', 'gr-card--interactive');
    el.click();
    expect(onClick).toHaveBeenCalledTimes(1);
  });
  it('highlight — цветная рамка', () => {
    render(<Card highlight="accent">работает</Card>);
    expect(screen.getByText('работает')).toHaveClass('gr-card--hl-accent');
  });
});
