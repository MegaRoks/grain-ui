import * as React from 'react';
import { cx } from '../../../utils/cx';
import './Text.css';

export interface TextProps extends React.HTMLAttributes<HTMLElement> {
  /** Заголовки — h1…h4: размер и насыщенность всё равно задаются свойствами, тег — только смысл. */
  as?: 'span' | 'p' | 'div' | 'h1' | 'h2' | 'h3' | 'h4' | 'li' | 'label' | 'strong' | 'em' | 'time';
  /** muted — второстепенное, subtle — подписи и подсказки; accent/success/warning/danger — статусы. */
  tone?: 'default' | 'strong' | 'muted' | 'subtle' | 'accent' | 'success' | 'warning' | 'danger';
  /** xs — 11px, sm — 12px, md — 13px, lg — 14px, xl — 16px, 2xl — 22px; без size — как у родителя. */
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl';
  weight?: 'regular' | 'medium' | 'semibold';
  mono?: boolean;
  /** Обрезать многоточием после стольких строк. */
  lines?: number;
}

/** Текст с тоном, размером и насыщенностью из токенов — вместо локальных классов «muted small». */
export const Text = React.forwardRef<HTMLElement, TextProps>(function Text(
  { as: Tag = 'span', tone = 'default', size, weight, mono, lines, className, style, ...rest },
  ref,
) {
  return React.createElement(Tag, {
    ref,
    className: cx(
      'gr-text',
      tone !== 'default' && 'gr-text--' + tone,
      size && 'gr-text--' + size,
      weight && 'gr-text--' + weight,
      mono && 'gr-text--mono',
      lines ? 'gr-text--clamp' : null,
      className,
    ),
    style: lines ? { WebkitLineClamp: lines, ...style } : style,
    ...rest,
  });
});
