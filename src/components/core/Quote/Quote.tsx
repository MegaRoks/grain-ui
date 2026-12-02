import * as React from 'react';
import { cx } from '../../../utils/cx';
import './Quote.css';

export interface QuoteProps extends React.BlockquoteHTMLAttributes<HTMLQuoteElement> {
  /** Кто сказал — жирным перед текстом. */
  author?: React.ReactNode;
  /** accent — полоса акцентным цветом: «моё», выделенное; neutral — чужое, контекст. */
  tone?: 'neutral' | 'accent';
}

/** Цитата с полосой слева: замечание, реплика из треда, текст, на который отвечают. */
export const Quote = React.forwardRef<HTMLQuoteElement, QuoteProps>(function Quote(
  { author, tone = 'neutral', className, children, ...rest },
  ref,
) {
  return (
    <blockquote ref={ref} className={cx('gr-quote', tone !== 'neutral' && 'gr-quote--' + tone, className)} {...rest}>
      {author ? <span className="gr-quote__author">{author}</span> : null}
      {children}
    </blockquote>
  );
});
