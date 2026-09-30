import { Text } from '@clawd/ui';

const ios = [
  ['large-title', 'Large Title'],
  ['title-1', 'Title 1'],
  ['title-2', 'Title 2'],
  ['title-3', 'Title 3'],
  ['headline', 'Headline'],
  ['body', 'Body'],
  ['callout', 'Callout'],
  ['subheadline', 'Subheadline'],
  ['footnote', 'Footnote'],
  ['caption-1', 'Caption 1'],
  ['caption-2', 'Caption 2'],
] as const;

export const DynamicType = () => (
  <div style={{ display: 'grid', gap: 6 }}>
    {ios.map(([variant, label]) => (
      <Text key={variant} variant={variant}>
        {label}
      </Text>
    ))}
  </div>
);

export const LabelHierarchy = () => (
  <div style={{ display: 'grid', gap: 4 }}>
    <Text variant="large-title" weight={700}>Good Morning</Text>
    <Text variant="headline">Today’s Reminders</Text>
    <Text variant="body" color="secondary-label">Pick up dry cleaning, call the dentist, and renew the parking permit.</Text>
    <Text variant="footnote" color="secondary-label">Updated 9:41 AM</Text>
  </div>
);

export const AppleDotCom = () => (
  <div style={{ display: 'grid', gap: 8, textAlign: 'center', color: 'var(--web-ink)' }}>
    <Text variant="web-headline">iPhone</Text>
    <Text variant="web-subhead">Designed to be loved.</Text>
    <Text variant="web-body" color="web-ink-secondary">From $699 or $29.12/mo. for 24 mo.</Text>
  </div>
);

export const MacOS = () => (
  <div style={{ display: 'grid', gap: 6 }}>
    <Text variant="mac-large-title">Large Title</Text>
    <Text variant="mac-title-2">Title 2</Text>
    <Text variant="mac-headline">Headline</Text>
    <Text variant="mac-body">Body — the default text size on macOS is 13 points.</Text>
    <Text variant="mac-footnote" color="secondary-label">Footnote</Text>
  </div>
);
