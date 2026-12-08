import * as React from 'react';
import { cx } from '../../../utils/cx';
import { space, type SpaceStep } from '../Stack/Stack';
import './Box.css';

type Polymorphic = { as?: keyof JSX.IntrinsicElements };

/** Поверхности — семантические токены: page/sunken — фон страницы, card/raised/inset — карточки, статусы — мягкие заливки. */
export type BoxSurface = 'page' | 'sunken' | 'card' | 'raised' | 'inset' | 'selected' | 'accent' | 'success' | 'warning' | 'danger' | 'inverse';
/** Колонка сетки: число — px, auto — по содержимому, fill — остаток. */
export type BoxColumn = number | 'auto' | 'fill';
export type BoxLine = 'subtle' | 'default' | 'strong';
export type BoxSize = number | 'full' | 'auto';

const SURFACE: Record<BoxSurface, string> = {
  page: 'var(--bg-page)',
  sunken: 'var(--bg-sunken)',
  card: 'var(--surface-card)',
  raised: 'var(--surface-raised)',
  inset: 'var(--surface-inset)',
  selected: 'var(--surface-selected)',
  accent: 'var(--status-accent-bg)',
  success: 'var(--status-success-bg)',
  warning: 'var(--status-warning-bg)',
  danger: 'var(--status-danger-bg)',
  inverse: 'var(--action-solid)',
};
const RADIUS = { sm: 'var(--radius-control)', md: 'var(--radius-card)', lg: 'var(--radius-overlay)', full: 'var(--radius-full)' } as const;
const JUSTIFY = { start: 'flex-start', center: 'center', end: 'flex-end', between: 'space-between', around: 'space-around' } as const;
const ALIGN = { start: 'flex-start', center: 'center', end: 'flex-end', stretch: 'stretch', baseline: 'baseline' } as const;

export interface BoxProps extends React.HTMLAttributes<HTMLElement>, Polymorphic {
  /** Без значения — flex, если задано направление, gap или выравнивание; grid — если задана сетка. */
  display?: 'block' | 'flex' | 'grid' | 'inline' | 'inline-flex' | 'none';
  direction?: 'row' | 'column';
  gap?: SpaceStep;
  /** Отдельно по осям: между строками и между столбцами — перекрывают gap. */
  rowGap?: SpaceStep;
  columnGap?: SpaceStep;
  align?: keyof typeof ALIGN;
  justify?: keyof typeof JUSTIFY;
  wrap?: boolean;
  /** Занять свободное место по главной оси родителя. */
  grow?: boolean;
  /** false — не сжиматься (колонки фиксированной ширины в горизонтальной ленте). */
  shrink?: boolean;
  /** Сетка: число равных колонок или ширина каждой — [136, 'auto', 'fill']. */
  columns?: number | BoxColumn[];
  /** Сетка: столько колонок, сколько влезает при этой минимальной ширине, px. */
  minColumnWidth?: number;
  p?: SpaceStep; px?: SpaceStep; py?: SpaceStep; pt?: SpaceStep; pr?: SpaceStep; pb?: SpaceStep; pl?: SpaceStep;
  m?: SpaceStep; mx?: SpaceStep; my?: SpaceStep; mt?: SpaceStep; mr?: SpaceStep; mb?: SpaceStep; ml?: SpaceStep;
  bg?: BoxSurface;
  /** Рамка — alpha-hairline тенью внутрь: не сдвигает раскладку и не срезается прокруткой. danger — красная. */
  border?: BoxLine | 'accent' | 'danger';
  /** Разделители — линия сверху или снизу. */
  borderTop?: BoxLine;
  borderBottom?: BoxLine;
  /** sm — контролы, md — карточки, lg — оверлеи. */
  radius?: keyof typeof RADIUS;
  shadow?: 'xs' | 'sm' | 'md' | 'lg';
  /** Число — px. */
  w?: BoxSize; minW?: number; maxW?: BoxSize;
  h?: BoxSize; minH?: number; maxH?: BoxSize;
  overflow?: 'auto' | 'hidden' | 'visible';
  overflowX?: 'auto' | 'hidden' | 'visible';
  overflowY?: 'auto' | 'hidden' | 'visible';
}

