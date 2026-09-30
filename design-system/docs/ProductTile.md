---
category: Web
---
# ProductTile

An apple.com product tile: an optional eyebrow, a centred semibold headline and one-line subhead, a filled "Learn more" pill and an outlined "Buy" pill, then product imagery below.

`size="hero"` (56px headline) is a full-width homepage section; `size="compact"` (40px) is a half-width tile in a two-up grid with 12px gaps. `appearance="dark"` forces a black tile on any page. Supply imagery through `media`; the kit ships none.

```tsx
<ProductTile title="iPhone" subtitle="Meet the latest iPhone lineup." primaryAction={{ label: 'Learn more' }} secondaryAction={{ label: 'Shop iPhone' }} />
```
