import { List, ListRow, NavigationBar, Screen, SearchField, TabBar, TabBarItem, Text, Toggle } from '@clawd/ui';

export const SettingsScreen = () => (
  <div style={{ padding: 16 }}>
    <Screen
      framed
      background="grouped"
      navigationBar={
        <NavigationBar title="Settings" largeTitle>
          <SearchField aria-label="Search settings" />
        </NavigationBar>
      }
    >
      <List>
        <ListRow title="Emma Johnson" subtitle="Apple Account, iCloud, and more" icon="person.crop.circle" iconColor="system-gray" accessory="chevron" onClick={() => {}} />
      </List>
      <List>
        <ListRow title="Airplane Mode" icon="bolt.fill" iconColor="system-orange" accessory={<Toggle aria-label="Airplane Mode" />} />
        <ListRow title="Wi-Fi" icon="wifi" iconColor="system-blue" value="Home" accessory="chevron" onClick={() => {}} />
        <ListRow title="Notifications" icon="bell.fill" iconColor="system-red" accessory="chevron" onClick={() => {}} />
        <ListRow title="Focus" icon="moon.fill" iconColor="system-indigo" accessory="chevron" onClick={() => {}} />
      </List>
      <List>
        <ListRow title="General" icon="gearshape.fill" iconColor="system-gray" accessory="chevron" onClick={() => {}} />
        <ListRow title="Wallet" icon="bag" iconColor="system-green" accessory="chevron" onClick={() => {}} />
      </List>
    </Screen>
  </div>
);

export const TabbedApp = () => (
  <div style={{ padding: 16 }}>
    <Screen
      framed
      navigationBar={<NavigationBar title="Listen Now" largeTitle actions={[{ icon: 'person.crop.circle', 'aria-label': 'Account' }]} />}
      tabBar={
        <TabBar safeArea>
          <TabBarItem icon="play.fill" label="Listen Now" selected />
          <TabBarItem icon="square.grid.2x2.fill" label="Browse" />
          <TabBarItem icon="music.note" label="Library" />
          <TabBarItem icon="magnifyingglass" label="Search" />
        </TabBar>
      }
    >
      <div style={{ padding: '8px 16px', display: 'grid', gap: 12 }}>
        <Text variant="title-2" weight={700}>Top Picks for You</Text>
        <div style={{ height: 240, borderRadius: 12, background: 'var(--system-pink)' }} />
        <Text variant="headline">Made for You</Text>
        <Text variant="subheadline" color="secondary-label">Updated every Friday with new music picked for you.</Text>
      </div>
    </Screen>
  </div>
);
