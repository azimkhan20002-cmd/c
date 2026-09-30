import type { ReactNode } from 'react';
import { Button } from './Button';
import { cx } from './cx';

export interface ProductTileAction {
  label: string;
  href?: string;
  onClick?: () => void;
}

export interface ProductTileProps {
  /** Small line above the title, e.g. a product family. */
  eyebrow?: ReactNode;
  /** The headline: the product name. */
  title: ReactNode;
  /** One line under the title. */
  subtitle?: ReactNode;
  /** The filled blue pill ("Learn more"). */
  primaryAction?: ProductTileAction;
  /** The outlined pill ("Buy"). */
  secondaryAction?: ProductTileAction;
  /** "hero" (56px headline, full-width section) or "compact" (40px, a half-width grid tile). */
  size?: 'hero' | 'compact';
  /** "alt" is the #f5f5f7 gray ground, "surface" the white one. Dark theme flips both. */
  ground?: 'alt' | 'surface';
  /** Force light or dark regardless of the page theme, as apple.com does for black product tiles. */
  appearance?: 'light' | 'dark';
  /** Round the corners (apple.com store cards). */
  rounded?: boolean;
  /** Product imagery under the text. */
  media?: ReactNode;
  className?: string;
}

/** An apple.com product tile: centred headline, subhead, two pill calls to action, and product imagery below. */
export function ProductTile({
  eyebrow,
  title,
  subtitle,
  primaryAction,
  secondaryAction,
  size = 'hero',
  ground = 'alt',
  appearance,
  rounded = false,
  media,
  className,
}: ProductTileProps) {
  const pillSize = size === 'hero' ? 'large' : 'medium';
  return (
    <section
      data-theme={appearance}
      className={cx(
        'cl-tile',
        size === 'compact' && 'cl-tile--compact',
        ground === 'surface' && 'cl-tile--surface',
        rounded && 'cl-tile--rounded',
        className,
      )}
    >
      {eyebrow && <p className="cl-tile__eyebrow">{eyebrow}</p>}
      <h2 className="cl-tile__title">{title}</h2>
      {subtitle && <p className="cl-tile__subtitle">{subtitle}</p>}
      {(primaryAction || secondaryAction) && (
        <div className="cl-tile__actions">
          {primaryAction && (
            <Button variant="web" size={pillSize} onClick={primaryAction.onClick}>
              {primaryAction.label}
            </Button>
          )}
          {secondaryAction && (
            <Button variant="web-outline" size={pillSize} onClick={secondaryAction.onClick}>
              {secondaryAction.label}
            </Button>
          )}
        </div>
      )}
      {media && <div className="cl-tile__media">{media}</div>}
    </section>
  );
}
