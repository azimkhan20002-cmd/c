# @clawd/ui

React components and design tokens modeled on Apple's Human Interface Guidelines and apple.com. The package isn't affiliated with Apple, and it ships no Apple logos, SF fonts or SF Symbols.

- **Tokens** (`src/tokens/tokens.json`): the published iOS/macOS system colours in Light, Dark and both Increased Contrast variants, plus label, fill, background and separator colours, materials, apple.com's web colours, the Dynamic Type, macOS and apple.com type scales, spacing on the 8pt grid, radii and shadows.
- **Components**: Button, TextLink, Toggle, SegmentedControl, SearchField, List, ListRow, NavigationBar, TabBar, TabBarItem, Alert, Screen, GlobalNav, ProductTile, Text, Icon. The docs are in `docs/`.

```tsx
import '@clawd/ui/styles.css';
import { Screen, NavigationBar, List, ListRow, Toggle } from '@clawd/ui';
```

Theme: the stylesheet follows the OS appearance and contrast settings by default. Set `data-theme="light" | "dark" | "light-contrast" | "dark-contrast"` on any element to force one for that subtree.

Build with `npm install && npm run build`, which writes `dist/`.
