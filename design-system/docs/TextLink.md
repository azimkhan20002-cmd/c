---
category: Actions
---
# TextLink

An inline text link in apple.com's link blue, with an optional trailing chevron for "Learn more >" calls to action.

Use `tone="native"` inside iOS screens (the `link` colour) and the default `web` tone on marketing pages. The link inherits font size from its parent, so place it inside a `Text` of the right style.

```tsx
<Text variant="web-body"><TextLink href="/iphone" chevron>Learn more</TextLink></Text>
```
