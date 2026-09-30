import type { ReactNode } from 'react';
import { cx } from './cx';

export interface AlertAction {
  label: string;
  /** "destructive" is red; "cancel" is the dismissing action. */
  style?: 'default' | 'cancel' | 'destructive';
  /** The preferred action is semibold. At most one per alert. */
  preferred?: boolean;
  onClick?: () => void;
}

export interface AlertProps {
  /** A short title, often a question. */
  title: ReactNode;
  /** An optional message explaining the choice. */
  message?: ReactNode;
  /** One to three actions. Two sit side by side; one or three stack. */
  actions: AlertAction[];
  /** Render over a full-screen dimming scrim, centred. Defaults to false (the bare alert). */
  overlay?: boolean;
  className?: string;
}

/** The iOS alert: a 270px translucent panel with a title, message and one to three actions. */
export function Alert({ title, message, actions, overlay = false, className }: AlertProps) {
  const row = actions.length === 2;
  const panel = (
    <div role="alertdialog" aria-modal={overlay || undefined} className={cx('cl-alert', className)}>
      <div className="cl-alert__body">
        <h2 className="cl-alert__title">{title}</h2>
        {message && <p className="cl-alert__message">{message}</p>}
      </div>
      <div className={cx('cl-alert__actions', row && 'cl-alert__actions--row')}>
        {actions.map((action) => (
          <button
            key={action.label}
            type="button"
            className={cx(
              'cl-alert__action',
              action.preferred && 'cl-alert__action--preferred',
              action.style === 'destructive' && 'cl-alert__action--destructive',
            )}
            onClick={action.onClick}
          >
            {action.label}
          </button>
        ))}
      </div>
    </div>
  );
  return overlay ? <div className="cl-alert-overlay">{panel}</div> : panel;
}
