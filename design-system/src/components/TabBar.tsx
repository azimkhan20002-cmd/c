import type { ReactNode } from 'react';
import { cx } from './cx';

export interface TabBarProps {
  /** TabBarItem elements; three to five. */
  children?: ReactNode;
  /** Add the 34px home-indicator inset below the items, as on Face ID iPhones. */
  safeArea?: boolean;
  /** Accessible name. Defaults to "Tabs". */
  'aria-label'?: string;
  className?: string;
}

/** The iOS tab bar: a translucent strip of three to five top-level destinations at the bottom of the screen. */
export function TabBar({ children, safeArea = false, className, ...aria }: TabBarProps) {
  return (
    <nav
      role="tablist"
      aria-label={aria['aria-label'] ?? 'Tabs'}
      className={cx('cl-tabbar', safeArea && 'cl-tabbar--safe-area', className)}
    >
      {children}
    </nav>
  );
}
