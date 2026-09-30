// One-shot build: tokens.css, the ESM bundle, the stylesheet and the type declarations into dist/.
import { execFileSync } from 'node:child_process';
import { copyFileSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { build } from 'esbuild';

const root = new URL('../', import.meta.url);
const path = (p) => new URL(p, root).pathname;

execFileSync('node', [path('scripts/build-tokens.mjs')], { stdio: 'inherit' });

rmSync(path('dist'), { recursive: true, force: true });
mkdirSync(path('dist'), { recursive: true });

await build({
  entryPoints: [path('src/index.ts')],
  outfile: path('dist/index.js'),
  bundle: true,
  format: 'esm',
  jsx: 'automatic',
  target: 'es2020',
  external: ['react', 'react-dom', 'react/jsx-runtime'],
  loader: { '.css': 'empty' },
  logLevel: 'info',
});

const css = ['fonts.css', 'tokens.css', 'base.css', 'components.css']
  .map((f) => readFileSync(path(`src/styles/${f}`), 'utf8'))
  .join('\n');
writeFileSync(path('dist/styles.css'), css);
copyFileSync(path('src/tokens/tokens.json'), path('dist/tokens.json'));

execFileSync(path('node_modules/.bin/tsc'), ['-p', path('tsconfig.json')], { stdio: 'inherit' });
console.log('build complete');
