---
category: Presentation
---
# Screen

An iOS screen container: it pins a NavigationBar to the top and a TabBar to the bottom and scrolls the content between them, optionally drawn as a 393×852 iPhone-sized frame with a status bar and home indicator.

Use `framed` for standalone app mockups; without it, the screen fills its parent. `background="grouped"` switches to the Settings gray and pads the content 16px for `List` sections.

```tsx
<Screen framed background="grouped" navigationBar={<NavigationBar title="Settings" largeTitle />} tabBar={<TabBar safeArea>…</TabBar>}>
  <List>…</List>
</Screen>
```
