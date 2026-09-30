---
category: Controls
---
# Toggle

The iOS switch: a 51×31 capsule track with a sliding white knob that turns systemGreen when on.

Use it for binary settings that take effect immediately. Inside a `ListRow`, pass it as the `accessory` without a `label` (the row's title labels it) and give it an `aria-label`. On its own, pass `label` to render the text before the switch. `tint` swaps the on-colour for another token (for example `system-blue`).

```tsx
<ListRow title="Airplane Mode" icon="bolt.fill" iconColor="system-orange" accessory={<Toggle aria-label="Airplane Mode" />} />
<Toggle label="Bluetooth" defaultChecked />
```
