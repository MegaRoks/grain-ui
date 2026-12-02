import * as React from 'react';
import { cx } from '../../../utils/cx';
import { Icon, type IconSource } from '../../core/Icon';
import './Callout.css';

export interface CalloutProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'title'> {
  tone?: 'neutral' | 'accent' | 'success' | 'warning' | 'danger';
  title?: React.ReactNode;
  /** Иконка слева; без неё — только текст. */
  icon?: IconSource;
  /** Кнопка справа, обычно sm Button. */
  action?: React.ReactNode;
}

/** Сообщение в потоке страницы, а не всплывающее: заметка, предупреждение, итог. Остаётся, пока причина не ушла. */
export const Callout = React.forwardRef<HTMLDivElement, CalloutProps>(function Callout(
  { tone = 'neutral', title, icon, action, className, children, ...rest },
  ref,
) {
  return (
    <div ref={ref} className={cx('gr-callout', tone !== 'neutral' && 'gr-callout--' + tone, className)} {...rest}>
      {icon ? <Icon name={icon} size={16} className="gr-callout__icon" /> : null}
      <div className="gr-callout__body">
        {title ? <div className="gr-callout__title">{title}</div> : null}
        {children}
      </div>
      {action ? <div className="gr-callout__action">{action}</div> : null}
    </div>
  );
});
