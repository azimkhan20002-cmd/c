---
category: Actions
---
# Button

A tappable button in Apple's iOS 15+ styles (filled, tinted, gray, plain) or apple.com's pill buttons (web, web-outline).

## When to use
- `filled`: the one most likely action on a screen ("Continue", "Buy"). One per view.
- `tinted` / `gray`: secondary actions next to a filled one.
- `plain`: low-emphasis actions and inline actions in rows.
- `web` / `web-outline`: apple.com marketing pages ("Learn more" filled, "Buy" outlined). Always capsules.
- `role="destructive"` tints any style systemRed ("Delete Account").

## Sizes
`large` (50px, 17pt semibold, 12px radius) for full-width calls to action at the bottom of a sheet; `medium` (34px, 15pt) by default; `small` (28px, 13pt) in toolbars and rows. `shape="capsule"` rounds the ends.

## Examples
```tsx
<Button variant="filled" size="large" fullWidth>Continue</Button>
<Button variant="tinted" icon="plus">Add Widget</Button>
<Button variant="gray" role="destructive">Remove</Button>
<Button variant="web" size="large">Learn more</Button>
```

## Accessibility
White on systemBlue is 4.0:1 in the standard themes. That's Apple's own pair, and it falls below 4.5:1 for 17pt text. The increased-contrast themes raise it to 7.6:1.
