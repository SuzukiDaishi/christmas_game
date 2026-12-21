import { createHash } from 'node:crypto';
import { cp, readFile, readdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const publicAssets = [
  'icons', 'favicon.ico', 'manifest.webmanifest', 'dishes', 'sfx', 'licenses',
];

// Generate the worker from the final build, including Three.js assets fetched
// indirectly by loaders. Unchanged files retain their cache keys across releases.
export async function buildPwa(dir, copyGameFiles, bundle) {
  if (copyGameFiles) {
    for (const name of publicAssets) {
      await cp(join('public', name), join(dir, name), { recursive: true });
    }
    await cp('node_modules/three/LICENSE', join(dir, 'licenses/three.txt'));
    await writeFile(join(dir, '.nojekyll'), '');
  }

  // Keep the two dynamically imported worlds and their Vite-emitted assets
  // separate. Assets referenced by multiple chunks belong to the shared set.
  const profiles = new Map();
  for (const chunk of Object.values(bundle)) {
    if (chunk.type !== 'chunk') continue;
    const profile = chunk.name === 'mobile-world' ? 'mobile' : chunk.name === 'desktop-world' ? 'desktop' : null;
    for (const name of [chunk.fileName, ...chunk.viteMetadata.importedAssets]) {
      if (profiles.has(name) && profiles.get(name) !== profile) profiles.set(name, null);
      else profiles.set(name, profile);
    }
  }
  const files = [];
  const entries = await readdir(dir, { withFileTypes: true, recursive: true });
  for (const entry of entries) {
    if (!entry.isFile()) continue;
    const path = join(entry.parentPath, entry.name);
    const name = path.slice(dir.length + 1).replaceAll('\\', '/');
    if (!['index.html', 'assets', ...publicAssets].includes(name.split('/')[0])) continue;
    // A chunk rename or a lost dynamic import must not silently put 4K
    // models back in the common offline download.
    if (name.endsWith('.glb')) {
      const expected = name.startsWith('assets/lite-') ? 'mobile' : 'desktop';
      if (profiles.get(name) !== expected) throw new Error('Unexpected model profile for ' + name);
    }
    const data = await readFile(path);
    const file = [name, createHash('sha256').update(data).digest('hex').slice(0, 20), data.length];
    if (profiles.get(name)) file.push(profiles.get(name));
    files.push(file);
  }
  files.sort(([a], [b]) => a < b ? -1 : a > b ? 1 : 0);
  const template = await readFile(new URL('./worker.js', import.meta.url), 'utf8');
  await writeFile(join(dir, 'sw.js'), 'const files = ' + JSON.stringify(files) + ';\n' + template);
}
