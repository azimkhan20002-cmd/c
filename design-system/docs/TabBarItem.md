---
category: Navigation
---
# TabBarItem

One destination in a `TabBar`: a 26px glyph over a 10pt medium label, systemBlue when selected and systemGray otherwise, with an optional red badge.

Only use it inside `TabBar`. Labels are one short word ("Home", "Library").

```tsx
<TabBar>
  <TabBarItem icon="house.fill" label="Home" selected />
  <TabBarItem icon="bell.fill" label="Activity" badge={12} />
</TabBar>
```
