import { SearchField } from '@clawd/ui';

export const Empty = () => <SearchField aria-label="Search settings" />;

export const WithText = () => <SearchField defaultValue="Wi-Fi" aria-label="Search settings" />;

export const Active = () => <SearchField defaultValue="Blue" showCancel aria-label="Search music" placeholder="Artists, Songs, Lyrics, and More" />;

export const DarkMode = () => (
  <div data-theme="dark" style={{ background: 'var(--system-background)', padding: 20, margin: -12 }}>
    <SearchField placeholder="Search" aria-label="Search" />
  </div>
);
