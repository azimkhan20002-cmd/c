# Clawd UI: how to build with it

Clawd UI mirrors Apple's Human Interface Guidelines (iOS/macOS) and apple.com. Build iPhone screens from `Screen`, `NavigationBar`, `List`/`ListRow` and `TabBar`, and marketing pages from `GlobalNav` and `ProductTile`. Never draw your own lookalike of a component that exists here.

## Setup
- No provider is needed. Everything is styled by `styles.css` (tokens, base and component CSS). Components render unstyled without it.
- Theme follows the OS by default. Force one with `data-theme="light" | "dark" | "light-contrast" | "dark-contrast"` on any element; it scopes to that subtree. Use `data-theme="dark"` for a black apple.com section.
- The type stack is SF (on Apple devices), then Inter, then Helvetica/Arial. Don't set `font-family` yourself: use `Text` or `var(--font-text)` / `var(--font-display)`.

## Styling idiom: tokens, not hex
Style your own layout glue with CSS custom properties. The main names:
- Text: `--label`, `--secondary-label`, `--tertiary-label`, `--link`; web: `--web-ink`, `--web-ink-secondary`, `--web-link`
- Backgrounds: `--system-background`, `--secondary-system-background`, `--system-grouped-background`, `--secondary-system-grouped-background`; web: `--web-surface`, `--web-surface-alt`
- Fills and lines: `--system-fill`, `--tertiary-system-fill`, `--separator`, `--opaque-separator`
- Accents: `--system-blue` (the tint), `--system-red`, `--system-green`, `--system-orange`, `--system-yellow`, `--system-pink`, `--system-purple`, `--system-indigo`, `--system-teal`, `--system-gray` … `--system-gray6`
- Materials: `--material-bar`, `--material-alert`, `--dimming`
- Spacing (8pt grid): `--space-1` 4px, `--space-2` 8px, `--space-3` 12px, `--space-4` 16px (screen margin), `--space-5` 20px, `--space-6` 24px, `--space-8` 32px, `--space-11` 44px (minimum tap target)
- Radius: `--radius-sm` 8, `--radius-md` 10, `--radius-lg` 12, `--radius-alert` 14, `--radius-xl` 16, `--radius-widget` 22, `--radius-capsule`
- Shadow: `--shadow-control`, `--shadow-card`, `--shadow-popover`

For text, use `<Text variant="…" color="…">`. The variants are `large-title`, `title-1..3`, `headline`, `body`, `callout`, `subheadline`, `footnote`, `caption-1/2`, `mac-*`, `web-hero`, `web-headline`, `web-tile-headline`, `web-subhead`, `web-intro` and `web-body`. The `.cl-*` classes are internal. Use the components' props instead of those classes.

## Where the truth lives
- `styles.css` and its import `_ds_bundle.css` hold every token and component rule. Read these before styling.
- `guidelines/foundations.md` covers colour, type, layout and writing rules.
- Each component's `.prompt.md` covers when to use it, its props and examples. Icon names are listed in the Icon docs; they follow SF Symbols naming (`chevron.right`, `house.fill`, `gearshape.fill`).

## Rules of thumb
- One `filled` Button per view. Buttons are verbs in title case.
- Settings-style screens use `<Screen background="grouped">` with stacked `List`s; rows drilling in get `accessory="chevron"`.
- Top-level screens use `NavigationBar largeTitle`; pushed screens use `backLabel`.
- No Apple logos: `GlobalNav` takes your own `brand`. `ProductTile` imagery goes in `media`.

## Example
```tsx
<Screen framed background="grouped"
  navigationBar={<NavigationBar title="Settings" largeTitle><SearchField /></NavigationBar>}
  tabBar={<TabBar safeArea><TabBarItem icon="house.fill" label="Home" selected /><TabBarItem icon="gearshape.fill" label="Settings" /></TabBar>}>
  <List header="Network" footer="Airplane Mode turns off Wi-Fi and Bluetooth.">
    <ListRow title="Airplane Mode" icon="bolt.fill" iconColor="system-orange" accessory={<Toggle aria-label="Airplane Mode" />} />
    <ListRow title="Wi-Fi" icon="wifi" iconColor="system-blue" value="Home" accessory="chevron" onClick={() => {}} />
  </List>
  <div style={{ padding: 'var(--space-4) 0' }}><Button size="large" fullWidth>Continue</Button></div>
</Screen>
```
