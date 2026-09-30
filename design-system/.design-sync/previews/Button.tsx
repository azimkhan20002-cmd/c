import { Button } from '@clawd/ui';

const row = { display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'center' } as const;

export const Styles = () => (
  <div style={row}>
    <Button variant="filled">Continue</Button>
    <Button variant="tinted">Add to Library</Button>
    <Button variant="gray">Share</Button>
    <Button variant="plain">Not Now</Button>
  </div>
);

export const Sizes = () => (
  <div style={{ display: 'grid', gap: 12, maxWidth: 361 }}>
    <div style={row}>
      <Button size="small">Get</Button>
      <Button size="medium">Update</Button>
      <Button size="small" variant="gray" shape="capsule">Open</Button>
    </div>
    <Button size="large" fullWidth>Continue</Button>
    <Button size="large" variant="gray" fullWidth>Set Up Later</Button>
  </div>
);

export const WithIcons = () => (
  <div style={row}>
    <Button variant="filled" icon="plus">New Reminder</Button>
    <Button variant="tinted" icon="heart.fill" shape="capsule">Favorite</Button>
    <Button variant="gray" icon="play.fill">Play</Button>
  </div>
);

export const Destructive = () => (
  <div style={row}>
    <Button variant="filled" role="destructive">Delete Account</Button>
    <Button variant="tinted" role="destructive">Remove</Button>
    <Button variant="plain" role="destructive">Erase All Content</Button>
  </div>
);

export const WebPills = () => (
  <div style={{ display: 'grid', gap: 16 }}>
    <div style={row}>
      <Button variant="web" size="large">Learn more</Button>
      <Button variant="web-outline" size="large">Buy</Button>
    </div>
    <div style={row}>
      <Button variant="web" size="small">Buy</Button>
      <Button variant="web-outline" size="small">Compare</Button>
    </div>
  </div>
);

export const Disabled = () => (
  <div style={row}>
    <Button variant="filled" disabled>Continue</Button>
    <Button variant="gray" disabled>Share</Button>
  </div>
);
