import { Text, TextLink } from '@clawd/ui';

export const LearnMore = () => (
  <div style={{ display: 'flex', gap: 28, justifyContent: 'center' }}>
    <Text variant="web-body" as="span"><TextLink href="#" chevron>Learn more</TextLink></Text>
    <Text variant="web-body" as="span"><TextLink href="#" chevron>Buy</TextLink></Text>
  </div>
);

export const InlineWeb = () => (
  <Text variant="web-body" color="web-ink">
    Trade in your current device and get credit toward a new one. <TextLink href="#">See how it works</TextLink>.
  </Text>
);

export const InlineNative = () => (
  <Text variant="footnote" color="secondary-label">
    Your data is encrypted end to end. <TextLink tone="native" href="#">Learn More…</TextLink>
  </Text>
);
