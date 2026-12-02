import * as React from 'react';
import { cx } from '../../../utils/cx';
import './Text.css';

export interface TextProps extends React.HTMLAttributes<HTMLElement> {
  as?: 'span' | 'p' | 'div';
  /** muted — второстепенное, subtle — подписи и подсказки. */
  tone?: 'default' | 'strong' | 'muted' | 'subtle' | 'danger';
  /** sm — 12px, md — 13px, lg — 14px; без size — как у родителя. */
  size?: 'sm' | 'md' | 'lg';
  mono?: boolean;
}

/** Текст с тоном и размером из токенов — вместо локальных классов «muted small». */
export const Text = React.forwardRef<HTMLElement, TextProps>(function Text(
  { as: Tag = 'span', tone = 'default', size, mono, className, ...rest },
  ref,
) {
  return React.createElement(Tag, {
    ref,
    className: cx('gr-text', tone !== 'default' && 'gr-text--' + tone, size && 'gr-text--' + size, mono && 'gr-text--mono', className),
    ...rest,
  });
});
