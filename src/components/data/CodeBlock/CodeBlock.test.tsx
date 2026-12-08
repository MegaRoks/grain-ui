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
  it('номера строк с заданной и подсветка нужной; пустая строка не схлопывается', () => {
    const { container } = render(<CodeBlock startLine={9} highlightLines={[10]}>{'const a = 1;\n\nreturn a;\n'}</CodeBlock>);
    const lines = container.querySelectorAll('.gr-codeblock__line');
    expect(lines).toHaveLength(3);
    expect([...container.querySelectorAll('.gr-codeblock__no')].map((n) => n.textContent)).toEqual([' 9', '10', '11']);
    expect(lines[1]).toHaveClass('gr-codeblock__line--hit');
    expect(lines[1]?.textContent).toBe('10 ');
  });
  it('дифф: добавленное, удалённое, ханк и заголовок файла', () => {
    const { container } = render(<CodeBlock diff wrap={false}>{'--- a/x.ts\n+++ b/x.ts\n@@ -1 +1 @@\n-old\n+new\n same'}</CodeBlock>);
    const tones = [...container.querySelectorAll('.gr-codeblock__line')].map((l) => l.className.replace('gr-codeblock__line', '').trim());
    expect(tones).toEqual(['gr-codeblock__line--file', 'gr-codeblock__line--file', 'gr-codeblock__line--hunk', 'gr-codeblock__line--del', 'gr-codeblock__line--add', '']);
    expect(container.querySelector('pre')).toHaveClass('gr-codeblock--nowrap');
    expect(container.querySelector('.gr-codeblock__no')).toBeNull();
  });
});
