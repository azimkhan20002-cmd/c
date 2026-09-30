import type { ReactNode } from 'react';
import { Icon } from './Icon';
import { cx } from './cx';

export interface GlobalNavItem {
  label: string;
  href?: string;
}

export interface GlobalNavProps {
  /** Your brand mark or wordmark, at the far left. Defaults to the text "Clawd". */
  brand?: ReactNode;
  /** Top-level sections, as labels or {label, href}. */
  items: Array<string | GlobalNavItem>;
  /** Show the search and bag glyphs at the right. Defaults to true. */
  showActions?: boolean;
  /** Force a light or dark bar regardless of the page theme. */
  appearance?: 'light' | 'dark';
  className?: string;
}

/** apple.com's global navigation: a 44px translucent bar of 12px links between a brand mark and search/bag. */
export function GlobalNav({ brand = 'Clawd', items, showActions = true, appearance, className }: GlobalNavProps) {
  return (
    <nav className={cx('cl-globalnav', className)} data-theme={appearance} aria-label="Global">
      <div className="cl-globalnav__inner">
        <a className="cl-globalnav__brand" href="#">
          {brand}
        </a>
        {items.map((item) => {
          const { label, href = '#' } = typeof item === 'string' ? { label: item } : item;
          return (
            <a key={label} className="cl-globalnav__item" href={href}>
              {label}
            </a>
          );
        })}
        {showActions && (
          <>
            <button type="button" className="cl-globalnav__icon" aria-label="Search">
              <Icon name="magnifyingglass" size={15} weight={2} />
            </button>
            <button type="button" className="cl-globalnav__icon" aria-label="Bag">
              <Icon name="bag" size={15} weight={1.8} />
            </button>
          </>
        )}
      </div>
    </nav>
  );
}
