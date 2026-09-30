import type { ReactNode } from 'react';
import { Icon, type IconName } from './Icon';

export interface TabBarItemProps {
  /** The tab's glyph. */
  icon: IconName;
  /** The tab's short label. */
  label: string;
  /** The current tab: tinted systemBlue. */
  selected?: boolean;
  /** A red badge, e.g. an unread count. */
  badge?: ReactNode;
  onClick?: () => void;
}

/** One destination in a TabBar: glyph over a 10pt label, blue when selected. */
export function TabBarItem({ icon, label, selected = false, badge, onClick }: TabBarItemProps) {
  return (
    <button type="button" role="tab" aria-selected={selected} className="cl-tab" onClick={onClick}>
      <Icon name={icon} size={26} weight={2} />
      <span className="cl-tab__label">{label}</span>
      {badge !== undefined && <span className="cl-tab__badge">{badge}</span>}
    </button>
  );
}
