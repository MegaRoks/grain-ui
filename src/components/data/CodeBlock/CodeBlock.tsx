import * as React from 'react';
import { cx } from '../../../utils/cx';
import './CodeBlock.css';

export interface CodeBlockProps extends React.HTMLAttributes<HTMLPreElement> {
  /** Выше — прокрутка внутри блока, а не длинная страница. */
  maxHeight?: number | string;
  /** Номера строк, начиная с этого: кусок файла вокруг нужной строки. Нужен текст в children. */
  startLine?: number;
  /** Подсветить строки по номерам (с учётом startLine; без него — с 1). */
  highlightLines?: number[];
  /** Раскраска унифицированного диффа: +, −, @@ и заголовки файлов. */
  diff?: boolean;
  /** false — длинные строки не переносятся, прокрутка вбок: код и дифф читаются по колонкам. */
  wrap?: boolean;
}

const diffTone = (line: string) => {
  if (line.startsWith('+++') || line.startsWith('---') || line.startsWith('diff ') || line.startsWith('index ')) return 'file';
  if (line.startsWith('+')) return 'add';
  if (line.startsWith('-')) return 'del';
  return line.startsWith('@@') ? 'hunk' : null;
};

/** Блок моноширинного текста: вывод команд, логи, код с номерами строк, дифф. Длинные строки по умолчанию переносятся. */
export const CodeBlock = React.forwardRef<HTMLPreElement, CodeBlockProps>(function CodeBlock(
  { maxHeight = 480, startLine, highlightLines, diff, wrap = true, className, style, children, ...rest },
  ref,
) {
  const lined = typeof children === 'string' && (startLine !== undefined || highlightLines !== undefined || diff);
  let body: React.ReactNode = children;
  if (lined) {
    const lines = (children as string).replace(/\n$/, '').split('\n');
    const from = startLine ?? 1;
    const width = String(from + lines.length - 1).length;
    body = lines.map((text, i) => {
      const n = from + i;
      const tone = diff ? diffTone(text) : null;
      return (
        <span
          key={i}
          className={cx('gr-codeblock__line', highlightLines?.includes(n) && 'gr-codeblock__line--hit', tone && 'gr-codeblock__line--' + tone)}
        >
          {startLine !== undefined ? <span className="gr-codeblock__no" aria-hidden>{String(n).padStart(width)}</span> : null}
          {text || ' '}
        </span>
      );
    });
  }
  return (
    <pre ref={ref} className={cx('gr-codeblock', !wrap && 'gr-codeblock--nowrap', className)} style={{ maxHeight, ...style }} {...rest}>
      {body}
    </pre>
  );
});

export interface CodeProps extends React.HTMLAttributes<HTMLElement> {}

/** Код в строке текста: имя файла, команда, идентификатор. */
export const Code = React.forwardRef<HTMLElement, CodeProps>(function Code({ className, ...rest }, ref) {
  return <code ref={ref} className={cx('gr-code', className)} {...rest} />;
});
