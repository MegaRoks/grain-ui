import * as React from 'react';
import { cx } from '../../../utils/cx';
import { Box, type BoxProps } from '../../layout/Box';

export type ListItemProps = Omit<BoxProps, 'as'>;

/** Пункт List: свойства раскладки — как у Box. */
export const ListItem = React.forwardRef<HTMLElement, ListItemProps>(function ListItem({ className, ...rest }, ref) {
  return <Box ref={ref} as="li" className={cx('gr-list__item', className)} {...rest} />;
});
