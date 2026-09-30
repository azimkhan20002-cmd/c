import type { ReactNode } from 'react';
import { Icon } from './Icon';
import { cx } from './cx';

export interface ScreenProps {
  /** A NavigationBar, pinned to the top. */
  navigationBar?: ReactNode;
  /** A TabBar, pinned to the bottom. */
  tabBar?: ReactNode;
  /** "plain" (systemBackground) or "grouped" (the Settings gray, with 16px side margins for Lists). */
  background?: 'plain' | 'grouped';
  /** Draw a 393×852 iPhone-sized frame with a status bar and home indicator. Defaults to false (fills its parent). */
  framed?: boolean;
  /** Status-bar time when framed. Defaults to "9:41". */
  time?: string;
  /** The scrolling content. */
  children?: ReactNode;
  className?: string;
}

/** An iOS screen: navigation bar, scrolling content and tab bar, optionally inside an iPhone-sized frame. */
export function Screen({
  navigationBar,
  tabBar,
  background = 'plain',
  framed = false,
  time = '9:41',
  children,
  className,
}: ScreenProps) {
  return (
    <div
      className={cx('cl-screen', background === 'grouped' && 'cl-screen--grouped', framed && 'cl-screen--framed', className)}
    >
      {framed && (
        <div className="cl-statusbar">
          <span>{time}</span>
          <span className="cl-statusbar__glyphs">
            <Icon name="cellularbars" size={18} />
            <Icon name="wifi" size={18} weight={2.4} />
            <Icon name="battery.100" size={26} />
          </span>
        </div>
      )}
      {navigationBar}
      <div className="cl-screen__content">{children}</div>
      {tabBar}
      {framed && <div className="cl-home-indicator" aria-hidden />}
    </div>
  );
}
