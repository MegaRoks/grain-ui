import { render, screen } from '@testing-library/react';
import { List } from './List';
import { ListItem } from './ListItem';

describe('List', () => {
  it('пункты из items, маркеры, нумерация', () => {
    const { container, rerender } = render(<List marker items={['а', 'б']} />);
    expect(screen.getAllByRole('listitem')).toHaveLength(2);
    expect(container.firstChild?.nodeName).toBe('UL');
    expect(container.firstChild).toHaveClass('gr-list', 'gr-list--marker');
    rerender(<List ordered items={['а']} />);
    expect(container.firstChild?.nodeName).toBe('OL');
  });
  it('лента строк: ListItem с раскладкой Box и линией между пунктами', () => {
    const { container } = render(
      <List divided>
        <ListItem columns={[96, 'fill']} data-testid="i">
          <span>08.12</span>
          <span>старт</span>
        </ListItem>
      </List>,
    );
    expect(container.firstChild).toHaveClass('gr-list--divided');
    expect(screen.getByTestId('i').tagName).toBe('LI');
    expect(screen.getByTestId('i').style.display).toBe('grid');
  });
});
