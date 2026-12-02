import * as React from 'react';
import { cx } from '../../../utils/cx';
import { Icon, type IconSource } from '../../core/Icon';
import './EmptyState.css';

export interface EmptyStateProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'title'> {
  title: React.ReactNode;
  description?: React.ReactNode;
  icon?: IconSource;
  /** Что сделать, чтобы здесь что-то появилось. */
  action?: React.ReactNode;
}

/** Пустой список или раздел: что здесь будет и как туда попасть. */
export const EmptyState = React.forwardRef<HTMLDivElement, EmptyStateProps>(function EmptyState(
  { title, description, icon, action, className, ...rest },
  ref,
) {
  return (
    <div ref={ref} className={cx('gr-empty', className)} {...rest}>
      {icon ? <Icon name={icon} size={20} className="gr-empty__icon" /> : null}
      <p className="gr-empty__title">{title}</p>
      {description ? <p className="gr-empty__desc">{description}</p> : null}
      {action ? <div className="gr-empty__action">{action}</div> : null}
    </div>
  );
});
