import { NavigationBar, SearchField } from '@clawd/ui';

const frame = { width: 393, maxWidth: '100%', background: 'var(--system-grouped-background)' } as const;

export const Standard = () => (
  <div style={frame}>
    <NavigationBar title="General" backLabel="Settings" />
  </div>
);

export const LargeTitleWithSearch = () => (
  <div style={frame}>
    <NavigationBar title="Settings" largeTitle>
      <SearchField aria-label="Search settings" />
    </NavigationBar>
  </div>
);

export const ModalActions = () => (
  <div style={frame}>
    <NavigationBar title="New Event" leading={{ label: 'Cancel' }} actions={[{ label: 'Add', prominent: true }]} />
  </div>
);

export const IconActions = () => (
  <div style={frame}>
    <NavigationBar title="Library" backLabel="Back" actions={[{ icon: 'plus', 'aria-label': 'Add' }, { icon: 'person.crop.circle', 'aria-label': 'Account' }]} />
  </div>
);

export const DarkMode = () => (
  <div data-theme="dark" style={{ ...frame, background: 'var(--system-background)' }}>
    <NavigationBar title="Listen Now" largeTitle actions={[{ icon: 'person.crop.circle', 'aria-label': 'Account' }]} />
  </div>
);
