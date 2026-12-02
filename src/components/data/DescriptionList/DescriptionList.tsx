import * as React from 'react';
import { cx } from '../../../utils/cx';
import './DescriptionList.css';

export interface DescriptionItem {
  term: React.ReactNode;
  value: React.ReactNode;
}

export interface DescriptionListProps extends React.HTMLAttributes<HTMLDListElement> {
  /** Пары «название — значение»; null и false пропускаются — удобно для условных строк. */
  items: Array<DescriptionItem | null | false | undefined>;
  /** Ширина колонки названий. */
  termWidth?: number | string;
}

/** Факты об объекте в две колонки: название слева, значение справа. */
export const DescriptionList = React.forwardRef<HTMLDListElement, DescriptionListProps>(function DescriptionList(
  { items, termWidth = 140, className, style, ...rest },
  ref,
) {
  const width = typeof termWidth === 'number' ? termWidth + 'px' : termWidth;
  return (
    <dl ref={ref} className={cx('gr-dlist', className)} style={{ gridTemplateColumns: `${width} 1fr`, ...style }} {...rest}>
      {items
        .filter((it): it is DescriptionItem => Boolean(it))
        .map((it, i) => (
          <React.Fragment key={i}>
            <dt className="gr-dlist__term">{it.term}</dt>
            <dd className="gr-dlist__value">{it.value}</dd>
          </React.Fragment>
        ))}
    </dl>
  );
});
