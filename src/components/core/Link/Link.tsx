import * as React from 'react';
import { cx } from '../../../utils/cx';
import './Link.css';

export interface LinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  /** button — действие, которое выглядит ссылкой (открыть карточку из журнала): без href, с onClick. */
  as?: 'a' | 'button';
  /** Открыть в новой вкладке: target и rel ставятся сами — без утечки window.opener. */
  external?: boolean;
  /** inherit — цвет текста вокруг, подчёркивание при наведении: ключи задач, номера ревью внутри заголовков. */
  tone?: 'default' | 'inherit' | 'muted';
  mono?: boolean;
}

/** Ссылка: цвет из токена --link, подчёркивание при наведении, кольцо фокуса. */
export const Link = React.forwardRef<HTMLAnchorElement, LinkProps>(function Link(
  { as = 'a', external, tone = 'default', mono, className, target, rel, ...rest },
  ref,
) {
  const cls = cx('gr-link', as === 'button' && 'gr-link--button', tone !== 'default' && 'gr-link--' + tone, mono && 'gr-link--mono', className);
  if (as === 'button') {
    const { href: _href, ...button } = rest;
    return <button ref={ref as unknown as React.Ref<HTMLButtonElement>} type="button" className={cls} {...(button as React.ButtonHTMLAttributes<HTMLButtonElement>)} />;
  }
  return (
    <a
      ref={ref}
      className={cls}
      target={external ? '_blank' : target}
      rel={external ? 'noreferrer' : rel}
      {...rest}
    />
  );
});
