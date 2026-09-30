import { Toggle } from '@clawd/ui';

const col = { display: 'grid', gap: 16, justifyItems: 'start' } as const;

export const OnAndOff = () => (
  <div style={col}>
    <Toggle label="Bluetooth" defaultChecked />
    <Toggle label="Personal Hotspot" />
  </div>
);

export const Tinted = () => (
  <div style={col}>
    <Toggle label="Show Preview" defaultChecked tint="system-blue" />
    <Toggle label="Low Power Mode" defaultChecked tint="system-orange" />
  </div>
);

export const Disabled = () => (
  <div style={col}>
    <Toggle label="iCloud Backup" defaultChecked disabled />
    <Toggle label="Location Services" disabled />
  </div>
);

export const DarkMode = () => (
  <div data-theme="dark" style={{ ...col, background: 'var(--system-background)', color: 'var(--label)', padding: 20, margin: -12 }}>
    <Toggle label="Dark Appearance" defaultChecked />
    <Toggle label="Night Shift" />
  </div>
);
