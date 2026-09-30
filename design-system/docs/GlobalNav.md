---
category: Web
---
# GlobalNav

apple.com's global navigation: a 44px translucent bar of 12px links, centred at 1024px, between a brand mark and search and bag glyphs.

Use it at the top of marketing pages. Pass your own `brand` mark (it defaults to the wordmark "Clawd"). The kit does not include Apple's logo. Keep to six to ten short section names. `appearance="dark"` gives the black bar used above dark product pages.

```tsx
<GlobalNav items={['Store', 'Mac', 'iPad', 'iPhone', 'Watch', 'Support']} />
```
