import type { CSSProperties, ReactElement } from 'react';
import { cx } from './cx';

/** Every glyph name the kit draws. Names follow SF Symbols naming, but the drawings are the kit's own. */
export type IconName =
  | 'chevron.right'
  | 'chevron.left'
  | 'chevron.down'
  | 'checkmark'
  | 'plus'
  | 'xmark'
  | 'xmark.circle.fill'
  | 'magnifyingglass'
  | 'house.fill'
  | 'square.grid.2x2.fill'
  | 'person.crop.circle'
  | 'heart.fill'
  | 'star.fill'
  | 'bell.fill'
  | 'bolt.fill'
  | 'moon.fill'
  | 'wifi'
  | 'gearshape.fill'
  | 'play.fill'
  | 'music.note'
  | 'bag'
  | 'battery.100'
  | 'cellularbars';

const glyphs: Record<IconName, ReactElement> = {
  'chevron.right': <path d="M9 4.5 16.5 12 9 19.5" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />,
  'chevron.left': <path d="M15 4.5 7.5 12l7.5 7.5" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />,
  'chevron.down': <path d="M4.5 9 12 16.5 19.5 9" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />,
  checkmark: <path d="M4.5 12.5 9.5 17.5 19.5 6.5" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />,
  plus: <path d="M12 4.5v15M4.5 12h15" fill="none" stroke="currentColor" strokeLinecap="round" />,
  xmark: <path d="M6 6l12 12M18 6 6 18" fill="none" stroke="currentColor" strokeLinecap="round" />,
  'xmark.circle.fill': (
    <>
      <circle cx="12" cy="12" r="10" fill="currentColor" />
      <path d="M8.5 8.5l7 7M15.5 8.5l-7 7" fill="none" stroke="var(--system-background)" strokeWidth="2" strokeLinecap="round" />
    </>
  ),
  magnifyingglass: (
    <>
      <circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="currentColor" />
      <path d="M15.5 15.5 20.5 20.5" fill="none" stroke="currentColor" strokeLinecap="round" />
    </>
  ),
  'house.fill': <path d="M2.5 11.3 12 3.2l9.5 8.1-1.3 1.5-1.2-1V20a1 1 0 0 1-1 1h-4.5v-6h-3v6H6a1 1 0 0 1-1-1v-8.2l-1.2 1z" fill="currentColor" />,
  'square.grid.2x2.fill': (
    <>
      <rect x="3" y="3" width="8" height="8" rx="2.2" fill="currentColor" />
      <rect x="13" y="3" width="8" height="8" rx="2.2" fill="currentColor" />
      <rect x="3" y="13" width="8" height="8" rx="2.2" fill="currentColor" />
      <rect x="13" y="13" width="8" height="8" rx="2.2" fill="currentColor" />
    </>
  ),
  'person.crop.circle': (
    <>
      <circle cx="12" cy="12" r="9.5" fill="none" stroke="currentColor" />
      <circle cx="12" cy="10" r="3.2" fill="none" stroke="currentColor" />
      <path d="M6.3 18.6c1.3-2.1 3.3-3.3 5.7-3.3s4.4 1.2 5.7 3.3" fill="none" stroke="currentColor" />
    </>
  ),
  'heart.fill': <path d="M12 20.6S3.5 15.7 3.5 9.6A4.6 4.6 0 0 1 12 7.2a4.6 4.6 0 0 1 8.5 2.4c0 6.1-8.5 11-8.5 11z" fill="currentColor" />,
  'star.fill': <path d="m12 3 2.7 5.9 6.4.7-4.8 4.3 1.4 6.3L12 17l-5.7 3.2 1.4-6.3-4.8-4.3 6.4-.7z" fill="currentColor" />,
  'bell.fill': (
    <path d="M12 2.8a5.7 5.7 0 0 0-5.7 5.7v3.9L4.6 15.3v1.6h14.8v-1.6l-1.7-2.9V8.5A5.7 5.7 0 0 0 12 2.8zM9.6 18.4a2.4 2.4 0 0 0 4.8 0z" fill="currentColor" />
  ),
  'bolt.fill': <path d="M13.5 2 4.5 13.5h6.5L10 22l9.5-12H13z" fill="currentColor" />,
  'moon.fill': <path d="M20.2 14.6A8.7 8.7 0 0 1 9.4 3.8a8.7 8.7 0 1 0 10.8 10.8z" fill="currentColor" />,
  wifi: (
    <>
      <path d="M3.5 9.6a12 12 0 0 1 17 0M6.4 12.7a7.9 7.9 0 0 1 11.2 0M9.3 15.8a3.8 3.8 0 0 1 5.4 0" fill="none" stroke="currentColor" strokeLinecap="round" />
      <circle cx="12" cy="18.7" r="1.4" fill="currentColor" />
    </>
  ),
  'gearshape.fill': <path d="M9.88 4.08 L10.36 1.63 L13.64 1.63 L14.12 4.08 A8.2 8.2 0 0 1 16.10 4.90 L16.10 4.90 L18.17 3.51 L20.49 5.83 L19.10 7.90 A8.2 8.2 0 0 1 19.92 9.88 L19.92 9.88 L22.37 10.36 L22.37 13.64 L19.92 14.12 A8.2 8.2 0 0 1 19.10 16.10 L19.10 16.10 L20.49 18.17 L18.17 20.49 L16.10 19.10 A8.2 8.2 0 0 1 14.12 19.92 L14.12 19.92 L13.64 22.37 L10.36 22.37 L9.88 19.92 A8.2 8.2 0 0 1 7.90 19.10 L7.90 19.10 L5.83 20.49 L3.51 18.17 L4.90 16.10 A8.2 8.2 0 0 1 4.08 14.12 L4.08 14.12 L1.63 13.64 L1.63 10.36 L4.08 9.88 A8.2 8.2 0 0 1 4.90 7.90 L4.90 7.90 L3.51 5.83 L5.83 3.51 L7.90 4.90 A8.2 8.2 0 0 1 9.88 4.08Z M12 8.4a3.6 3.6 0 1 0 0 7.2a3.6 3.6 0 1 0 0-7.2z" fill="currentColor" fillRule="evenodd" />,
  'play.fill': <path d="M7 4.2v15.6a.8.8 0 0 0 1.2.7l12.6-7.8a.8.8 0 0 0 0-1.4L8.2 3.5A.8.8 0 0 0 7 4.2z" fill="currentColor" />,
  'music.note': (
    <>
      <path d="M9.5 17.5V6l10-2.2v11.4" fill="none" stroke="currentColor" strokeLinejoin="round" />
      <circle cx="7" cy="17.5" r="2.5" fill="currentColor" />
      <circle cx="17" cy="15.2" r="2.5" fill="currentColor" />
    </>
  ),
  bag: (
    <>
      <path d="M5 8.2h14l-1 12.3H6z" fill="none" stroke="currentColor" strokeLinejoin="round" />
      <path d="M9 8.2V6.8a3 3 0 0 1 6 0v1.4" fill="none" stroke="currentColor" />
    </>
  ),
  'battery.100': (
    <>
      <rect x="1.5" y="7" width="19" height="10" rx="3" fill="none" stroke="currentColor" strokeOpacity="0.4" strokeWidth="1.2" />
      <rect x="3.2" y="8.7" width="15.6" height="6.6" rx="1.6" fill="currentColor" />
      <path d="M22 10.5v3a1.6 1.6 0 0 0 0-3z" fill="currentColor" fillOpacity="0.4" />
    </>
  ),
  'cellularbars': (
    <>
      <rect x="2.5" y="14" width="3.2" height="5" rx="1" fill="currentColor" />
      <rect x="7.6" y="11" width="3.2" height="8" rx="1" fill="currentColor" />
      <rect x="12.7" y="8" width="3.2" height="11" rx="1" fill="currentColor" />
      <rect x="17.8" y="5" width="3.2" height="14" rx="1" fill="currentColor" />
    </>
  ),
};


/** The list of available glyph names, for pickers and docs. */
export const iconNames = Object.keys(glyphs) as IconName[];

export interface IconProps {
  /** Which glyph to draw. */
  name: IconName;
  /** Width and height in px. Defaults to 22, the size of a glyph next to 17px body text. */
  size?: number;
  /** Stroke width for outline glyphs, in 24-unit viewBox units. Defaults to 2 (regular); 2.6 reads as semibold. */
  weight?: number;
  /** Any CSS colour, or a colour token name such as "system-blue". Defaults to currentColor. */
  color?: string;
  /** Accessible label. Without it the icon is decorative (aria-hidden). */
  title?: string;
  className?: string;
  style?: CSSProperties;
}

/** A single-colour glyph from the kit's SF Symbols-style icon set. */
export function Icon({ name, size = 22, weight = 2, color, title, className, style }: IconProps) {
  const resolved = color && /^[a-z]+(-[a-z0-9]+)*$/.test(color) && color !== 'currentcolor' ? `var(--${color})` : color;
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      strokeWidth={weight}
      className={cx('cl-icon', className)}
      style={{ color: resolved, ...style }}
      role={title ? 'img' : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      {glyphs[name]}
    </svg>
  );
}
