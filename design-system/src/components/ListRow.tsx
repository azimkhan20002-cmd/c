import type { ReactNode } from 'react';
import { Icon, type IconName } from './Icon';
import { cx } from './cx';

export interface ListRowProps {
  /** The row's main text. */
  title: ReactNode;
  /** A second line in secondary-label. */
  subtitle?: ReactNode;
  /** Trailing value in secondary-label, e.g. the current Wi-Fi network. */
  value?: ReactNode;
  /** A leading glyph shown white on a 29px rounded colour square, as in Settings. */
  icon?: IconName;
  /** The icon square's colour token. Defaults to "system-gray". */
  iconColor?: string;
  /**
   * Trailing accessory: "chevron" (drills in), "checkmark" (the selected option), "none",
   * or any node, typically a Toggle.
   */
  accessory?: 'chevron' | 'checkmark' | 'none' | ReactNode;
  /** "tint" colours the title blue (an action row); "destructive" red. */
  tone?: 'default' | 'tint' | 'destructive';
  /** Centre the title, as for a lone action like "Sign Out". */
  centered?: boolean;
  /** Makes the row a button. */
  onClick?: () => void;
  /** Makes the row a link. */
  href?: string;
  className?: string;
}

/** One row of an iOS list: icon, title and subtitle, trailing value, and an accessory. Place inside List. */
export function ListRow({
  title,
  subtitle,
  value,
  icon,
  iconColor = 'system-gray',
  accessory = 'none',
  tone = 'default',
  centered = false,
  onClick,
  href,
  className,
}: ListRowProps) {
  const interactive = Boolean(onClick || href);
  const classes = cx(
    'cl-row',
    icon && 'cl-row--has-icon',
    interactive && 'cl-row--interactive',
    tone !== 'default' && `cl-row--${tone}`,
    centered && 'cl-row--centered',
    className,
  );
  const body = (
    <>
      {icon && (
        <span className="cl-row__icon" style={{ ['--cl-icon-bg' as string]: `var(--${iconColor})` }}>
          <Icon name={icon} size={19} weight={2.2} />
        </span>
      )}
      <span className="cl-row__content">
        <span className="cl-row__title">{title}</span>
        {subtitle && <span className="cl-row__subtitle">{subtitle}</span>}
      </span>
      {value !== undefined && <span className="cl-row__value">{value}</span>}
      {accessory === 'chevron' && (
        <span className="cl-row__accessory">
          <Icon name="chevron.right" size={16} weight={2.8} />
        </span>
      )}
      {accessory === 'checkmark' && (
        <span className="cl-row__accessory cl-row__accessory--checkmark">
          <Icon name="checkmark" size={18} weight={2.8} />
        </span>
      )}
      {accessory !== 'chevron' && accessory !== 'checkmark' && accessory !== 'none' && (
        <span className="cl-row__accessory">{accessory}</span>
      )}
    </>
  );
  if (href) {
    return (
      <a role="listitem" className={classes} href={href}>
        {body}
      </a>
    );
  }
  if (onClick) {
    return (
      <button role="listitem" type="button" className={classes} onClick={onClick}>
        {body}
      </button>
    );
  }
  return (
    <div role="listitem" className={classes}>
      {body}
    </div>
  );
}
