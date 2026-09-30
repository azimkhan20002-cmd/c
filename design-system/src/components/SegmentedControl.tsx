import { useState } from 'react';
import { cx } from './cx';

export interface Segment {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface SegmentedControlProps {
  /** The segments, as plain labels or {value, label} objects. Two to five reads best. */
  segments: Array<string | Segment>;
  /** Controlled selected value. */
  value?: string;
  /** Initial value when uncontrolled. Defaults to the first segment. */
  defaultValue?: string;
  /** Called with the newly selected value. */
  onChange?: (value: string) => void;
  /** Stretch to the container's width, segments sharing it equally. */
  fullWidth?: boolean;
  /** Accessible name for the group. */
  'aria-label'?: string;
  className?: string;
}

/** The iOS segmented control: mutually exclusive choices on a gray track, the selection a raised white pill. */
export function SegmentedControl({
  segments,
  value,
  defaultValue,
  onChange,
  fullWidth = false,
  className,
  ...aria
}: SegmentedControlProps) {
  const items: Segment[] = segments.map((s) => (typeof s === 'string' ? { value: s, label: s } : s));
  const [inner, setInner] = useState(defaultValue ?? items[0]?.value);
  const selected = value ?? inner;
  return (
    <div
      role="radiogroup"
      aria-label={aria['aria-label']}
      className={cx('cl-segmented', fullWidth && 'cl-segmented--full', className)}
    >
      {items.map((item) => (
        <button
          key={item.value}
          type="button"
          role="radio"
          aria-checked={item.value === selected}
          disabled={item.disabled}
          className="cl-segment"
          onClick={() => {
            setInner(item.value);
            onChange?.(item.value);
          }}
        >
          {item.label}
        </button>
      ))}
    </div>
  );
}
