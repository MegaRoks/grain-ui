import * as React from 'react';
import { cx } from '../../../utils/cx';

export interface CardProps extends React.HTMLAttributes<HTMLElement> {
  /** button — кликабельная плитка (доска, список); a — ссылка-карточка: с href. */
  as?: 'div' | 'button' | 'a' | 'li' | 'section' | 'article';
  href?: string;
  type?: 'button' | 'submit';
  disabled?: boolean;
  /** flat — только hairline, default — shadow-sm, raised — shadow-md, inset — вдавленная поверхность: панель действий внутри другой карточки. */
  variant?: 'default' | 'flat' | 'raised' | 'inset';
  /** Hover-подъём и press-scale 0.995 — только для карточек-ссылок. */
  interactive?: boolean;
  /** Линия под шапкой. */
  divided?: boolean;
  /** Цветная рамка поверх тени: accent — идёт работа, выбрано; danger — ошибка. */
  highlight?: 'accent' | 'danger';
}

/** Поверхность контента: белая заливка, радиус 10px, alpha-hairline + мягкая тень. */
export const Card = React.forwardRef<HTMLElement, CardProps>(function Card(
  { as = 'div', variant = 'default', interactive, divided, highlight, className, type, ...rest },
  ref,
) {
  return React.createElement(as, {
    ref,
    type: as === 'button' ? (type ?? 'button') : type,
    className: cx('gr-card', variant !== 'default' && 'gr-card--' + variant, interactive && 'gr-card--interactive', divided && 'gr-card--divided', highlight && 'gr-card--hl-' + highlight, className),
    ...rest,
  });
});

export interface CardHeaderProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'title'> {
  title?: React.ReactNode;
  subtitle?: React.ReactNode;
  /** Контролы справа, обычно IconButton. */
  actions?: React.ReactNode;
}

export function CardHeader({ title, subtitle, actions, children, className, ...rest }: CardHeaderProps) {
  return (
    <div className={cx('gr-card__header', className)} {...rest}>
      <div className="gr-card__heading">
        {title ? <h3 className="gr-card__title">{title}</h3> : null}
        {subtitle ? <p className="gr-card__sub">{subtitle}</p> : null}
        {children}
      </div>
      {actions ? <div className="gr-card__actions">{actions}</div> : null}
    </div>
  );
}

export function CardBody({ className, ...rest }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cx('gr-card__body', className)} {...rest} />;
}

export function CardFooter({ className, ...rest }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cx('gr-card__footer', className)} {...rest} />;
}
