import * as React from 'react';
import { cx } from '../../../utils/cx';
import './Counter.css';

export type CounterProps = React.HTMLAttributes<HTMLSpanElement>;

/** Счётчик-пилюля у заголовка: карточек в колонке, задач в разделе. */
export const Counter = React.forwardRef<HTMLSpanElement, CounterProps>(function Counter({ className, ...rest }, ref) {
  return <span ref={ref} className={cx('gr-counter', className)} {...rest} />;
});
