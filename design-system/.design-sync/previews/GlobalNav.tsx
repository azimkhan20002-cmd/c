import { GlobalNav } from '@clawd/ui';

const items = ['Store', 'Mac', 'iPad', 'iPhone', 'Watch', 'Vision', 'AirPods', 'TV & Home', 'Support'];

export const Light = () => (
  <div style={{ background: 'var(--web-surface-alt)' }}>
    <GlobalNav items={items} />
  </div>
);

export const Dark = () => (
  <div data-theme="dark" style={{ background: '#000' }}>
    <GlobalNav items={items} />
  </div>
);
