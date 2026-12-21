// The build prepends [relative path, revision, byte size] tuples.
const base = self.registration.scope;
const cacheName = 'ishikari:' + base;
const saved = new URL('.offline-complete', base).href;
const assets = new Map(files.map(([path, revision, size]) => {
  const url = new URL(path, base).href;
  return [url, { url, key: url + '?v=' + revision, size, path }];
}));
const total = files.reduce((n, file) => n + file[2], 0);
const cachePromise = caches.open(cacheName);
const pending = new Map();

// A failing cache write must not break an online race. Only report a completed
// download when every response is actually in Cache Storage.
async function load(asset, required) {
  const cache = await cachePromise;
  const hit = await cache.match(asset.key);
  if (hit) return hit;
  if (pending.has(asset.key)) {
    await pending.get(asset.key);
    const copy = await cache.match(asset.key);
    if (copy) return copy;
  }

  const response = await fetch(asset.url, { cache: 'no-cache' });
  if (!response.ok || response.redirected) {
    if (required) throw new Error('Missing file: ' + asset.path);
    return response;
  }
  const writing = cache.put(asset.key, response.clone());
  pending.set(asset.key, writing);
  try {
    await writing;
  } catch (error) {
    if (required) throw error;
  } finally {
    pending.delete(asset.key);
  }
  return response;
}

async function download(list, progress) {
  const queue = list.values();
  async function next() {
    for (const asset of queue) {
      await load(asset, true);
      progress?.(asset.size);
    }
  }
  await Promise.all(Array.from({ length: 3 }, next));
}

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await cachePromise;
    const upgrade = await cache.match(saved);
    // Initially cache only the title. A previously saved game is updated in
    // full before the previous worker can retire. Leave open races alone.
    const shell = asset => /^(index\.html|manifest\.webmanifest|favicon\.ico|icons\/|assets\/(index-|ishikari-))/.test(asset.path);
    const list = [...assets.values()].filter(asset => upgrade || shell(asset));
    await download(list);
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const cache = await cachePromise;
    const keep = new Set([saved, ...Array.from(assets.values(), file => file.key)]);
    for (const request of await cache.keys()) {
      if (!keep.has(request.url)) await cache.delete(request);
    }
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET' || request.headers.has('Range')) return;
  const url = new URL(request.url);
  if (request.mode === 'navigate') url.search = '';
  const asset = assets.get(url.href === base ? base + 'index.html' : url.href);
  if (!asset) return;
  event.respondWith(load(asset, false).catch(() => fetch(request)));
});

let preparing;
async function status() {
  const cache = await cachePromise;
  const keys = new Set((await cache.keys()).map(request => request.url));
  const missing = [...assets.values()].filter(file => !keys.has(file.key));
  const bytes = total - missing.reduce((n, file) => n + file.size, 0);
  return { missing, bytes };
}
async function report(state, bytes) {
  const clients = await self.clients.matchAll({ type: 'window' });
  for (const client of clients) client.postMessage({ type: 'ishikari-status', state, bytes, total });
}
async function prepare(save) {
  const { missing, bytes } = await status();
  let done = bytes;
  if (missing.length && !save) return report('idle', done);
  try {
    if (missing.length) {
      await report('saving', done);
      let last = 0;
      await download(missing, size => {
        done += size;
        if (Date.now() - last > 300 && done < total) {
          last = Date.now();
          report('saving', done);
        }
      });
      if ((await status()).missing.length) throw new Error('Cache incomplete');
    }
    await (await cachePromise).put(saved, new Response('ready'));
    await report('ready', total);
  } catch {
    await report('error', done);
  }
}

self.addEventListener('message', event => {
  if (event.data === 'ishikari-save') {
    preparing ??= prepare(true).finally(() => { preparing = null; });
    event.waitUntil(preparing);
  } else if (event.data === 'ishikari-check') {
    event.waitUntil(preparing || prepare(false));
  }
});
