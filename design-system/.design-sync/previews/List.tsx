import { List, ListRow, Toggle } from '@clawd/ui';

const grouped = { background: 'var(--system-grouped-background)', padding: '20px 16px', margin: -12 } as const;

export const SettingsSections = () => (
  <div style={grouped}>
    <List>
      <ListRow title="Airplane Mode" icon="bolt.fill" iconColor="system-orange" accessory={<Toggle aria-label="Airplane Mode" />} />
      <ListRow title="Wi-Fi" icon="wifi" iconColor="system-blue" value="Home" accessory="chevron" onClick={() => {}} />
      <ListRow title="Notifications" icon="bell.fill" iconColor="system-red" accessory="chevron" onClick={() => {}} />
    </List>
    <List>
      <ListRow title="General" icon="gearshape.fill" iconColor="system-gray" accessory="chevron" onClick={() => {}} />
      <ListRow title="Focus" icon="moon.fill" iconColor="system-indigo" accessory="chevron" onClick={() => {}} />
    </List>
  </div>
);

export const HeaderAndFooter = () => (
  <div style={grouped}>
    <List header="Allow Access" footer="Apps that have asked to use Bluetooth will appear here.">
      <ListRow title="Bluetooth" accessory={<Toggle aria-label="Bluetooth" defaultChecked />} />
      <ListRow title="Background App Refresh" subtitle="Wi-Fi & Cellular Data" accessory="chevron" onClick={() => {}} />
    </List>
  </div>
);

export const PickList = () => (
  <div style={grouped}>
    <List header="Preferred Language">
      <ListRow title="English" accessory="checkmark" onClick={() => {}} />
      <ListRow title="Français" onClick={() => {}} />
      <ListRow title="日本語" onClick={() => {}} />
    </List>
  </div>
);

export const DarkMode = () => (
  <div data-theme="dark" style={grouped}>
    <List header="Account">
      <ListRow title="Payment & Shipping" icon="bag" iconColor="system-green" accessory="chevron" onClick={() => {}} />
      <ListRow title="Subscriptions" icon="star.fill" iconColor="system-pink" accessory="chevron" onClick={() => {}} />
    </List>
    <List>
      <ListRow title="Sign Out" tone="destructive" centered onClick={() => {}} />
    </List>
  </div>
);
