import { cp, writeFile } from 'node:fs/promises';
import { build } from 'vite';

// Relative URLs also work under /christmas_game/ and on local static servers.
await build({
  base: './',
  build: { outDir: 'docs', copyPublicDir: false },
});

// Only ship game resources. The BGM test page belongs to the dev server.
for (const name of ['salmon.svg', 'licenses', 'sfx']) {
  await cp(`public/${name}`, `docs/${name}`, { recursive: true });
}
await cp('node_modules/three/LICENSE', 'docs/licenses/three.txt');
await writeFile('docs/.nojekyll', '');
