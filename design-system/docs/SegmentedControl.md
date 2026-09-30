---
category: Controls
---
# SegmentedControl

The iOS segmented control: two to five mutually exclusive choices on a gray track, with the selected choice raised as a white pill.

Use it to switch between views of the same content ("Day / Week / Month"), not for navigation between screens (use TabBar for that). Keep labels to one short word each. `fullWidth` stretches it across its container, as under a navigation bar.

```tsx
<SegmentedControl segments={['Day', 'Week', 'Month', 'Year']} defaultValue="Week" aria-label="Range" />
```
