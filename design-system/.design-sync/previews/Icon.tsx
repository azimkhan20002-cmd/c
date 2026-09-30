import { Icon, iconNames, Text } from '@clawd/ui';

export const AllGlyphs = () => (
  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(96px, 1fr))', gap: 12 }}>
    {iconNames.map((name) => (
      <div key={name} style={{ display: 'grid', justifyItems: 'center', gap: 6, padding: '10px 4px' }}>
        <Icon name={name} size={26} />
        <Text variant="caption-2" color="secondary-label" align="center">{name}</Text>
      </div>
    ))}
  </div>
);

export const Colors = () => (
  <div style={{ display: 'flex', gap: 18, alignItems: 'center' }}>
    <Icon name="heart.fill" color="system-pink" size={30} />
    <Icon name="star.fill" color="system-yellow" size={30} />
    <Icon name="bolt.fill" color="system-orange" size={30} />
    <Icon name="checkmark" color="system-green" size={30} weight={2.8} />
    <Icon name="bell.fill" color="system-red" size={30} />
    <Icon name="music.note" color="system-purple" size={30} />
  </div>
);

export const WeightsAndSizes = () => (
  <div style={{ display: 'flex', gap: 18, alignItems: 'center', color: 'var(--system-blue)' }}>
    <Icon name="chevron.right" size={16} weight={2.8} color="tertiary-label" />
    <Icon name="magnifyingglass" size={17} weight={2.4} />
    <Icon name="plus" size={22} />
    <Icon name="plus" size={22} weight={3} />
    <Icon name="gearshape.fill" size={34} weight={1.6} />
  </div>
);
