import * as React from 'react';
import { cx } from '../../../utils/cx';
import { Icon, type IconSource } from '../Icon';
import './Link.css';

export interface LinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  /** Открыть в новой вкладке: target и rel ставятся сами — без утечки window.opener. */
  external?: boolean;
  /** inherit — цвет текста вокруг, подчёркивание при наведении: ключи задач, номера ревью внутри заголовков. */
  tone?: 'default' | 'inherit' | 'muted';
  mono?: boolean;
  /** Иконка после текста, например «открыть снаружи». */
  icon?: IconSource;
}

/** Ссылка: цвет из токена --link, подчёркивание при наведении, кольцо фокуса. Без href — кнопка, которая выглядит ссылкой. */
export const Link = React.forwardRef<HTMLAnchorElement, LinkProps>(function Link(
  { external, tone = 'default', mono, icon, className, target, rel, href, children, ...rest },
  ref,
) {
  const button = href === undefined;
  const cls = cx('gr-link', button && 'gr-link--button', tone !== 'default' && 'gr-link--' + tone, mono && 'gr-link--mono', icon && 'gr-link--icon', className);
  const content = icon ? (
    <>
      {children}
      <Icon name={icon} size={14} />
    </>
  ) : (
    children
  );
  if (button) {
    return (
      <button ref={ref as unknown as React.Ref<HTMLButtonElement>} type="button" className={cls} {...(rest as React.ButtonHTMLAttributes<HTMLButtonElement>)}>
        {content}
      </button>
    );
  }
  return (
    <a ref={ref} href={href} className={cls} target={external ? '_blank' : target} rel={external ? 'noreferrer' : rel} {...rest}>
      {content}
    </a>
  );
});
