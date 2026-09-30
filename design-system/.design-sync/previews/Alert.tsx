import { Alert } from '@clawd/ui';

const backdrop = {
  display: 'flex',
  justifyContent: 'center',
  padding: '28px 12px',
  margin: -12,
  background: 'var(--dimming)',
} as const;

export const TwoActions = () => (
  <div style={backdrop}>
    <Alert
      title="Delete “Vacation”?"
      message="This album will be deleted from all your devices."
      actions={[{ label: 'Cancel', style: 'cancel', preferred: true }, { label: 'Delete', style: 'destructive' }]}
    />
  </div>
);

export const Permission = () => (
  <div style={backdrop}>
    <Alert
      title="“Clawd” Would Like to Send You Notifications"
      message="Notifications may include alerts, sounds, and icon badges."
      actions={[{ label: 'Don’t Allow' }, { label: 'Allow', preferred: true }]}
    />
  </div>
);

export const StackedActions = () => (
  <div style={backdrop}>
    <Alert
      title="Save Changes?"
      message="You have unsaved edits to this note."
      actions={[{ label: 'Save', preferred: true }, { label: 'Discard', style: 'destructive' }, { label: 'Cancel', style: 'cancel' }]}
    />
  </div>
);

export const SingleAction = () => (
  <div style={backdrop}>
    <Alert title="Update Complete" message="Your iPhone is up to date." actions={[{ label: 'OK', preferred: true }]} />
  </div>
);

export const DarkMode = () => (
  <div data-theme="dark" style={{ ...backdrop, background: '#111' }}>
    <Alert
      title="Turn Off Find My?"
      message="You’ll need your password to turn this back on."
      actions={[{ label: 'Cancel', preferred: true }, { label: 'Turn Off', style: 'destructive' }]}
    />
  </div>
);
