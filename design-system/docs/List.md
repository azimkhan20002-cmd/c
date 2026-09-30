---
category: Content
---
# List

One section of an iOS inset grouped list, as in Settings: an optional uppercase header, rows on a rounded card, and an optional footnote footer.

Stack several `List`s to build a settings screen. They space themselves 32px apart. Put them on the grouped background, either with `<Screen background="grouped">` or by giving the page `background: var(--system-grouped-background)` with 16px side padding. Children are `ListRow`s. `appearance="plain"` gives edge-to-edge rows on systemBackground.

```tsx
<List header="Network" footer="Airplane Mode turns off Wi-Fi and Bluetooth.">
  <ListRow title="Wi-Fi" icon="wifi" iconColor="system-blue" value="Home" accessory="chevron" onClick={() => {}} />
  <ListRow title="Airplane Mode" icon="bolt.fill" iconColor="system-orange" accessory={<Toggle aria-label="Airplane Mode" />} />
</List>
```
