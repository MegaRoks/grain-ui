import { render, screen } from '@testing-library/react';
import { createRef } from 'react';
import { Code, CodeBlock } from './CodeBlock';

describe('CodeBlock', () => {
  it('pre с ограничением высоты', () => {
    const ref = createRef<HTMLPreElement>();
    render(<CodeBlock ref={ref} maxHeight={200}>tsc: ошибок нет</CodeBlock>);
    expect(ref.current?.tagName).toBe('PRE');
    expect(ref.current?.style.maxHeight).toBe('200px');
  });
  it('Code — code в строке', () => {
    render(<Code>worktree.sh</Code>);
    expect(screen.getByText('worktree.sh').tagName).toBe('CODE');
    expect(screen.getByText('worktree.sh')).toHaveClass('gr-code');
  });
});
