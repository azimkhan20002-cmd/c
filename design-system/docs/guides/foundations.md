# Foundations

Clawd UI is modeled on Apple's Human Interface Guidelines (iOS and macOS) and on apple.com. It isn't affiliated with Apple and ships no Apple logos, SF fonts or SF Symbols.

## Principles
- **Clarity.** Legible text at every size, precise icons, and adornment only where it helps. Content fills the screen, and chrome recedes into translucent bars.
- **Deference.** The interface helps people understand content without competing with it. Use one tint colour, `system-blue`, for everything interactive.
- **Depth.** Layering and translucency (`material-bar`, `material-alert`) show hierarchy. Shadows are rare and soft.

## Colour
- Every colour is a semantic token that adapts to Light, Dark and Increased Contrast. Never hard-code a hex; use `var(--label)`, `var(--system-background)` and so on.
- **Text:** `label` (primary), `secondary-label` (values, subtitles), `tertiary-label` (chevrons, disabled text). On apple.com pages use `web-ink` and `web-ink-secondary`.
- **Backgrounds:** plain screens use `system-background` → `secondary-system-background` → `tertiary-system-background`. Settings-style screens use `system-grouped-background`, with sections on `secondary-system-grouped-background`.
- **Fills** for controls: `system-fill` (thin shapes) → `quaternary-system-fill` (large areas).
- **Accents:** `system-blue` is the app tint. `system-red` means destructive, `system-green` means on or success, `system-orange` means warning. The other system colours are for icon squares and categories.
- **Contrast:** several of Apple's own pairs fall below 4.5:1: white on `system-blue` is 4.0:1, and `secondary-label` on white is 3.4:1. They're kept for fidelity. The `light-contrast` and `dark-contrast` themes are Apple's accessible variants.

## Typography
- Use the `Text` component or the `.cl-type-*` classes, never raw sizes. iOS body text is 17px/22px `body`. Screen titles use `large-title` bold (34px).
- Families: `--font-display` for 20px and up, `--font-text` below, `--font-rounded`, `--font-serif` (New York) and `--font-mono` (SF Mono). SF renders on Apple devices, with Helvetica Neue and Arial as the fallback elsewhere.
- apple.com: `web-hero` 80px, `web-headline` 56px, `web-tile-headline` 40px and `web-body` 17px, all weight 600 for headlines and with tight negative tracking.

## Layout
- 8pt grid with 4pt half-steps (`space-1` … `space-11`). Screen margins are 16px compact (`space-4`) and 20px regular (`space-5`).
- The minimum hit target is 44×44 (`space-11`). List rows, bar buttons and alert buttons are all at least 44px.
- iPhone canvas: 393×852 (`Screen framed`). apple.com content is centred at 1024px under a 44px `GlobalNav`.

## Shape and depth
- Corners use continuous curves, approximated with `border-radius`: `radius-md` 10px for list sections and search fields, `radius-lg` 12px for large buttons, `radius-alert` 14px, `radius-widget` 22px, and `radius-capsule` for pills and toggles.
- Use `shadow-control` for the toggle knob and the selected segment, and `shadow-popover` for menus. Dark mode separates layers by fill, not shadow.

## Writing
- Use title case for buttons, navigation titles and tab labels ("Add Widget"), and sentence case for alert messages and footers.
- Make buttons verbs ("Delete", "Continue"), never "Yes/No". Write alert titles as short questions: "Delete “Vacation”?"
- Explain consequences in footers: "Airplane Mode turns off Wi-Fi and Bluetooth."
