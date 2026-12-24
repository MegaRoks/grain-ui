import { render, screen, fireEvent, act } from '@testing-library/react';
import { LineChart, BarChart, Sparkline, niceTicks, seriesColor } from './Chart';

const data = [
  { day: 'Пн', req: 120, err: 4 },
  { day: 'Вт', req: 180, err: 9 },
  { day: 'Ср', req: 90, err: 2 },
];
const series = [{ key: 'req', label: 'Запросы' }, { key: 'err', label: 'Ошибки' }];

describe('Chart', () => {
  it('цвета серий по умолчанию — девять --chart-N по кругу, свой color важнее', () => {
    expect(seriesColor({ key: 'a', label: 'A' }, 5)).toBe('var(--chart-6)');
    expect(seriesColor({ key: 'a', label: 'A' }, 8)).toBe('var(--chart-9)');
    expect(seriesColor({ key: 'a', label: 'A' }, 9)).toBe('var(--chart-1)');
    expect(seriesColor({ key: 'a', label: 'A', color: 'red' }, 0)).toBe('red');
  });

  it('niceTicks даёт «круглые» деления, покрывающие диапазон', () => {
    expect(niceTicks(0, 180)).toEqual([0, 50, 100, 150, 200]);
    expect(niceTicks(0, 1)).toEqual([0, 0.25, 0.5, 0.75, 1]);
    expect(niceTicks(5, 5)[0]).toBeLessThanOrEqual(5);
  });
  it('LineChart: доступное имя, легенда и скрытая таблица данных', () => {
    render(<LineChart label="Трафик за неделю" data={data} x="day" series={series} />);
    expect(screen.getByRole('img', { name: 'Трафик за неделю' })).toBeInTheDocument();
    const table = screen.getByRole('table', { name: 'Трафик за неделю' });
    expect(table).toHaveTextContent('Вт');
    expect(table).toHaveTextContent('180');
  });
  it('клавиатура показывает значения в подсказке', () => {
    render(<LineChart label="Трафик" data={data} x="day" series={series} />);
    const svg = screen.getByRole('img', { name: 'Трафик' });
    act(() => (svg as unknown as SVGElement).focus());
    expect(screen.getByRole('status')).toHaveTextContent('Ср');
    fireEvent.keyDown(svg, { key: 'Home' });
    expect(screen.getByRole('status')).toHaveTextContent('Пн');
    expect(screen.getByRole('status')).toHaveTextContent('120');
    act(() => (svg as unknown as SVGElement).blur());
    expect(screen.queryByRole('status')).not.toBeInTheDocument();
  });
  it('tipSkipZero убирает из подсказки серии с нулём', () => {
    const rows = [{ day: 'Пн', req: 120, err: 0 }];
    render(<BarChart label="Стопка" data={rows} x="day" series={series} stacked tipSkipZero />);
    const svg = screen.getByRole('img', { name: 'Стопка' });
    act(() => (svg as unknown as SVGElement).focus());
    expect(screen.getByRole('status')).toHaveTextContent('Запросы');
    expect(screen.getByRole('status')).not.toHaveTextContent('Ошибки');
  });
  it('BarChart рисует столбец на каждое значение', () => {
    const { container } = render(<BarChart label="Деплои" data={data} x="day" series={series} />);
    expect(container.querySelectorAll('.gr-chart__bar')).toHaveLength(6);
  });
  it('fill: растягивается на контейнер, height — минимум', () => {
    const { container } = render(<BarChart label="Деплои" data={data} x="day" series={series} fill height={180} />);
    expect(container.querySelector('.gr-chart')).toHaveClass('gr-chart--fill');
    expect(container.querySelector('.gr-chart__plot')).toHaveStyle({ minHeight: '180px' });
    expect(screen.getByRole('img', { name: 'Деплои' })).toHaveAttribute('height', '180');
  });
  it('xTickFormat — короткая подпись под осью, полная — в подсказке; minBandWidth — прокрутка вместо пропуска подписей', () => {
    const many = Array.from({ length: 20 }, (_, i) => ({ key: 'VKDOC-' + (60100 + i), v: i }));
    const { container } = render(
      <BarChart label="Токены" data={many} x="key" series={[{ key: 'v', label: 'Токены' }]} xTickFormat={(v) => String(v).replace(/^\D+-/, '')} minBandWidth={48} />,
    );
    const ticks = [...container.querySelectorAll('text.gr-chart__tick')].map((t) => t.textContent).filter((t) => t && t.startsWith('601'));
    expect(ticks).toHaveLength(20);
    expect(container.querySelector('.gr-chart__plot')).toHaveClass('gr-chart__plot--scroll');
    expect(screen.getByRole('img', { name: 'Токены' })).toHaveAttribute('width', String(8 + 8 + 20 * 48));
    const svg = screen.getByRole('img', { name: 'Токены' });
    act(() => { svg.focus(); });
    expect(screen.getByRole('status')).toHaveTextContent('VKDOC-60119');
  });
  it('прокрутка: шкала Y — отдельно от прокручиваемой области; scrollTo="end" открывает последние данные', () => {
    const many = Array.from({ length: 40 }, (_, i) => ({ day: 'd' + i, v: i }));
    const props = { data: many, x: 'day' as const, series: [{ key: 'v', label: 'Ошибки' }], minBandWidth: 48 };
    const { container, rerender } = render(<BarChart label="Ошибки" {...props} />);
    const plot = container.querySelector('.gr-chart__plot')!;
    expect(container.querySelector('.gr-chart__axis')).toHaveTextContent('40');
    expect([...plot.querySelectorAll('text')].every((t) => t.textContent!.startsWith('d'))).toBe(true);
    expect(plot.scrollLeft).toBe(0);
    expect(plot).toHaveStyle({ paddingBottom: '12px' });
    rerender(<BarChart label="Ошибки" {...props} scrollTo="end" />);
    expect(plot.scrollLeft).toBeGreaterThan(0);
    rerender(<BarChart label="Ошибки" {...props} data={many.slice(0, 3)} scrollTo="end" />);
    expect(container.querySelector('.gr-chart__axis')).not.toBeInTheDocument();
    expect(plot).not.toHaveClass('gr-chart__plot--scroll');
  });
  it('stacked: отрезки друг на друге в одном столбце, нули не рисуются, шкала — по сумме', () => {
    const { container } = render(
      <BarChart label="Ошибки" stacked data={[{ day: 'Пн', a: 30, b: 50 }, { day: 'Вт', a: 0, b: 10 }]} x="day" series={[{ key: 'a', label: 'A' }, { key: 'b', label: 'B' }]} />,
    );
    const bars = [...container.querySelectorAll('.gr-chart__bar')];
    const num = (el: Element, a: string) => Number(el.getAttribute(a));
    expect(bars).toHaveLength(3);
    expect(num(bars[0], 'x')).toBe(num(bars[1], 'x'));
    expect(num(bars[1], 'y') + num(bars[1], 'height')).toBeCloseTo(num(bars[0], 'y'));
    expect([...container.querySelectorAll('text.gr-chart__tick')].map((t) => t.textContent)).toContain('80');
  });
  it('Sparkline — img с подписью', () => {
    render(<Sparkline data={[1, 3, 2, 5]} label="Рост" />);
    expect(screen.getByRole('img', { name: 'Рост' })).toBeInTheDocument();
  });
});
