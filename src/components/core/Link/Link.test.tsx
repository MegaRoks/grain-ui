import { render, screen } from '@testing-library/react';
import { createRef } from 'react';
import { Link } from './Link';

describe('Link', () => {
  it('обычная ссылка — без target', () => {
    render(<Link href="/a">a</Link>);
    const el = screen.getByRole('link', { name: 'a' });
    expect(el).toHaveClass('gr-link');
    expect(el).not.toHaveAttribute('target');
  });
  it('external — новая вкладка без window.opener', () => {
    render(<Link href="https://example.com" external>b</Link>);
    const el = screen.getByRole('link', { name: 'b' });
    expect(el).toHaveAttribute('target', '_blank');
    expect(el).toHaveAttribute('rel', 'noreferrer');
  });
  it('тон, mono и ref', () => {
    const ref = createRef<HTMLAnchorElement>();
    render(<Link ref={ref} href="/c" tone="inherit" mono>c</Link>);
    expect(ref.current).toHaveClass('gr-link--inherit', 'gr-link--mono');
  });
  it('as="button" — действие, которое выглядит ссылкой', () => {
    const onClick = vi.fn();
    render(<Link as="button" mono onClick={onClick}>VKDOC-1</Link>);
    const el = screen.getByRole('button', { name: 'VKDOC-1' });
    expect(el).toHaveAttribute('type', 'button');
    expect(el).toHaveClass('gr-link', 'gr-link--button', 'gr-link--mono');
    el.click();
    expect(onClick).toHaveBeenCalledTimes(1);
  });
});
