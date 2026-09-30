import { SegmentedControl } from '@clawd/ui';

export const Default = () => <SegmentedControl segments={['Day', 'Week', 'Month', 'Year']} defaultValue="Week" aria-label="Range" />;

export const FullWidth = () => (
  <div style={{ maxWidth: 361 }}>
    <SegmentedControl segments={['All Mail', 'Unread']} fullWidth aria-label="Filter" />
  </div>
);

export const ThreeSegments = () => (
  <SegmentedControl segments={['Standard', 'Hybrid', 'Satellite']} defaultValue="Hybrid" aria-label="Map type" />
);

export const DarkMode = () => (
  <div data-theme="dark" style={{ background: 'var(--system-background)', padding: 20, margin: -12 }}>
    <SegmentedControl segments={['Photos', 'Albums', 'Search']} aria-label="Library" />
  </div>
);
