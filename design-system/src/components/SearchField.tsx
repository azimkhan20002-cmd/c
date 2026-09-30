import { useState, type InputHTMLAttributes } from 'react';
import { Icon } from './Icon';
import { cx } from './cx';

export interface SearchFieldProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'onChange' | 'value' | 'defaultValue'> {
  /** Controlled text. */
  value?: string;
  /** Initial text when uncontrolled. */
  defaultValue?: string;
  /** Called with the new text. */
  onChange?: (value: string) => void;
  /** Placeholder. Defaults to "Search". */
  placeholder?: string;
  /** Show the trailing blue "Cancel" button, as iOS does while the field is active. */
  showCancel?: boolean;
  onCancel?: () => void;
  /** Focus the field on mount. */
  autoFocus?: boolean;
  /** Accessible name. The placeholder is not a label. */
  'aria-label'?: string;
}

/** The iOS search field: a gray rounded well with a magnifying glass, clear button and optional Cancel. */
export function SearchField({
  value,
  defaultValue = '',
  onChange,
  placeholder = 'Search',
  showCancel = false,
  onCancel,
  className,
  ...rest
}: SearchFieldProps) {
  const [inner, setInner] = useState(defaultValue);
  const text = value ?? inner;
  const set = (next: string) => {
    setInner(next);
    onChange?.(next);
  };
  return (
    <div className={cx('cl-search', className)}>
      <label className="cl-search__field">
        <Icon name="magnifyingglass" size={17} weight={2.4} />
        <input
          type="search"
          className="cl-search__input"
          placeholder={placeholder}
          value={text}
          onChange={(e) => set(e.target.value)}
          {...rest}
        />
        {text && (
          <button type="button" className="cl-search__clear" aria-label="Clear text" onClick={() => set('')}>
            <Icon name="xmark.circle.fill" size={17} />
          </button>
        )}
      </label>
      {showCancel && (
        <button type="button" className="cl-search__cancel" onClick={onCancel}>
          Cancel
        </button>
      )}
    </div>
  );
}
