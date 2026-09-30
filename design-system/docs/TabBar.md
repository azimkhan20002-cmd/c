---
category: Navigation
---
# TabBar

The iOS tab bar: a translucent strip at the bottom of the screen holding three to five `TabBarItem`s for the app's top-level sections.

Exactly one item is `selected`. Use `safeArea` to add the 34px home-indicator inset on full-screen mockups; `Screen` pins the bar to the bottom when passed as its `tabBar`.

```tsx
<TabBar safeArea>
  <TabBarItem icon="house.fill" label="Home" selected />
  <TabBarItem icon="square.grid.2x2.fill" label="Browse" />
  <TabBarItem icon="heart.fill" label="Favorites" badge={3} />
  <TabBarItem icon="magnifyingglass" label="Search" />
</TabBar>
```
