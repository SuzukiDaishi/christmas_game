import { build } from 'vite';
import { copyFile } from 'node:fs/promises';

// Relative URLs also work under /christmas_game/ and on local static servers.
await build({
  base: './',
  build: { outDir: 'docs', copyPublicDir: false },
});

// Previous workers serve their cached index even for versioned query strings.
// A separate entry reaches the current release while those tabs are still open.
await copyFile('docs/index.html', 'docs/play.html');
