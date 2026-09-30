import { TabBar, TabBarItem } from '@clawd/ui';

export const SelectedAndUnselected = () => (
  <div style={{ width: 320 }}>
    <TabBar>
      <TabBarItem icon="house.fill" label="Home" selected />
      <TabBarItem icon="heart.fill" label="Favorites" />
    </TabBar>
  </div>
);

export const WithBadge = () => (
  <div style={{ width: 320 }}>
    <TabBar>
      <TabBarItem icon="bell.fill" label="Activity" badge={12} />
      <TabBarItem icon="person.crop.circle" label="Profile" selected />
    </TabBar>
  </div>
);
