// Compiles src/tokens/tokens.json into src/styles/tokens.css.
import { readFileSync, writeFileSync } from 'node:fs';

const root = new URL('../', import.meta.url);
const tokens = JSON.parse(readFileSync(new URL('src/tokens/tokens.json', root), 'utf8'));

const themes = tokens.color.themes.map((t) => t.id);
const first = themes[0];
const valueFor = (t, theme) => (typeof t.value === 'string' ? t.value : t.value[theme] ?? t.value[first]);

const colorBlock = (theme) =>
  [
    ...tokens.color.tokens.map((t) => `  --${t.name}: ${valueFor(t, theme)};`),
    ...tokens.shadow.tokens.map((t) => `  --${t.name}: ${valueFor(t, theme.startsWith('dark') ? 'dark' : 'light')};`),
  ].join('\n');

const out = [];
out.push('/* Generated from src/tokens/tokens.json by scripts/build-tokens.mjs. Do not edit by hand. */');
out.push(`:root,\n[data-theme="light"] {\n  color-scheme: light;\n${colorBlock('light')}\n}`);
for (const theme of themes.slice(1)) {
  const scheme = theme.startsWith('dark') ? 'dark' : 'light';
  out.push(`[data-theme="${theme}"] {\n  color-scheme: ${scheme};\n${colorBlock(theme)}\n}`);
}
// With no data-theme set, follow the OS appearance and contrast settings.
out.push(`@media (prefers-color-scheme: dark) {\n  :root:not([data-theme]) {\n    color-scheme: dark;\n${colorBlock('dark').replace(/^/gm, '  ')}\n  }\n}`);
out.push(`@media (prefers-contrast: more) {\n  :root:not([data-theme]) {\n${colorBlock('light-contrast').replace(/^/gm, '  ')}\n  }\n}`);
out.push(`@media (prefers-contrast: more) and (prefers-color-scheme: dark) {\n  :root:not([data-theme]) {\n${colorBlock('dark-contrast').replace(/^/gm, '  ')}\n  }\n}`);

const scalar = [];
for (const fam of ['spacing', 'radius', 'opacity']) for (const t of tokens[fam].tokens) scalar.push(`  --${t.name}: ${t.value};`);
for (const [key, stack] of Object.entries(tokens.type.families)) scalar.push(`  --font-${key}: ${stack};`);
out.push(`:root {\n${scalar.join('\n')}\n}`);

const styles = [];
for (const group of tokens.type.groups) {
  for (const s of group.styles) {
    const fam = s.family ?? group.family;
    styles.push(
      `.cl-type-${s.name} {\n  font-family: var(--font-${fam});\n  font-size: ${s.fontSize};\n  line-height: ${s.lineHeight};\n  font-weight: ${s.fontWeight};\n  letter-spacing: ${s.letterSpacing ?? 'normal'};\n}`,
    );
  }
}
out.push(styles.join('\n'));

writeFileSync(new URL('src/styles/tokens.css', root), out.join('\n\n') + '\n');
console.log('tokens.css written');
