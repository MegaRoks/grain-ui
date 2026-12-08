import * as React from 'react';
import { cx } from '../../../utils/cx';
import './Prose.css';

export interface ProseProps extends React.HTMLAttributes<HTMLDivElement> {}

/**
 * Оформление чужого HTML: вывод Markdown, описание задачи, отчёт агента. Заголовки, списки, код, таблицы —
 * на токенах; свои классы внутри не нужны. HTML очищает вызывающий (DOMPurify) — Prose только рисует.
 */
export const Prose = React.forwardRef<HTMLDivElement, ProseProps>(function Prose({ className, ...rest }, ref) {
  return <div ref={ref} className={cx('gr-prose', className)} {...rest} />;
});
