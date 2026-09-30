# design-sync notes: @clawd/ui

## Setup
- The config home is `design-system/` (the package), not the repo root. Run every sync command from `design-system/`.
- Build: `npm install && npm run build` (scripts/build.mjs compiles tokens.json → tokens.css, esbuild ESM, concatenates CSS into `dist/styles.css`, then tsc declarations). One-shot, no watch mode.
- Converter: `node .ds-sync/package-build.mjs --config .design-sync/config.json --node-modules ./node_modules --entry ./dist/index.js --out ./ds-bundle`.
- Playwright: this environment caches chromium-1194, which is playwright@1.56.1. Install it into `.ds-sync/` (`npm i playwright@1.56.1`), not the package.

## Fixes recorded
- **`dtsPropsFor` for Icon, Button, ListRow, TabBarItem and Text.** The extractor prints any type text over 240 chars as `unknown`. The `IconName` union (23 glyphs) and the `TextVariant` union (29 styles) both exceed that, so their props bodies are hand-pinned in config.
- The DOM props (`onClick`, `disabled`, `type`, `href`, `aria-label`…) are declared explicitly in the source interfaces, because inherited `@types/react` props are filtered (`[DTS_STYLE_SYSTEM]`).
- `guidelinesGlob` is `docs/guides/**/*.md`. The default also matched `docs/*.md` and copied every component doc into `guidelines/`.
- **Fonts:** SF Pro and New York can't be redistributed. The user chose Inter (Google Fonts `@import` in `src/styles/fonts.css`) as the non-Apple fallback, and `runtimeFontPrefixes: ["SF Pro", "New York"]` records that SF comes from the OS on Apple devices.
- **Card modes:** Screen is `single` (a 393×852 framed phone). NavigationBar, TabBar, GlobalNav, ProductTile and SearchField are `column` (wider than a 320px grid cell; SearchField was flagged `[GRID_OVERFLOW]`).

## Known render warns
- Captures in this cloud sandbox render text in a fallback font. Chromium rejects the proxy's CA for fonts.googleapis.com (`ERR_CERT_AUTHORITY_INVALID`), so Inter never loads here. It loads in a normal browser. This is not a DS bug.

## Re-sync risks
- **dtsPropsFor bodies are copies.** When `IconName`, `TextVariant`, or any prop of Icon/Button/ListRow/TabBarItem/Text changes, regenerate those five bodies from the freshly emitted `.d.ts` (substitute the union for `unknown`), or the design agent sees a stale API.
- The tokens come from `src/tokens/tokens.json`, which was generated from published Apple HIG values (iOS 17/18 era, pre–Liquid Glass). The label colours in the increased-contrast themes reuse the standard values (the exact HIG values weren't sourced).
- Inter depends on Google Fonts being reachable at render time.
- All 16 previews are authored in `.design-sync/previews/` and graded good. No upload has happened yet (see below), so no `_ds_sync.json` anchor exists remotely.

## Upload status
- The first sync ran in a claude.ai/code cloud session without Claude Design authorization (`DesignSync` refused: `/design-login` can't run headless). No project was created or pinned. The next run, from an interactive Claude Code session after `/design-login`, starts at §1: create the project, pin `projectId`, then upload. Everything local is verified.
