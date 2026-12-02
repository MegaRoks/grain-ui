import * as React from 'react';
import { cx } from '../../../utils/cx';
import './Accordion.css';

export interface AccordionProps extends React.HTMLAttributes<HTMLDivElement> {}

/** Группа раскрывающихся блоков: одна рамка, строки через разделитель. Вкладывается в AccordionItem. */
export const Accordion = React.forwardRef<HTMLDivElement, AccordionProps>(function Accordion({ className, ...rest }, ref) {
  return <div ref={ref} className={cx('gr-accordion', className)} {...rest} />;
});

export interface AccordionItemProps extends Omit<React.DetailsHTMLAttributes<HTMLDetailsElement>, 'title' | 'onToggle' | 'open'> {
  title: React.ReactNode;
  /** Справа от заголовка: бейджи, время, счётчик. */
  meta?: React.ReactNode;
  /** Открыт при первом рендере; дальше открытие — за пользователем. */
  defaultOpen?: boolean;
  /** Открытие и закрытие — например, чтобы загрузить содержимое лениво. */
  onOpenChange?: (open: boolean) => void;
  /** inline — без рамки и подложки: «Подробнее» внутри текста. */
  variant?: 'default' | 'inline';
}

/** Раскрывающийся блок на <details>: клавиатура, поиск по странице и доступность — от браузера. */
export const AccordionItem = React.forwardRef<HTMLDetailsElement, AccordionItemProps>(function AccordionItem(
  { title, meta, defaultOpen, onOpenChange, variant = 'default', className, children, ...rest },
  ref,
) {
  return (
    <details
      ref={ref}
      className={cx('gr-accordion__item', variant !== 'default' && 'gr-accordion__item--' + variant, className)}
      open={defaultOpen}
      onToggle={(e) => onOpenChange?.(e.currentTarget.open)}
      {...rest}
    >
      <summary className="gr-accordion__summary">
        <span className="gr-accordion__title">{title}</span>
        {meta ? <span className="gr-accordion__meta">{meta}</span> : null}
      </summary>
      <div className="gr-accordion__body">{children}</div>
    </details>
  );
});
