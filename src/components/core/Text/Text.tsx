import * as React from 'react';
import { cx } from '../../../utils/cx';
import './Text.css';

export interface TextProps extends React.HTMLAttributes<HTMLElement> {
  /** Заголовки — h1…h4: размер и насыщенность всё равно задаются свойствами, тег — только смысл. */
  as?: 'span' | 'p' | 'div' | 'h1' | 'h2' | 'h3' | 'h4' | 'li' | 'label' | 'strong' | 'em' | 'time';
  /** muted — второстепенное, subtle — подписи и подсказки; accent/success/warning/danger — статусы. */
  tone?: 'default' | 'strong' | 'muted' | 'subtle' | 'accent' | 'success' | 'warning' | 'danger' | 'inverse';
  /** xs — 11px, sm — 12px, md — 13px, lg — 14px, xl — 16px, 2xl — 22px; без size — как у родителя. */
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl';
  weight?: 'regular' | 'medium' | 'semibold';
  mono?: boolean;
  /** Обрезать многоточием после стольких строк. */
  lines?: number;
  /** Цифры одной ширины: счётчики, время, суммы не прыгают. */
  tabular?: boolean;
  /** Капитель: заголовки колонок и групп. */
  caps?: boolean;
  /** Сохранить переносы строк и отступы из текста (white-space: pre-wrap). */
  preserveLines?: boolean;
  /** Не переносить: одна строка. */
  nowrap?: boolean;
  /** Рвать длинные слова без пробелов (пути, ключи, URL), чтобы не распирали колонку. */
  breakAnywhere?: boolean;
}

/** Текст с тоном, размером и насыщенностью из токенов — вместо локальных классов «muted small». */
export const Text = React.forwardRef<HTMLElement, TextProps>(function Text(
  { as: Tag = 'span', tone = 'default', size, weight, mono, lines, tabular, caps, preserveLines, nowrap, breakAnywhere, className, style, ...rest },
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
      tabular && 'gr-text--tabular',
      caps && 'gr-text--caps',
      preserveLines && 'gr-text--lines',
      nowrap && 'gr-text--nowrap',
      breakAnywhere && 'gr-text--break',
      className,
    ),
    style: lines ? { WebkitLineClamp: lines, ...style } : style,
    ...rest,
  });
});
