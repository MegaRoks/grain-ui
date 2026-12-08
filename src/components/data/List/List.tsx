import * as React from 'react';
import { cx } from '../../../utils/cx';
import { Box, type BoxProps } from '../../layout/Box';
import { ListItem } from './ListItem';
import './List.css';

export interface ListProps extends Omit<BoxProps, 'as'> {
  /** Нумерованный: порядок важен. */
  ordered?: boolean;
  /** Маркеры у пунктов: итог, вложения. Без них — лента строк. */
  marker?: boolean;
  /** Линия между пунктами. */
  divided?: boolean;
  /** Пункты одной строкой — вместо ListItem в children. */
  items?: React.ReactNode[];
}

/** Список: с маркерами — как в тексте, без — лента строк с раскладкой Box. */
export const List = React.forwardRef<HTMLElement, ListProps>(function List({ ordered, marker, divided, items, className, children, ...rest }, ref) {
  return (
    <Box ref={ref} as={ordered ? 'ol' : 'ul'} className={cx('gr-list', marker && 'gr-list--marker', divided && 'gr-list--divided', className)} {...rest}>
      {items
        ? items.map((item, i) => {
            return <ListItem key={i}>{item}</ListItem>;
          })
        : children}
    </Box>
  );
});
