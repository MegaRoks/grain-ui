import { render, screen } from '@testing-library/react';
import { createRef } from 'react';
import { DescriptionList } from './DescriptionList';

describe('DescriptionList', () => {
  it('рендерит пары и пропускает пустые строки', () => {
    const { container } = render(
      <DescriptionList items={[{ term: 'Колонка', value: 'Ревью' }, false, null, { term: 'Ветка', value: 'VKDOC-1' }]} />,
    );
    expect(container.querySelectorAll('dt')).toHaveLength(2);
    expect(screen.getByText('Колонка').tagName).toBe('DT');
    expect(screen.getByText('VKDOC-1').tagName).toBe('DD');
  });
  it('ширина колонки названий — в сетке', () => {
    const ref = createRef<HTMLDListElement>();
    render(<DescriptionList ref={ref} termWidth={100} items={[]} />);
    expect(ref.current?.style.gridTemplateColumns).toBe('100px 1fr');
  });
});
