import { render, screen } from '@testing-library/react';
import { createRef } from 'react';
import { Counter } from './Counter';

describe('Counter', () => {
  it('пилюля с числом и ref', () => {
    const ref = createRef<HTMLSpanElement>();
    render(<Counter ref={ref}>12</Counter>);
    expect(screen.getByText('12')).toHaveClass('gr-counter');
    expect(ref.current).toBe(screen.getByText('12'));
  });
});
