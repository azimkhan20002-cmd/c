import type { ReactNode } from 'react';
import { Icon, type IconName } from './Icon';
import { cx } from './cx';

export interface NavigationBarAction {
  /** Text label. Give either a label or an icon. */
  label?: string;
  /** A glyph instead of text. */
  icon?: IconName;
  /** Accessible name for an icon-only action. */
  'aria-label'?: string;
  /** Semibold, for the confirming action ("Done", "Save"). */
  prominent?: boolean;
  onClick?: () => void;
}

export interface NavigationBarProps {
  /** The screen title. */
  title: ReactNode;
  /** Show the title as a 34pt bold large title under the bar (iOS top-level screens). */
  largeTitle?: boolean;
  /** Label of the back button, usually the previous screen's title. Omit for no back button. */
  backLabel?: string;
  onBack?: () => void;
  /** Leading content replacing the back button, e.g. a "Cancel" action. */
  leading?: NavigationBarAction;
  /** Trailing bar buttons, right-aligned in order. */
  actions?: NavigationBarAction[];
  /**
   * Transparent with no hairline, as at the top of a scroll view. Defaults to true with a large title,
   * false otherwise (translucent material with a hairline).
   */
  transparent?: boolean;
  /** Content under the large title, typically a SearchField. */
  children?: ReactNode;
  className?: string;
}

function BarButton({ action }: { action: NavigationBarAction }) {
  return (
    <button
      type="button"
      className={cx('cl-navbar__action', action.prominent && 'cl-navbar__action--prominent')}
      aria-label={action['aria-label']}
      onClick={action.onClick}
    >
      {action.icon ? <Icon name={action.icon} size={22} weight={2.2} /> : action.label}
    </button>
  );
}

/** The iOS navigation bar: back button, centred title or large title, trailing bar buttons. */
export function NavigationBar({
  title,
  largeTitle = false,
  backLabel,
  onBack,
  leading,
  actions = [],
  transparent,
  children,
  className,
}: NavigationBarProps) {
  const isTransparent = transparent ?? largeTitle;
  return (
    <header className={cx('cl-navbar', isTransparent && 'cl-navbar--transparent', className)}>
      <div className="cl-navbar__bar">
        <div className="cl-navbar__leading">
          {leading ? (
            <BarButton action={leading} />
          ) : (
            backLabel !== undefined && (
              <button type="button" className="cl-navbar__back" onClick={onBack}>
                <Icon name="chevron.left" size={24} weight={2.8} />
                {backLabel}
              </button>
            )
          )}
        </div>
        <div className="cl-navbar__title" aria-hidden={largeTitle || undefined}>
          {largeTitle ? null : title}
        </div>
        <div className="cl-navbar__trailing">
          {actions.map((action, i) => (
            <BarButton key={action.label ?? action.icon ?? i} action={action} />
          ))}
        </div>
      </div>
      {largeTitle && <h1 className="cl-navbar__large-title">{title}</h1>}
      {children && <div className="cl-navbar__accessory">{children}</div>}
    </header>
  );
}
