import { createHash } from 'node:crypto';
import { cp, readFile, readdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const publicAssets = [
  'icons', 'favicon.ico', 'manifest.webmanifest', 'dishes', 'sfx', 'licenses',
];

// Generate the worker from the final build, including Three.js assets fetched
// indirectly by loaders. Unchanged files retain their cache keys across releases.
export async function buildPwa(dir, copyGameFiles) {
  if (copyGameFiles) {
    for (const name of publicAssets) {
      await cp(join('public', name), join(dir, name), { recursive: true });
    }
    await cp('node_modules/three/LICENSE', join(dir, 'licenses/three.txt'));
    await writeFile(join(dir, '.nojekyll'), '');
  }

  const files = [];
  const entries = await readdir(dir, { withFileTypes: true, recursive: true });
  for (const entry of entries) {
    if (!entry.isFile()) continue;
    const path = join(entry.parentPath, entry.name);
    const name = path.slice(dir.length + 1).replaceAll('\\', '/');
    if (!['index.html', 'assets', ...publicAssets].includes(name.split('/')[0])) continue;
    const data = await readFile(path);
    files.push([name, createHash('sha256').update(data).digest('hex').slice(0, 20), data.length]);
  }
  files.sort(([a], [b]) => a < b ? -1 : a > b ? 1 : 0);
  const template = await readFile(new URL('./worker.js', import.meta.url), 'utf8');
  await writeFile(join(dir, 'sw.js'), 'const files = ' + JSON.stringify(files) + ';\n' + template);
}
