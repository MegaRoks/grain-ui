import * as React from 'react';
import { cx } from '../../../utils/cx';
import './Link.css';

export interface LinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  /** Открыть в новой вкладке: target и rel ставятся сами — без утечки window.opener. */
  external?: boolean;
  /** inherit — цвет текста вокруг, подчёркивание при наведении: ключи задач, номера ревью внутри заголовков. */
  tone?: 'default' | 'inherit' | 'muted';
  mono?: boolean;
}

/** Ссылка: цвет из токена --link, подчёркивание при наведении, кольцо фокуса. */
export const Link = React.forwardRef<HTMLAnchorElement, LinkProps>(function Link(
  { external, tone = 'default', mono, className, target, rel, ...rest },
  ref,
) {
  return (
    <a
      ref={ref}
      className={cx('gr-link', tone !== 'default' && 'gr-link--' + tone, mono && 'gr-link--mono', className)}
      target={external ? '_blank' : target}
      rel={external ? 'noreferrer' : rel}
      {...rest}
    />
  );
});
