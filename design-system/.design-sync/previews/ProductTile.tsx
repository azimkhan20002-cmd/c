import { ProductTile } from '@clawd/ui';

const Device = ({ tone = 'var(--system-gray5)' }: { tone?: string }) => (
  <div
    style={{
      width: 150,
      height: 190,
      borderRadius: '34px 34px 0 0',
      border: '8px solid var(--web-ink)',
      borderBottom: 0,
      background: tone,
    }}
  />
);

export const Hero = () => (
  <ProductTile
    title="iPhone"
    subtitle="Meet the latest iPhone lineup."
    primaryAction={{ label: 'Learn more' }}
    secondaryAction={{ label: 'Shop iPhone' }}
    ground="surface"
    media={<Device tone="var(--system-teal)" />}
  />
);

export const DarkHero = () => (
  <ProductTile
    eyebrow="New"
    title="Pro Max"
    subtitle="Hello, Pro."
    primaryAction={{ label: 'Learn more' }}
    secondaryAction={{ label: 'Buy' }}
    appearance="dark"
    media={<Device tone="var(--system-orange)" />}
  />
);

export const CompactGrid = () => (
  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
    <ProductTile size="compact" title="Watch" subtitle="The ultimate way to watch your health." primaryAction={{ label: 'Learn more' }} secondaryAction={{ label: 'Buy' }} media={<Device tone="var(--system-red)" />} />
    <ProductTile size="compact" appearance="dark" title="AirPods" subtitle="Now with hearing health features." primaryAction={{ label: 'Learn more' }} secondaryAction={{ label: 'Buy' }} media={<Device tone="var(--system-gray)" />} />
  </div>
);
