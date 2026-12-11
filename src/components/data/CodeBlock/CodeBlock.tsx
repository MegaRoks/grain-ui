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
  /**
   * С diff — две колонки номеров по заголовкам @@, как в ревью: строка до правки и после.
   * Заголовок @@ между кусками — разделитель «⋯» (пропущенные строки), перед первым куском не выводится:
   * с какой строки начался кусок, видно по номерам. Без diff — номера с 1.
   */
  lineNumbers?: boolean;
  /** false — длинные строки не переносятся, прокрутка вбок: код и дифф читаются по колонкам. */
  wrap?: boolean;
}

interface DiffNo {
  old: number | null;
  new: number | null;
  hunk: boolean;
  lead: boolean;
}

const HUNK = /^@@ -(\d+)(?:,\d+)? \+(\d+)(?:,\d+)? @@/;

const diffNumbers = (lines: string[]): DiffNo[] => {
  let o = 0;
  let n = 0;
  let seen = false;
  return lines.map((t) => {
    const h = HUNK.exec(t);
    if (h) {
      o = Number(h[1]);
      n = Number(h[2]);
      return { old: null, new: null, hunk: true, lead: !seen };
    }
    if (t.startsWith('+++') || t.startsWith('---') || t.startsWith('diff ') || t.startsWith('index ') || t.startsWith('\\')) return { old: null, new: null, hunk: false, lead: false };
    seen = true;
    if (t.startsWith('+')) return { old: null, new: n++, hunk: false, lead: false };
    if (t.startsWith('-')) return { old: o++, new: null, hunk: false, lead: false };
    return { old: o++, new: n++, hunk: false, lead: false };
  });
};

const diffTone = (line: string) => {
  if (line.startsWith('+++') || line.startsWith('---') || line.startsWith('diff ') || line.startsWith('index ')) return 'file';
  if (line.startsWith('+')) return 'add';
  if (line.startsWith('-')) return 'del';
  return line.startsWith('@@') ? 'hunk' : null;
};

/** Блок моноширинного текста: вывод команд, логи, код с номерами строк, дифф. Длинные строки по умолчанию переносятся. */
export const CodeBlock = React.forwardRef<HTMLPreElement, CodeBlockProps>(function CodeBlock(
  { maxHeight = 480, startLine, highlightLines, diff, lineNumbers, wrap = true, className, style, children, ...rest },
  ref,
) {
  const lined = typeof children === 'string' && (startLine !== undefined || highlightLines !== undefined || diff || lineNumbers);
  let body: React.ReactNode = children;
  if (lined && diff && lineNumbers) {
    const lines = (children as string).replace(/\n$/, '').split('\n');
    const nos = diffNumbers(lines);
    const width = String(
      Math.max(
        1,
        ...nos.map((x) => Math.max(x.old ?? 0, x.new ?? 0)),
      ),
    ).length;
    const col = (v: number | null) => (v === null ? ''.padStart(width) : String(v).padStart(width));
    body = lines.map((text, i) => {
      const no = nos[i] ?? { old: null, new: null, hunk: false, lead: false };
      if (no.lead) return null;
      const tone = diffTone(text);
      return (
        <span key={i} className={cx('gr-codeblock__line', tone && 'gr-codeblock__line--' + tone)}>
          <span className="gr-codeblock__no" aria-hidden>
            {col(no.old)}
          </span>
          <span className="gr-codeblock__no" aria-hidden>
            {col(no.new)}
          </span>
          {no.hunk ? '⋯' : text || ' '}
        </span>
      );
    });
  } else if (lined) {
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
          {startLine !== undefined || lineNumbers ? <span className="gr-codeblock__no" aria-hidden>{String(n).padStart(width)}</span> : null}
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
