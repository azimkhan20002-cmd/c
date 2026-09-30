import { useState, type CSSProperties, type ReactNode } from 'react';
import { cx } from './cx';

export interface ToggleProps {
  /** Controlled state. */
  checked?: boolean;
  /** Initial state when uncontrolled. */
  defaultChecked?: boolean;
  /** Called with the new state. */
  onChange?: (checked: boolean) => void;
  /** Visible label, placed before the switch. Omit inside a ListRow, which supplies its own title. */
  label?: ReactNode;
  /** Accessible name when there is no visible label. */
  'aria-label'?: string;
  /** The "on" colour token. Defaults to "system-green". */
  tint?: string;
  disabled?: boolean;
  className?: string;
}

/** The iOS switch: a 51×31 track with a sliding white knob, green when on. */
export function Toggle({
  checked,
  defaultChecked = false,
  onChange,
  label,
  tint,
  disabled,
  className,
  ...aria
}: ToggleProps) {
  const [inner, setInner] = useState(defaultChecked);
  const isOn = checked ?? inner;
  return (
    <label className={cx('cl-toggle', disabled && 'cl-toggle--disabled', className)}>
      {label}
      <input
        type="checkbox"
        role="switch"
        className="cl-toggle__input"
        style={tint ? ({ '--cl-toggle-on': `var(--${tint})` } as CSSProperties) : undefined}
        checked={isOn}
        disabled={disabled}
        aria-label={aria['aria-label']}
        onChange={(e) => {
          setInner(e.target.checked);
          onChange?.(e.target.checked);
        }}
      />
    </label>
  );
}
