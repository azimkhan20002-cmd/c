---
category: Foundations
---
# Text

Text set in one of Apple's type styles: iOS Dynamic Type at the default size (`large-title` … `caption-2`), macOS (`mac-*`), or apple.com (`web-*`), coloured with a label token.

Use it for every run of text rather than raw font sizes. Headline-sized variants render as h1–h4; the rest render as p (override with `as`). Colour with `color="secondary-label"` rather than grays, so dark mode and increased contrast work. For the bold navigation large title, set `weight={700}`.

```tsx
<Text variant="large-title" weight={700}>Good Morning</Text>
<Text variant="subheadline" color="secondary-label">3 new reminders</Text>
<Text variant="web-hero" align="center">Pro. Beyond.</Text>
```
