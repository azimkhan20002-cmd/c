import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { Icon, type IconName } from './Icon';
import { cx } from './cx';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /**
   * The iOS 15+ button style: "filled" (the one prominent action), "tinted", "gray", "plain";
   * or apple.com's pills: "web" (filled blue) and "web-outline".
   */
  variant?: 'filled' | 'tinted' | 'gray' | 'plain' | 'web' | 'web-outline';
  /** Control size. "large" is the full-width call to action; "small" sits in toolbars and rows. */
  size?: 'small' | 'medium' | 'large';
  /** "destructive" tints the button systemRed. */
  role?: 'default' | 'destructive';
  /** "capsule" rounds the ends fully. The web variants are always capsules. */
  shape?: 'rounded' | 'capsule';
  /** Stretch to the container's width. */
  fullWidth?: boolean;
  /** A leading glyph. */
  icon?: IconName;
  /** Called when the button is pressed. */
  onClick?: ButtonHTMLAttributes<HTMLButtonElement>['onClick'];
  /** Dims the button to 30% and ignores presses. */
  disabled?: boolean;
  /** The form behaviour. Defaults to "button". */
  type?: 'button' | 'submit' | 'reset';
  /** Accessible name, needed when the button shows only an icon. */
  'aria-label'?: string;
  children?: ReactNode;
}

/** A tappable button in Apple's iOS styles, or apple.com's pill buttons. */
export function Button({
  variant = 'filled',
  size = 'medium',
  role = 'default',
  shape = 'rounded',
  fullWidth = false,
  icon,
  type = 'button',
  className,
  children,
  ...rest
}: ButtonProps) {
  const iconSize = size === 'large' ? 20 : size === 'medium' ? 18 : 15;
  return (
    <button
      type={type}
      className={cx(
        'cl-button',
        `cl-button--${variant}`,
        `cl-button--${size}`,
        role === 'destructive' && 'cl-button--destructive',
        shape === 'capsule' && 'cl-button--capsule',
        fullWidth && 'cl-button--full',
        className,
      )}
      {...rest}
    >
      {icon && <Icon name={icon} size={iconSize} weight={2.4} />}
      {children}
    </button>
  );
}
