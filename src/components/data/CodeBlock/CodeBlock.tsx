import * as React from 'react';
import { cx } from '../../../utils/cx';
import './CodeBlock.css';

export interface CodeBlockProps extends React.HTMLAttributes<HTMLPreElement> {
  /** Выше — прокрутка внутри блока, а не длинная страница. */
  maxHeight?: number | string;
}

/** Блок моноширинного текста: вывод команд, логи, дифф-статистика. Длинные строки переносятся. */
export const CodeBlock = React.forwardRef<HTMLPreElement, CodeBlockProps>(function CodeBlock(
  { maxHeight = 480, className, style, ...rest },
  ref,
) {
  return <pre ref={ref} className={cx('gr-codeblock', className)} style={{ maxHeight, ...style }} {...rest} />;
});

export interface CodeProps extends React.HTMLAttributes<HTMLElement> {}

/** Код в строке текста: имя файла, команда, идентификатор. */
export const Code = React.forwardRef<HTMLElement, CodeProps>(function Code({ className, ...rest }, ref) {
  return <code ref={ref} className={cx('gr-code', className)} {...rest} />;
});
