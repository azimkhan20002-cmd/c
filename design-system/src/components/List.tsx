import type { HTMLAttributes, ReactNode } from 'react';
import { cx } from './cx';

export interface ListProps extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
  /** Section header, shown above the rows in uppercase footnote. */
  header?: ReactNode;
  /** Section footer: an explanation under the rows in footnote. */
  footer?: ReactNode;
  /** "insetGrouped" (Settings-style rounded section, the default) or "plain" (edge-to-edge rows). */
  appearance?: 'insetGrouped' | 'plain';
  /** ListRow elements. */
  children?: ReactNode;
}

/**
 * One section of an iOS list: optional header, rows on a rounded card, optional footer.
 * Stack several Lists for a Settings screen; put them on the grouped background.
 */
export function List({ header, footer, appearance = 'insetGrouped', className, children, ...rest }: ListProps) {
  return (
    <section className={cx('cl-list', appearance === 'plain' && 'cl-list--plain', className)} {...rest}>
      {header && <div className="cl-list__header">{header}</div>}
      <div className="cl-list__body" role="list">
        {children}
      </div>
      {footer && <div className="cl-list__footer">{footer}</div>}
    </section>
  );
}
