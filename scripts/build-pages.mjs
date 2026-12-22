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

// Publish sharing media without adding it to the game's offline cache.
await copyFile('media/trailer.mp4', 'docs/trailer.mp4');
await copyFile('public/ishikari-card.jpg', 'docs/ishikari-card.jpg');
