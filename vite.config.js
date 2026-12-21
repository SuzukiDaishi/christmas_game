import { resolve } from 'node:path';
import { readFile } from 'node:fs/promises';
import { defineConfig } from 'vite';
import { buildPwa } from './scripts/build-pwa.mjs';

export default defineConfig({
  plugins: [{
    name: 'ishikari-preview',
    apply: 'serve',
    configureServer(server) {
      // Keep /docs/ on the same origin as the local collection. Do not inject
      // the dev client or transform already-built scripts and styles on fetch.
      const types = { html: 'text/html', js: 'text/javascript', css: 'text/css' };
      server.middlewares.use((req, res, next) => {
        if (req.method !== 'GET') return next();
        const path = req.url.split('?')[0];
        if (!/^\/docs\/(?:(?:index|play)\.html|sw\.js|assets\/[\w-]+\.(?:css|js))?$/.test(path)) return next();
        const name = path === '/docs/' ? 'index.html' : path.slice(6);
        readFile(resolve('docs', name)).then(data => {
          res.setHeader('Content-Type', types[name.split('.').pop()] + '; charset=utf-8');
          res.setHeader('Cache-Control', 'no-cache');
          res.end(data);
        }, next);
      });
    },
  }, {
    name: 'ishikari-offline',
    apply: 'build',
    // The Pages build explicitly excludes the development-only BGM page.
    async writeBundle({ dir }, bundle) {
      const out = resolve(dir);
      await buildPwa(out, out === resolve('docs'), bundle);
    },
  }],
});
