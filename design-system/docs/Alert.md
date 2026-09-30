---
category: Presentation
---
# Alert

The iOS alert: a 270px translucent panel with a semibold title, a footnote message, and one to three full-width actions separated by hairlines.

Use alerts only for important decisions that block the task. Two actions sit side by side; one or three stack. Mark the safe or expected action `preferred` (semibold), and style irreversible ones `destructive`. Titles are short questions in title case or sentence case, and button labels are verbs ("Delete", not "Yes"). `overlay` centres the alert on a full-screen dimming scrim.

```tsx
<Alert
  title="Delete “Vacation”?"
  message="This album will be deleted from all your devices."
  actions={[{ label: 'Cancel', style: 'cancel', preferred: true }, { label: 'Delete', style: 'destructive' }]}
/>
```
