import { List, ListRow, Toggle } from '@clawd/ui';

const grouped = { background: 'var(--system-grouped-background)', padding: '20px 16px', margin: -12 } as const;

export const IconRows = () => (
  <div style={grouped}>
    <List>
      <ListRow title="Wi-Fi" icon="wifi" iconColor="system-blue" value="Home" accessory="chevron" onClick={() => {}} />
      <ListRow title="Battery" icon="battery.100" iconColor="system-green" accessory="chevron" onClick={() => {}} />
      <ListRow title="Do Not Disturb" icon="moon.fill" iconColor="system-indigo" accessory={<Toggle aria-label="Do Not Disturb" defaultChecked />} />
    </List>
  </div>
);

export const SubtitlesAndValues = () => (
  <div style={grouped}>
    <List>
      <ListRow title="Emma Johnson" subtitle="emma@icloud.com" accessory="chevron" onClick={() => {}} />
      <ListRow title="Version" value="18.2" />
      <ListRow title="Storage" value="41.2 GB of 128 GB" accessory="chevron" onClick={() => {}} />
    </List>
  </div>
);

export const Actions = () => (
  <div style={grouped}>
    <List>
      <ListRow title="Add Account" tone="tint" onClick={() => {}} />
    </List>
    <List>
      <ListRow title="Sign Out" tone="destructive" centered onClick={() => {}} />
    </List>
  </div>
);
