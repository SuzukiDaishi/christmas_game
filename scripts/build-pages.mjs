import { build } from 'vite';

// Relative URLs also work under /christmas_game/ and on local static servers.
await build({
  base: './',
  build: { outDir: 'docs', copyPublicDir: false },
});
