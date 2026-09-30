---
category: Controls
---
# SearchField

The iOS search field: a 36px gray rounded well with a magnifying glass, a clear button once text is entered, and an optional blue Cancel.

Place it under a large-title `NavigationBar` (as the NavigationBar's child) or at the top of a list. Show `showCancel` while the user is actively searching.

```tsx
<NavigationBar title="Settings" largeTitle>
  <SearchField placeholder="Search" />
</NavigationBar>
```
