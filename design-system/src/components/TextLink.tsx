import type { AnchorHTMLAttributes, ReactNode } from 'react';
import { Icon } from './Icon';
import { cx } from './cx';

export interface TextLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  /** "web" is apple.com's link blue (#0066cc); "native" is the iOS link colour. */
  tone?: 'web' | 'native';
  /** Append apple.com's small chevron, as in "Learn more >". Defaults to false. */
  chevron?: boolean;
  /** The link destination. */
  href?: string;
  /** Where to open the link, e.g. "_blank". */
  target?: string;
  onClick?: AnchorHTMLAttributes<HTMLAnchorElement>['onClick'];
  children?: ReactNode;
}

/** An inline text link, including apple.com's "Learn more >" call to action. */
export function TextLink({ tone = 'web', chevron = false, className, children, ...rest }: TextLinkProps) {
  return (
    <a className={cx('cl-link', tone === 'native' && 'cl-link--native', className)} {...rest}>
      {children}
      {chevron && <Icon name="chevron.right" size={14} weight={2.6} style={{ marginTop: 1 }} />}
    </a>
  );
}
