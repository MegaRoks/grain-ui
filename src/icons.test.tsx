import { render } from '@testing-library/react';
import * as lucide from 'lucide-react';
import { Button } from './components/core/Button';
import * as icons from './icons';

describe('grain-ui/icons', () => {
  it('отдаёт lucide-react как есть: те же компоненты, без копий', () => {
    expect(icons.Play).toBe(lucide.Play);
    expect(icons.SquareTerminal).toBe(lucide.SquareTerminal);
  });

  it('иконка из входа рисуется в Button с толщиной Grain UI', () => {
    const { container } = render(<Button iconStart={icons.Send}>Отправить</Button>);
    expect(container.querySelector('svg')?.getAttribute('stroke-width')).toBe('1.75');
  });
});
