import type { ElementType, HTMLAttributes, ReactNode } from 'react';
import { cx } from './cx';

/** Every type style in the kit: iOS Dynamic Type (default size), macOS, and apple.com. */
export type TextVariant =
  | 'large-title'
  | 'title-1'
  | 'title-2'
  | 'title-3'
  | 'headline'
  | 'body'
  | 'callout'
  | 'subheadline'
  | 'footnote'
  | 'caption-1'
  | 'caption-2'
  | 'tab-label'
  | 'mac-large-title'
  | 'mac-title-1'
  | 'mac-title-2'
  | 'mac-title-3'
  | 'mac-headline'
  | 'mac-body'
  | 'mac-callout'
  | 'mac-subheadline'
  | 'mac-footnote'
  | 'mac-caption'
  | 'web-hero'
  | 'web-headline'
  | 'web-tile-headline'
  | 'web-subhead'
  | 'web-intro'
  | 'web-body'
  | 'web-caption';

/** Text colour tokens that pass as text on their intended grounds. */
export type TextColor =
  | 'label'
  | 'secondary-label'
  | 'tertiary-label'
  | 'link'
  | 'web-ink'
  | 'web-ink-secondary'
  | 'web-link'
  | 'system-blue'
  | 'system-red'
  | 'system-green'
  | 'system-orange';

const defaultElement: Partial<Record<TextVariant, ElementType>> = {
  'large-title': 'h1',
  'title-1': 'h1',
  'title-2': 'h2',
  'title-3': 'h3',
  headline: 'h4',
  'web-hero': 'h1',
  'web-headline': 'h2',
  'web-tile-headline': 'h3',
};

export interface TextProps extends HTMLAttributes<HTMLElement> {
  /** The type style. Defaults to "body". */
  variant?: TextVariant;
  /** A colour token. Defaults to inheriting the surrounding colour. */
  color?: TextColor;
  /** Override the weight, e.g. 700 for the bold large title. */
  weight?: 400 | 500 | 600 | 700 | 800;
  /** Text alignment. */
  align?: 'start' | 'center' | 'end';
  /** The element to render. Headline-sized variants default to h1–h4, everything else to p. */
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'p' | 'span' | 'div' | 'label' | 'li';
  children?: ReactNode;
}

/** Text set in one of Apple's type styles, coloured with a label token. */
export function Text({ variant = 'body', color, weight, align, as, className, style, children, ...rest }: TextProps) {
  const Element: ElementType = as ?? defaultElement[variant] ?? 'p';
  return (
    <Element
      className={cx('cl-text', `cl-type-${variant}`, className)}
      style={{
        color: color ? `var(--${color})` : undefined,
        fontWeight: weight,
        textAlign: align,
        ...style,
      }}
      {...rest}
    >
      {children}
    </Element>
  );
}
