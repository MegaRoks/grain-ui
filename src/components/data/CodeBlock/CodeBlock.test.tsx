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
  it('дифф с номерами: две колонки — до и после правки — по заголовкам @@; заголовок между кусками — разделитель «⋯» без подсказки git, перед первым куском его нет', () => {
    const text = '@@ -10,3 +10,4 @@ export class Cache {\n   get(key) {\n-    return a;\n+    const hit = b;\n+    return hit;\n   }\n@@ -40 +41 @@\n-x\n+y';
    const { container } = render(<CodeBlock diff lineNumbers>{text}</CodeBlock>);
    const rows = [...container.querySelectorAll('.gr-codeblock__line')].map((l) => {
      const [o, n] = [...l.querySelectorAll('.gr-codeblock__no')].map((x) => x.textContent?.trim());
      return [o, n, l.textContent?.replace(/^[\s\d]+/, '')];
    });
    expect(rows).toEqual([
      ['10', '10', 'get(key) {'],
      ['11', '', '-    return a;'],
      ['', '11', '+    const hit = b;'],
      ['', '12', '+    return hit;'],
      ['12', '13', '}'],
      ['', '', '⋯'],
      ['40', '', '-x'],
      ['', '41', '+y'],
    ]);
    expect(container.querySelectorAll('.gr-codeblock__line--hunk')).toHaveLength(1);
  });
  it('номера без diff — с 1', () => {
    const { container } = render(<CodeBlock lineNumbers>{'a\nb'}</CodeBlock>);
    expect([...container.querySelectorAll('.gr-codeblock__no')].map((n) => n.textContent)).toEqual(['1', '2']);
  });
});
