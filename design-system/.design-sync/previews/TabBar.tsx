import { TabBar, TabBarItem } from '@clawd/ui';

const frame = { width: 393, maxWidth: '100%' } as const;

export const Default = () => (
  <div style={frame}>
    <TabBar>
      <TabBarItem icon="house.fill" label="Home" selected />
      <TabBarItem icon="square.grid.2x2.fill" label="Browse" />
      <TabBarItem icon="heart.fill" label="Favorites" />
      <TabBarItem icon="magnifyingglass" label="Search" />
    </TabBar>
  </div>
);

export const FiveTabsWithBadge = () => (
  <div style={frame}>
    <TabBar safeArea>
      <TabBarItem icon="play.fill" label="Listen Now" />
      <TabBarItem icon="square.grid.2x2.fill" label="Browse" selected />
      <TabBarItem icon="music.note" label="Library" />
      <TabBarItem icon="bell.fill" label="Activity" badge={3} />
      <TabBarItem icon="magnifyingglass" label="Search" />
    </TabBar>
  </div>
);

export const DarkMode = () => (
  <div data-theme="dark" style={{ ...frame, background: 'var(--system-background)' }}>
    <TabBar safeArea>
      <TabBarItem icon="star.fill" label="Featured" selected />
      <TabBarItem icon="person.crop.circle" label="Account" />
      <TabBarItem icon="gearshape.fill" label="Settings" />
    </TabBar>
  </div>
);