const size = (v: BoxSize | undefined) => (v === undefined ? undefined : v === 'full' ? '100%' : v === 'auto' ? 'auto' : v + 'px');
const sp = (v: SpaceStep | undefined) => (v === undefined ? undefined : space(v));
const line = (v: BoxLine | undefined) => (v ? '1px solid var(--border-' + v + ')' : undefined);

/**
 * Основа раскладки: отступы, поверхность, рамка, радиус, тень и flex/grid — свойствами, только из токенов.
 * Свободного CSS нет намеренно: значение вне шкалы — повод добавить токен, а не обойти систему.
 */
export const Box = React.forwardRef<HTMLElement, BoxProps>(function Box(
  {
    as = 'div', display, direction, gap, rowGap, columnGap, align, justify, wrap, grow, shrink, columns, minColumnWidth,
    p, px, py, pt, pr, pb, pl, m, mx, my, mt, mr, mb, ml,
    bg, border, borderTop, borderBottom, radius, shadow,
    w, minW, maxW, h, minH, maxH, overflow, overflowX, overflowY,
    className, style, ...rest
  },
  ref,
) {
  const grid = columns !== undefined || minColumnWidth !== undefined;
  const flex = direction !== undefined || gap !== undefined || rowGap !== undefined || columnGap !== undefined || align !== undefined || justify !== undefined || wrap;
  const shown = display ?? (grid ? 'grid' : flex ? 'flex' : undefined);
  const template = minColumnWidth !== undefined
    ? 'repeat(auto-fill, minmax(min(' + minColumnWidth + 'px, 100%), 1fr))'
    : Array.isArray(columns) ? columns.map((c) => (c === 'fill' ? 'minmax(0, 1fr)' : c === 'auto' ? 'auto' : c + 'px')).join(' ')
    : columns !== undefined ? 'repeat(' + columns + ', minmax(0, 1fr))' : undefined;
  const shadows = [
    shadow ? 'var(--shadow-' + shadow + ')' : null,
    border ? 'inset 0 0 0 1px var(--border-' + border + ')' : null,
  ].filter(Boolean).join(',');
  return React.createElement(as, {
    ref,
    className: cx('gr-box', className),
    style: {
      display: shown,
      flexDirection: shown === 'flex' || shown === 'inline-flex' ? direction ?? 'row' : undefined,
      rowGap: sp(rowGap ?? gap),
      columnGap: sp(columnGap ?? gap),
      alignItems: align ? ALIGN[align] : undefined,
      justifyContent: justify ? JUSTIFY[justify] : undefined,
      flexWrap: wrap ? 'wrap' : undefined,
      flexGrow: grow ? 1 : undefined,
      flexShrink: shrink === false ? 0 : undefined,
      gridTemplateColumns: template,
      // только длинные свойства (и у gap, overflow): React пишет '' на месте undefined, и пустое длинное
      // стирает свою часть сокращения — gap с rowGap: undefined в браузере пропадал
      paddingTop: sp(pt ?? py ?? p), paddingBottom: sp(pb ?? py ?? p), paddingLeft: sp(pl ?? px ?? p), paddingRight: sp(pr ?? px ?? p),
      marginTop: sp(mt ?? my ?? m), marginBottom: sp(mb ?? my ?? m), marginLeft: sp(ml ?? mx ?? m), marginRight: sp(mr ?? mx ?? m),
      background: bg ? SURFACE[bg] : undefined,
      boxShadow: shadows || undefined,
      borderTop: line(borderTop),
      borderBottom: line(borderBottom),
      borderRadius: radius ? RADIUS[radius] : undefined,
      width: size(w), minWidth: minW === undefined ? undefined : minW + 'px', maxWidth: size(maxW),
      height: size(h), minHeight: minH === undefined ? undefined : minH + 'px', maxHeight: size(maxH),
      overflowX: overflowX ?? overflow, overflowY: overflowY ?? overflow,
      ...style,
    },
    ...rest,
  });
});
